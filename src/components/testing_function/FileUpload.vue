<template>
    <div class="drag-container">
        <slot />

        <v-overlay :model-value="isDragging" scrim="rgba(0,0,0,0.6)" class="d-flex align-center justify-center">
            <v-card width="360" height="200">
                <v-icon size="64">mdi-cloud-upload</v-icon>
                <div class="text-h6 mt-4">拉到此處以上傳</div>
            </v-card>
        </v-overlay>
    </div>

</template>


<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isDragging = ref(false)
let dragCounter = 0

const onDragEnter = (e: DragEvent) => {
    if (!e.dataTransfer?.types?.includes('Files')) return

    dragCounter++
    isDragging.value = true
}

const onDragLeave = () => {
    dragCounter--

    if (dragCounter <= 0) {
        dragCounter = 0
        isDragging.value = false
    }
}

const onDrop = (e: DragEvent) => {
    e.preventDefault()
    dragCounter = 0
    isDragging.value = false

    const files = e.dataTransfer?.files
    if (files && files.length) handleFiles(files)
}

const handleFiles = (files: FileList) => {
    // TODO：呼叫上傳 API
    console.log(files)
}

const onDragEnd = () => {
    dragCounter = 0
    isDragging.value = false
}

const onWindowLeave = () => {
    // 當滑鼠離開視窗時，確保遮罩關閉
    dragCounter = 0
    isDragging.value = false
}

onMounted(() => {
    window.addEventListener('dragenter', onDragEnter)
    window.addEventListener('dragleave', onDragLeave)
    window.addEventListener('dragover', e => e.preventDefault())
    window.addEventListener('drop', onDrop as EventListener)
    window.addEventListener('dragend', onDragEnd)
    window.addEventListener('mouseleave', onWindowLeave)
})

onBeforeUnmount(() => {
    window.removeEventListener('dragenter', onDragEnter)
    window.removeEventListener('dragleave', onDragLeave)
    window.removeEventListener('dragover', e => e.preventDefault())
    window.removeEventListener('drop', onDrop as EventListener)
    window.removeEventListener('dragend', onDragEnd)
    window.removeEventListener('mouseleave', onWindowLeave)
})
</script>


<style scoped>
.drag-container {
    min-height: 100vh;
}
</style>
