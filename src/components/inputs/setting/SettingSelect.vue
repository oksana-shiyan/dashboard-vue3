<template>
  <q-select
      v-model="setting.value"
      :hint="props.modelValue.description"
      :label="props.modelValue.key"
      :multiple="props.modelValue.type === 'multiselect'"
      :options="getOptions"
      :rules="rules"
      lazy-rules
      stack-label
      use-chips
  />
</template>

<script lang="ts" setup>

import {computed, ref, toRefs} from 'vue';
import Setting from 'src/types/models/setting';
import {useSettingHelper} from 'src/composable/setting';

interface SettingFormProps {
  modelValue: Setting
}

const {getValidationRules} = useSettingHelper()
const props = withDefaults(defineProps<SettingFormProps>(), {
  modelValue: () => new Setting()
})
const {modelValue: setting} = toRefs(props)
const value = ref(props.modelValue.value)
const rules = ref([]);
const getOptions = computed(() => {
  return JSON.parse(props.modelValue.options)
})
if (props.modelValue.validation) {
  rules.value = getValidationRules(props.modelValue.validation)
}
</script>
