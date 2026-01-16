import { request } from '@/utils/request';

/**
 * 刷新token
 * @param token: refresh_token
 * @returns 
 */
export function refreshTokenApi(token: string) {
    return request('refresh-token', {
        method: 'POST',
        context: {
            needAuthorization: false,
        },
        json: {
            token,
        },
    });
}