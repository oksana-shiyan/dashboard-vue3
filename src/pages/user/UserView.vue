<template>
  <q-page padding>
    <q-card bordered class="no-shadow">
      <q-card-section>
        <div class="text-h6 text-indigo-8">
          Edit user
        </div>
      </q-card-section>
      <q-separator></q-separator>
      <q-card-section>
        <q-form
            ref="form"
            class="q-gutter-md"
            @submit="onSubmit"
        >
          <user-inputs v-model="user"/>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>
<script lang="ts" setup>
import {ref} from 'vue';
import {useRoute} from 'vue-router'

import {useUser} from 'src/stores/user-store';
import User from 'src/types/models/user';

import UserInputs from 'src/components/inputs/UserInputs.vue';
import {useQuasar} from 'quasar';

const {fetchUser, updateUser} = useUser()
const router = useRoute()
const $q = useQuasar()

const userId = router.params.id as string
const user = ref<User>(new User())
const form = ref(null)

const getUser = async () => {
  user.value = await fetchUser(userId)
}

const onSubmit = () => {
  form.value?.validate().then(async success => {
    if (success) {
      try {
        await updateUser(user.value.id!, user.value)
        console.log($q)
        $q.notify({type: 'positive', message: 'User updated'})
      } catch (e) {
        throw e
      }
    }
  })
};
getUser()
</script>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
