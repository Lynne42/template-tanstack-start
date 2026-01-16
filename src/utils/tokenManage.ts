import { LOGIN_PATH } from '@/constant/common';
import { refreshTokenApi } from '@/services/login';


export class TokenManager {
  private accessToken: string | null =
    typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  private refreshPromise?: Promise<string>;

  getAccessToken() {
    return this.accessToken;
  }

  setAccessToken(token: string) {
    this.accessToken = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', token);
    }
  }

  clearAuthAndRedirect() {
    this.accessToken = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      location.href = LOGIN_PATH;
    }
  }

  async refreshAccessToken(): Promise<string> {
    if (!this.refreshPromise) {
      this.refreshPromise = (async () => {
        try {
          const refreshToken =
            typeof window !== 'undefined'
              ? localStorage.getItem('refreshToken')
              : null;
          if (!refreshToken) {
            this.clearAuthAndRedirect();
            throw new Error('No refresh token');
          }

          const res = await refreshTokenApi(`Bearer ${refreshToken}`);
          const newToken = res.access_token;

          this.setAccessToken(newToken);
          return newToken;

        } catch (err) {
          this.clearAuthAndRedirect();
          throw err;

        } finally {
          this.refreshPromise = undefined;
        }
      })();
    }
    return this.refreshPromise;
  }
}

export const tokenManager = new TokenManager();
