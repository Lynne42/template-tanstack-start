import { request } from '@/utils/request';

type Post = {
    id: number;
    userId: number;
    title: string;
    body: string;
}

type Comment = {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
}

/**
 * 获取所有帖子
 * @return Post[]
 */
export async function getPostsApi(userId?: number) {
    const path = userId ? `posts?userId=${userId}` : 'posts'
    console.log(8989, path, userId)
    const data = await request<Post[]>(path, {
        method: 'GET',
    });
    return data
}

/**
 * 获取单个帖子
 * @param id: 帖子id
 * @return Post
 */
export async function getPostByIdApi(id: number) {
    const data = await request<Post>(`posts/${id}`, {
        method: 'GET',
    });
    return data
}



/**
 * 创建帖子
 * @param post: Post
 * @return Post
 */
export async function createPostApi(post: Post) {
    const data = await request<Post>('posts', {
        method: 'POST',
        body: JSON.stringify(post),
    });
    return data
}


/**
 * 更新帖子
 * @param id: 帖子id
 * @param post: Post
 * @return Post
 */
export async function updatePostApi(id: number, post: Post) {
    const data = await request<Post>(`posts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(post),
    });
    return data
}


/**
 * 删除帖子
 * @param id: 帖子id
 * @return void
 */
export async function deletePostApi(id: number) {
    await request(`posts/${id}`, {
        method: 'DELETE',
    });
}


/**
 * 获取单个帖子的评论
 * @param id: 帖子id
 * @return Comment[]
 */
export async function getPostCommentsApi(id: number) {
    const data = await request<Comment[]>(`posts/${id}/comments`, {
        method: 'GET',
    });
    return data
}

