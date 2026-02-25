<template>
  <q-input
      v-model="setting.value"
      :hint="props.modelValue.description"
      :label="props.modelValue.key"
      :rules="rules"
      filled
      lazy-rules
  />
</template>

<script lang="ts" setup>

import {ref, toRefs} from 'vue';
import Setting from 'src/types/models/setting';
import {useSettingHelper} from 'app/src/composable/setting';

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

if (props.modelValue.validation) {
  rules.value = getValidationRules(props.modelValue.validation)
}
</script>
