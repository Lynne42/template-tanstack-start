import { Store } from '@tanstack/react-store'

export interface PostState {
  postId: number | null
}

export const postStore = new Store<PostState>({
  postId: null,
})
