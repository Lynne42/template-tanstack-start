import { useParams } from '@tanstack/react-router'
import { useGoBack } from '@/hooks/useGoBack'
import { usePostDetailQuery, usePostCommentsQuery } from '@/queries/post'


export default function RouteComponent() {
  const goBack = useGoBack();
  const { postid } = useParams({ from: '/post/$postid' }) || {}

  const { data } = usePostDetailQuery(postid);
  const { data: comments } = usePostCommentsQuery(postid);

  return (
    <div className='w-full'>
      <div onClick={goBack}
        className='w-16 flex justify-center items-center p-2 cursor-pointer bg-gray-100 rounded-lg hover:bg-gray-200'>
        返回
      </div>
      <div>id: {data?.id}</div>
      <div>userId: {data?.userId}</div>
      <div>title: {data?.title}</div>
      <div>body: {data?.body}</div>

      <ul className='grid grid-cols-2 gap-4'>
        {
          comments?.map((item) => (
            <li key={item.id}
              className='flex flex-col border border-solid border-gray-200 p-2 cursor-pointer rounded-lg hover:border-blue-500 '>
              <span>name: {item.name}</span>
              <span>email: {item.email}</span>
              <span>body: {item.body}</span>
            </li>
          ))
        }
      </ul>
    </div>
  )
}
