import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { User, UserListResponse } from '@/lib/typings/index.typings'

const fetchUsers = async (): Promise<User[]> => {
  const { data } = await http.get<UserListResponse>('/user')
  return data.data
}

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })
}
