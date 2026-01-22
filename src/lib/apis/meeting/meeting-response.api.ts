import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  MeetingResponseRequest,
  MeetingResponseResponse,
  GroupMeeting,
} from '@/lib/typings/index.typings'

const sendMeetingResponse = async (payload: MeetingResponseRequest): Promise<GroupMeeting> => {
  const { data } = await http.post<MeetingResponseResponse>('/group-meeting/response', payload)
  return data.data
}

export const useMeetingResponseMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: sendMeetingResponse,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] })
    },
  })
}
