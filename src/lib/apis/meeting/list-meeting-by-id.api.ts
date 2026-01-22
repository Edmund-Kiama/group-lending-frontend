import { useQuery } from '@tanstack/vue-query'
import { http } from '../http'
import type { MeetingWithDetails, MeetingResponse } from '@/lib/typings/index.typings'

export const fetchMeetingById = async (id: string): Promise<MeetingWithDetails> => {
  const { data } = await http.get<MeetingResponse>(`/group-meeting/${id}`)
  return data.data
}

export const useMeetingById = (_id: string) => {
  return useQuery({
    queryKey: ['meetings', _id],
    queryFn: () => fetchMeetingById(_id),
    enabled: !!_id,
  })
}
