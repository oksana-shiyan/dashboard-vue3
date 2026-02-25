<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="header transparent text-dark q-pa-md q-pa-md-lg js-header" v-scroll="headerActive">
      <div class="row items-center q-col-gutter-x-md">
        <div class="col-auto">
          <q-btn
            round
            flat
            dense
            @click="toggleLeftDrawer"
            icon="fa-solid fa-bars"
            aria-label="Menu"
          />
        </div>
        <div class="col-auto">
          <q-toolbar-title class="text-h2 flex items-center">
            <span class="q-mr-md" v-if="$q.screen.gt.xs">Dashboard | Test</span>
            <a href="mailto:{{ user.email }}" class="link-with-bg bg-grey-8">{{ user.email }}</a>
          </q-toolbar-title>
        </div>

        <div class="col">
          <div class="row items-center justify-end no-wrap q-gutter-x-md">
            <q-btn round flat dense :icon="$q && $q.fullscreen && $q.fullscreen.isActive ? 'fa-regular fa-circle-xmark' : 'fa-solid fa-expand'" @click="$q.fullscreen.toggle()" v-if="$q.screen.gt.sm"></q-btn>
            <q-btn round flat dense @click="logoutUser">
              <q-avatar size="26px">
                <q-icon name="fa-solid fa-right-to-bracket"/>
              </q-avatar>
            </q-btn>
          </div>
        </div>
      </div>
    </q-header>

    <Sidebar v-model="leftDrawerOpen"></Sidebar>

    <q-page-container>
      <router-view/>
    </q-page-container>
  </q-layout>
</template>

<style lang="scss" scoped>
  .header {
    transition: background-color 0.3s, box-shadow 0.3s;

    &.active {
      background-color: $white !important;
      box-shadow: 0 0 8px rgba($secondary, 0.1);
    }
  }
</style>

<style lang="scss">
.q-btn {
  .q-icon {
    &.fa-expand,
    &.fa-bars {
      font-size: 1.25em;
    }
  }
}
</style>

<script setup lang="ts">
import {ref} from 'vue'
import {useQuasar} from 'quasar'
import {useAuth} from 'src/stores/auth-store'
import router from 'src/router'
import {storeToRefs} from 'pinia'
import Sidebar from 'src/components/common/Sidebar.vue'

const leftDrawerOpen = ref(false)
const $q = useQuasar()
const {user} = storeToRefs(useAuth())
const {logout} = useAuth()
let headerIsActive = false

const logoutUser = async (): Promise<void> => {
  try {
    await logout()
    router.push({name: 'login'})
  } catch (err) {
    console.log(err)
  } finally {
  }
}

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

const headerActive = (position: number) => {
  const header = document.getElementsByClassName('js-header')[0];

  if (position > 10) {
    header.classList.add('active');
  } else {
    header.classList.remove('active');
  }
}
</script>