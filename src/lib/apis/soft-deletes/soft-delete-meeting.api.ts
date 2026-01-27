import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type { ObjectId } from '@/lib/typings/index.typings'

interface SoftDeleteMeetingResponse {
  success: boolean
  message: string
}

const softDeleteMeeting = async (meetingId: ObjectId): Promise<SoftDeleteMeetingResponse> => {
  const { data } = await http.delete<SoftDeleteMeetingResponse>(`/meeting/soft-delete/${meetingId}`)
  return data
}

export const useSoftDeleteMeetingMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: softDeleteMeeting,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] })
    },
  })
}
