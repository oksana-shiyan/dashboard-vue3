<template>
  <q-input
      v-model="user.name"
      :rules="[required]"
      filled
      hint="Name and surname"
      label="Your name*"
      lazy-rules
  />
  <q-input
      v-model="user.email"
      :rules="[required, email]"
      filled
      hint="Name and surname"
      label="Email*"
      lazy-rules
  />
  <q-input v-model="user.role"
           :input-style="{ color: 'black' }"
           disable filled label="Role"/>

  <div class="row justify-end">
    <div class="col-4  col-sm-2 col-md-1">
      <q-btn color="negative" label="Cancel" @click.prevent="router.push({name: 'users'})"/>
    </div>
    <div class="col-3 col-sm-2 col-md-1">
      <q-btn color="primary" label="Save" type="submit"/>
    </div>
  </div>
</template>

<script lang="ts" setup>

import {toRefs} from 'vue';

import User from 'src/types/models/user';

import {useValidationRules} from 'src/composable/validation-rules/validation-rules';
import {useRouter} from 'vue-router';

interface UserFormProps {
  modelValue?: User
}

const router = useRouter()
const {required, email} = useValidationRules()

const props = withDefaults(defineProps<UserFormProps>(), {
  modelValue: () => new User()
})
const {modelValue: user} = toRefs(props);
</script>
