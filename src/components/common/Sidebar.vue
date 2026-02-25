<template>
  <q-drawer
      :v-model="dropdown"
      show-if-above
      class="bg-blue-9 q-py-lg"
      :width="260"
  >
    <div class="q-px-lg q-mb-xl">
      <q-img
        src="../../assets/logo.svg"
        spinner-color="white"
        style="max-width: 101px; height: 22px;"
      />
    </div>
    <q-list class="drawer-navigation">
      <q-item v-for="(value, key) in items" :key="key" :to="{name: value.routeName}" :disable="currentRouteName === value.routeName" class="drawer-navigation__item">
        <q-item-section avatar class="min-w-none">
          <q-icon :name="value.icon" class="drawer-navigation__icon" />
        </q-item-section>
        <q-item-section>
          <q-item-label>{{ value.title }}</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </q-drawer>
</template>

<style lang="scss">
  .drawer-navigation {
    &__item {
      position: relative;
      padding: 8px 24px;
      overflow: hidden;
      font-size: 16px;
      font-weight: 400;

      &.disabled {
        opacity: 1 !important;
        color: $primary;

        &:before {
          position: absolute;
          top: 50%;
          left: -1px;
          transform: translate(0, -50%);
          border-radius: 0px 4px 4px 0px;
          content: '';
          display: block;
          width: 5px;
          height: 48px;
          background-color: $primary;
        }
      }

      &:not(:last-child) {
        margin-bottom: 8px;
      }
    }

    &__icon {
      font-size: 20px !important;
    }
  }
</style>

<script setup lang="ts">
import {computed, ref} from 'vue'
import {useRoute} from 'vue-router'
import {MenuItem} from 'src/types/page'

const route = useRoute()
const currentRouteName = computed(() => route.name)
const props = defineProps(['value'])
const dropdown = ref<boolean | any>(props.value)
const items: Array<MenuItem> = [
  {
    routeName: 'home',
    icon: 'fa-solid fa-table-columns',
    title: 'Dashboard'
  },
  {
    routeName: 'users',
    icon: 'fa-solid fa-user-group',
    title: 'Users'
  },
  {
    routeName: 'settings',
    icon: 'fa-solid fa-sliders',
    title: 'Settings'
  }
]
</script>