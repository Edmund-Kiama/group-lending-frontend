<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="close"
    >
      <!-- Modal -->
      <div class="bg-background rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-modal-in">
        <!-- Header -->
        <div class="px-6 py-4 border-b border-secondary/20 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <i class="pi pi-pen-to-square text-accent text-lg"></i>
            </div>
            <div>
              <h2 class="text-xl font-bold text-primary">Edit Group</h2>
              <p class="text-sm text-secondary">Update group information</p>
            </div>
          </div>
          <button 
            @click="close"
            class="p-2 rounded-lg text-secondary hover:bg-surface hover:text-primary transition-colors"
          >
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Content -->
        <div class="p-6 space-y-5">
          <!-- Avatar Upload -->
          <div class="flex flex-col items-center">
            <div class="relative">
              <Avatar
                v-if="avatarPreview || groupAvatar"
                :avatar="avatarPreview || groupAvatar"
                :alt="groupName"
                :size="'xl'"
                class="rounded-full ring-2 ring-accent/30"
              ></Avatar>
              <img
                v-else
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(groupName)}&background=random`" 
                :alt="groupName"
                class="w-20 h-20 rounded-full object-cover border-2 ring-2 ring-accent/30"
              />
              <label 
                for="avatar-upload"
                class="absolute bottom-0 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center cursor-pointer hover:bg-accent/90 transition-colors shadow-lg"
              >
                <i class="pi pi-camera text-primary text-xs"></i>
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleAvatarChange"
              />
            </div>
            <p class="text-xs text-secondary mt-2">Click to change avatar</p>
          </div>

          <!-- Group Name -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Group Name
            </label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Enter group name"
              class="w-full px-4 py-2.5 bg-surface border border-secondary/30 rounded-xl text-primary placeholder-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors"
            />
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-primary mb-2">
              Description
            </label>
            <textarea
              v-model="form.description"
              placeholder="Enter group description"
              rows="3"
              class="w-full px-4 py-2.5 bg-surface border border-secondary/30 rounded-xl text-primary placeholder-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors resize-none"
            ></textarea>
          </div>
        </div>

        <!-- Footer -->
        <div class="px-6 py-4 border-t border-secondary/20 flex gap-3 justify-end">
          <button
            @click="close"
            :disabled="loading"
            class="px-5 py-2.5 bg-surface border border-secondary/30 text-secondary rounded-xl font-medium hover:border-accent/50 hover:text-primary transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            @click="handleSubmit"
            :disabled="loading"
            class="px-5 py-2.5 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <i v-if="loading" class="pi pi-spin pi-spinner"></i>
            <template v-else>
              <i class="pi pi-check"></i>
              Update
            </template>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import Avatar from '@/components/ui/Avatar.vue'

interface Props {
  isOpen: boolean
  groupId: string
  groupName: string
  groupAvatar?: string
  currentName?: string
  currentDescription?: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: UpdateGroupData): void
}>()

interface UpdateGroupData {
  groupId: string
  name?: string
  description?: string
  avatar?: File
}

// Form state
const form = reactive({
  name: '',
  description: '',
  avatar: null as File | null
})

// Avatar preview
const avatarPreview = ref<string>('')

// Watch for modal open to prefill form
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    form.name = props.currentName || props.groupName || ''
    form.description = props.currentDescription || ''
    form.avatar = null
    avatarPreview.value = ''
  }
})

// Watch for current values changes
watch(() => [props.currentName, props.currentDescription], ([newName, newDescription]) => {
  if (props.isOpen) {
    form.name = newName || props.groupName || ''
    form.description = newDescription || ''
  }
})

// Handle avatar file selection
const handleAvatarChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      return
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return
    }
    
    form.avatar = file
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      avatarPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

// Check if form has changes
const hasChanges = () => {
  const nameChanged = form.name && form.name !== props.currentName && form.name !== props.groupName
  const descChanged = form.description !== props.currentDescription
  const avatarChanged = form.avatar !== null
  return nameChanged || descChanged || avatarChanged
}

// Handle submit
const handleSubmit = () => {
  if (!hasChanges()) {
    close()
    return
  }

  const data: UpdateGroupData = {
    groupId: props.groupId
  }

  // Only include fields that have changed
  if (form.name && form.name !== props.currentName && form.name !== props.groupName) {
    data.name = form.name
  }
  
  if (form.description !== props.currentDescription) {
    data.description = form.description
  }
  
  if (form.avatar) {
    data.avatar = form.avatar
  }

  emit('submit', data)
}

// Close modal
const close = () => {
  // Reset form
  form.name = props.currentName || props.groupName || ''
  form.description = props.currentDescription || ''
  form.avatar = null
  avatarPreview.value = ''
  emit('close')
}
</script>

<style scoped>
@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.animate-modal-in {
  animation: modalIn 0.2s ease-out;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(var(--color-secondary-rgb), 0.3);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(var(--color-secondary-rgb), 0.5);
}
</style>

