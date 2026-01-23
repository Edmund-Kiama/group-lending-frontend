import { http } from '../http'
import type { SendMessageRequest, SendMessageResponse, Message } from '@/lib/typings/index.typings'

const sendMessageRequest = async (data: SendMessageRequest): Promise<Message> => {
  const response = await http.post<SendMessageResponse>('/message', data)
  return response.data.data as Message
}

export const useSendMessage = () => {
  return {
    sendMessage: sendMessageRequest,
  }
}
