import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { User, UserListResponse } from '@/lib/typings/index.typings'

const fetchAdmins = async (): Promise<User[]> => {
  const { data } = await http.get<UserListResponse>('/user/admin')
  return data.data
}

export const useAdmins = () => {
  return useQuery({
    queryKey: ['admins'],
    queryFn: fetchAdmins,
  })
}
