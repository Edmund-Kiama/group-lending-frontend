import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '../http'
import type {
  CreateInviteRequest,
  InviteResponse,
  GroupInvite,
  ObjectId,
} from '@/lib/typings/index.typings'

// Single invite creation
const createInvite = async (payload: CreateInviteRequest): Promise<GroupInvite> => {
  const { data } = await http.post<InviteResponse>('/group-invite', payload)
  return data.data
}

// Multi-select invite creation (accepts array of receiverIds)
const createMultipleInvites = async (
  groupId: ObjectId,
  receiverIds: ObjectId[],
  message?: string,
): Promise<GroupInvite[]> => {
  const { data } = await http.post<any>('/group-invite', {
    groupId,
    receiverIds,
    message,
  })
  return data.data
}

export const createInviteApi = createInvite
export const createMultipleInvitesApi = createMultipleInvites

export const useCreateInviteMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createInvite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invites'] })
    },
  })
}

export const useCreateMultipleInvitesMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      groupId,
      receiverIds,
      message,
    }: {
      groupId: ObjectId
      receiverIds: ObjectId[]
      message?: string
    }) => createMultipleInvites(groupId, receiverIds, message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invites'] })
    },
  })
}
