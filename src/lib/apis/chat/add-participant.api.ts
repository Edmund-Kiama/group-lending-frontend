import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  AddParticipantRequest,
  AddParticipantResponse,
  ObjectId,
} from '@/lib/typings/index.typings'

const addParticipant = async (
  chatId: ObjectId,
  payload: AddParticipantRequest,
): Promise<AddParticipantResponse> => {
  const { data } = await http.post<AddParticipantResponse>(`/chat/${chatId}/participants`, payload)
  return data
}

export const useAddParticipantMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ chatId, payload }: { chatId: ObjectId; payload: AddParticipantRequest }) =>
      addParticipant(chatId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}
