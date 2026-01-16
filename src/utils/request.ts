import ky, { HTTPError, type Options, } from 'ky';

import { tokenManager } from './tokenManage';
import { getApiUrl } from '@/utils/env';

const prefixUrl = getApiUrl() || '/api';

interface ApiResponse<T> {
    code: number;
    message: string;
    data: T;
}

const MAX_REFRESH_RETRY = 1;


/* ========================
 * 业务错误类型
 * ======================== */
export class BusinessError extends Error {
    code: number;
    data?: unknown;

    constructor(code: number, message: string, data?: unknown) {
        super(message);
        this.name = 'BusinessError';
        this.code = code;
        this.data = data;
    }
}


/* ========================
 * 请求头处理
 * ======================== */
function ensureAuthHeader(headers: Headers, needAuthorization: boolean) {
    if (!needAuthorization || headers.has('Authorization')) return;
    const token = tokenManager.getAccessToken() || (typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null);
    if (token) headers.set('Authorization', `Bearer ${token}`);
}

function ensureContentHeaders(headers: Headers, stream: boolean) {
    if (stream) {
        if (!headers.has('Accept')) {
            headers.set('Accept', 'text/event-stream');
        }
    } else {
        if (!headers.has('Content-Type')) {
            headers.set('Content-Type', 'application/json');
        }
    }
}


/* ========================
 * ky 实例
 * ======================== */
const api = ky.create({
    prefixUrl: prefixUrl,
    timeout: 5000,
    retry: {
        limit: 0, // 不重试
    },
    hooks: {
        beforeRequest: [
            req => {
                console.log('[ky request]', req.method, req.url)
            },
            (req, options) => {
                const { needAuthorization = true, stream = false } =
                    (options.context ?? {}) as {
                        needAuthorization?: boolean;
                        stream?: boolean;
                    };
                const headers = req.headers;
                ensureAuthHeader(headers, needAuthorization);
                ensureContentHeaders(headers, stream);
            },
        ],

        beforeError: [
            async (error) => {
                console.log('beforeError', error)
                if (error instanceof HTTPError) {
                    try {
                        const body = await error.response.clone().json();
                        error.message =
                            body?.message ?? `HTTP Error ${error.response.status}`;
                    } catch { }
                }
                return error;
            },
        ],

        afterResponse: [
            async (_request, _options, response) => {
                if (_options.context?.stream) {
                    return response; // stream 响应由调用方自行消费 body（ReadableStream）
                }

                const cloned = response.clone();
                const body = (await cloned.json()) as ApiResponse<any>;
                // console.log('afterResponse', body)
                // 这个demo api直接返回了数据，没有code，所以不进行错误处理
                // if (body.code !== 0) {
                //     throw new BusinessError(
                //         body.code,
                //         body.message,
                //         body.data,
                //     );
                // }
                return response;
            },
        ],
    },
});

/* ========================
 * 统一错误处理
 * ======================== */
type RetryFn = (token?: string, context?: Record<string, any>) => Promise<Response>;

async function refreshTokenAndRetry(
    _err: BusinessError,
    retry: RetryFn,
    extraContext?: Record<string, any>,
) {
    const retryCount: number = (extraContext ?? {})?.refreshRetryCount ?? 0;

    if (retryCount >= MAX_REFRESH_RETRY) {
        // 防死循环：超过次数，直接登出
        tokenManager.clearAuthAndRedirect();
        throw _err;
    }
    const newToken = await tokenManager.refreshAccessToken();
    return retry(newToken, {
        refreshRetryCount: retryCount + 1,
    });
}

const businessErrorHandlers: Record<
    number,
    (err: BusinessError, retry: RetryFn, extraContext?: Record<string, any>) => Promise<Response | void>
> = {
    401: refreshTokenAndRetry,
    4010: refreshTokenAndRetry,
    4011: async () => {
        tokenManager.clearAuthAndRedirect();
    },
};

/* ========================
 * 统一执行入口
 * ======================== */
export async function executeWithAuth(
    input: string,
    options?: Options,
) {
    const retry: RetryFn = (token?: string, extraContext?: Record<string, any>) => {
        return api(input, {
            ...options,
            headers: {
                ...options?.headers,
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            context: {
                ...(options?.context ?? {}),
                ...(extraContext ?? {}),
            },
        });
    };
    try {
        return await retry();
    } catch (err) {
        if (err instanceof BusinessError) {
            const handler = businessErrorHandlers[err.code];
            if (handler) {
                const result = await handler(err, retry, options?.context);
                if (result) return result;
            }
        }
        throw err;
    }
}


// 普通请求
export async function request<T>(
    url: string,
    options?: Options,
): Promise<T> {
    const response = await executeWithAuth(url, options);
    const body = (await response.json()) as ApiResponse<T>;
    return (body.data || body);
}


// 流式请求
export function requestStream(
    url: string,
    options?: Options,
) {
    return executeWithAuth(url, {
        ...options,
        context: {
            ...(options?.context ?? {}),
            stream: true,
        },
        throwHttpErrors: false, // 流式常常不用 HTTP error
    });
}

