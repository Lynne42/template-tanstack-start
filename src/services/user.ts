import { request } from '@/utils/request';

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    address: Record<string, any>;
    phone: string;
    website: string;
    company: Record<string, any>;
}
export async function getUsersApi() {
    const data = await request<User[]>('users', {
        method: 'GET',
    });
    return data
}
