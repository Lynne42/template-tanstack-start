export const postKeys = {
  all: ['posts'] as const,

  lists: () => [...postKeys.all, 'list'] as const,

  list: (filters: any) =>
    [...postKeys.lists(), filters] as const,

  detail: (id: string) => [...postKeys.all, 'detail', id] as const,

  comments: () => [...postKeys.all, 'comments'] as const,

  comment: (id: string) => [...postKeys.comments(), id] as const,

}