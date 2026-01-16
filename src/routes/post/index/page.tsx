import { Link, useSearch } from '@tanstack/react-router'

import {
  useDeletePostByIdMutation,
  usePostListQuery,
} from '@/queries/post'

import { Button } from "@/components/ui/button"
import PostSearch from '@/components/post/PostSearch';

import { Route } from './route';


export default function RouteComponent() {
  const navigate = Route.useNavigate()

  const deletePostByIdMutation = useDeletePostByIdMutation();
  const { userId } = useSearch({ from: '/post' }) || {}

  const { data: postsData } = usePostListQuery({ userId })

  const handleSubmit = (values: { userId: string }) => {
    const uid = values.userId;
    navigate({
      search: uid ? { userId: Number(uid) } : {},
      replace: true,
    })
  }

  const onDelete = (id: number) => {
    deletePostByIdMutation.mutate({ id });
  }

  return (
    <div className='w-full'>
      <div className='py-2'>
        <PostSearch
          handleSubmit={handleSubmit}
          userId={userId} />
      </div>
      <div className='grid grid-cols-2 gap-2'>
        {postsData?.map((item) => (
          <div key={item.id}
            className='border border-solid border-gray-200 p-2 cursor-pointer rounded-lg hover:border-blue-500 '>
            <Link
              to="/post/$postid"
              params={{ postid: item.id.toString() }}>
              <div>
                <div>id: {item.id}</div>
                <div>userId: {item.userId}</div>
                <div>title: {item.title}</div>
                <div>body: {item.body}</div>
              </div>
            </Link>
            <div className='flex gap-2'>
              <Button size="sm">编辑</Button>
              <Button variant="outline" size="sm"
                onClick={() => onDelete(item.id)}>
                删除
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>

  )
}
