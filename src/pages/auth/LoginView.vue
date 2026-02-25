<template>
  <q-layout>
    <q-page-container>
      <q-page class="flex bg-image flex-center">
        <q-card v-bind:style="$q.screen.lt.sm?{'width': '80%'}:{'width':'30%'}">
          <q-card-section>
            <div class="text-center q-pt-lg">
              <div class="col text-h6 ellipsis">
                Log in
              </div>
            </div>
          </q-card-section>
          <q-card-section>
            <q-form
                class="q-gutter-md"
            >
              <q-input
                  v-model="form.email"
                  filled
                  label="Username"
                  lazy-rules
              />
              <q-input
                  v-model="form.password"
                  filled
                  label="Password"
                  lazy-rules
                  type="password"
              />
              <div class="flex flex-inline">
                <q-btn v-if="!loading" color="primary" label="Login" to="/" type="button" @click="submitForm"/>
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script lang="ts" setup>
import {ref} from 'vue';
import {LoginRequest} from 'src/types/auth'
import {useAuth} from 'src/stores/auth-store'
import {useQuasar} from 'quasar'
import router from 'src/router'
import {storeToRefs} from 'pinia'

const loading = ref<Boolean>(false);
const form = ref<LoginRequest>({email: '', password: ''})

const q = useQuasar()
const {token, user} = storeToRefs(useAuth())
const {login, fetchUser} = useAuth()

const submitForm = async () => {
  loading.value = true;
  try {
    await login(form.value)
    await router.push({name: 'home'})
  } catch (err: any) {
    q.notify(err.message)
    loading.value = false
  } finally {
    await fetchUser()
    loading.value = false
  }
}
</script>

<style>

.bg-image {
  background-image: linear-gradient(135deg, #7028e4 0%, #e5b2ca 100%);
}
</style>
