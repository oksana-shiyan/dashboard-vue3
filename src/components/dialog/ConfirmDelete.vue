<template>
  <q-dialog :model-value="props.show" persistent>
    <q-card>
      <q-card-section class="row items-center">
        <q-avatar color="primary" icon="delete" text-color="white"/>
        <span class="q-ml-sm">Are you sure?</span>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn v-close-popup color="primary" flat label="Cancel" @click="$emit('cancel')"/>
        <q-btn v-close-popup color="primary" flat label="Delete" @click="$emit('confirm')"/>
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script lang="ts" setup>

interface Props {
  show: Boolean
}

const props = defineProps<Props>()
</script>