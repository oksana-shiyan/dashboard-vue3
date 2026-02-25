<template>
  <q-breadcrumbs separator="-" gutter="md" class="text-grey-4 q-py-md text-body2" active-color="primary">
    <q-breadcrumbs-el :to="{ name: 'home'}" icon="fa-solid fa-house" />

    <template v-slot:separator>
      <span class="separator"></span>
    </template>

    <template v-for="(value, key) in items" :key="key">
      <q-breadcrumbs-el  v-if="value.routeName" :key="key" :to="{ name: value.routeName}" :label="value.title" :icon="value.icon" />
      <q-breadcrumbs-el  v-else  :label="value.title" :icon="value.icon" />
    </template>
  </q-breadcrumbs>
</template>

<style lang="scss">
  .q-breadcrumbs__separator {
    display: inline-flex;
  }

  .separator {
    display: inline-block;
    width: 8px;
    height: 1px;
    background-color: currentColor;
  }

  .q-breadcrumbs__el-icon {
    font-size: inherit;
  }
</style>

<script setup lang="ts">
  import {ref} from 'vue';
  import { MenuItem } from 'src/types/page'

  const props = defineProps(['value'])
  const items = ref<MenuItem[]|any>(props.value)
</script>