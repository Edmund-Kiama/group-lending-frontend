import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  CreateMeetingRequest,
  MeetingResponse,
  GroupMeeting,
} from '@/lib/typings/index.typings'

const createMeeting = async (payload: CreateMeetingRequest): Promise<GroupMeeting> => {
  const { data } = await http.post<MeetingResponse>('/group-meeting', payload)
  return data.data
}

export const useCreateMeetingMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createMeeting,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] })
    },
  })
}
