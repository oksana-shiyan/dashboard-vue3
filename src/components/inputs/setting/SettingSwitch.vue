<template>
  <q-toggle
      v-model="setting.value"
      :hint="props.modelValue.description"
      :label="props.modelValue.key"
      checked-icon="check"
      color="green"
      unchecked-icon="clear"
  />
</template>

<script lang="ts" setup>

import {toRefs} from 'vue';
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
</script>
