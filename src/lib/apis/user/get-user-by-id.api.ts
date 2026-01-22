import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { User, UserResponse, ObjectId } from '@/lib/typings/index.typings'

const fetchUserById = async (userId: ObjectId): Promise<User> => {
  const { data } = await http.get<UserResponse>(`/user/${userId}`)
  return data.data
}

export const useUserById = (userId: ObjectId) => {
  return useQuery({
    queryKey: ['users', userId],
    queryFn: () => fetchUserById(userId),
    enabled: !!userId,
  })
}
