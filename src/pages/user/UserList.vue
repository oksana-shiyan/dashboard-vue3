<template>
  <q-page class="q-px-md q-px-md-lg q-pb-lg">
    <Breadcrumbs :value="[{title: 'Users', icon: 'fa-solid fa-user-group'}]"></Breadcrumbs>

    <div class="q-py-md">
      <div class="row items-center justify-end q-col-gutter-md">
        <div class="col-12 col-lg-4 col-xl-3">
          <q-input v-model="filter.query" borderless debounce="300" dense filled placeholder="Search">
            <template v-slot:append>
              <q-icon name="fa-solid fa-magnifying-glass"/>
            </template>
          </q-input>
        </div>
        <div class="col-12 col-lg-4 col-xl-2">
          <q-select filled v-model="filter.role" :options="roleOptions" class="my-select" dense label="Role" options-dense dropdown-icon="fa-solid fa-caret-down" />
        </div>
        <div class="col-auto">
          <div class="row items-center no-wrap q-gutter-sm">
            <q-btn round flat dense icon="fa-solid fa-filter" @click="onRequest"/>
            <q-btn round flat dense icon="fa-solid fa-xmark" @click="clearFilter"/>
          </div>
        </div>
      </div>
    </div>

    <h3 class="q-mb-md">Users</h3>

    <q-table :columns="columns"
             :hide-pagination="true"
             :rows="users"
             :rows-per-page-options="[0]"
             class="no-shadow"
             row-key="name"
             separator="cell"
    >
      <template v-slot:body-cell-action="props">
        <q-td :props="props">
          <div class="q-gutter-md row justify-end">
            <q-btn round flat dense color="grey-5" icon="fa-solid fa-pen-to-square" @click="router.push({name: 'show-user', params: {id: props.row.id}})"/>
            <q-btn round flat dense color="grey-5" icon="fa-solid fa-trash-can" @click="openConfirmModal(props.row)"/>
          </div>
        </q-td>
      </template>
    </q-table>

    <div class="q-py-lg flex justify-end">
      <q-pagination
          icon-prev="fa-solid fa-chevron-left"
          icon-next="fa-solid fa-chevron-right"
          v-model="pagination.page"
          direction-links
          gutter="8px"
          color="secondary"
          max-pages=10
          :max="pagination.total ? Math.ceil(pagination.total/pagination.perPage) : 0"
          @update:model-value="onRequest"
      />
    </div>

    <confirm-delete :show="showConfirmDelete" @cancel="showConfirmDelete = false" @confirm="remove"/>
  </q-page>
</template>

<script lang="ts" setup>
import {useUser} from 'src/stores/user-store'
import {ref} from 'vue'
import {useQuasar} from 'quasar';
import {useRouter} from 'vue-router';

import User from 'src/types/models/user'
import {type Pagination} from 'src/types/response'
import {UserFilter, type UserRequestParam} from 'src/types/user';

import Breadcrumbs from 'components/common/Breadcrumbs.vue'
import ConfirmDelete from 'components/dialog/ConfirmDelete.vue'

const {fetchUsers, deleteUser} = useUser();
const showConfirmDelete = ref<boolean>(false)
const columns = [
  {name: 'id', label: 'Id', align: 'left', field: 'id', sortable: true},
  {name: 'name', align: 'center', label: 'Fullname', field: 'name', sortable: true},
  {name: 'email', align: 'center', label: 'Email', field: 'email', sortable: true},
  {name: 'role', align: 'center', label: 'Role', field: 'role', sortable: true},
  {name: 'action', align: 'action', label: '', field: 'action', sortable: false},
];
const q = useQuasar()
const users = ref<User[]>([]);
const filter = ref<UserFilter>({query: null, role: null})
const pagination = ref<Pagination>({page: 1, perPage: 20, total: 0});
const current = ref<User>(new User())
const roleOptions = ['user', 'admin']
const router = useRouter()

const onRequest = async (): Promise<void> => {
  const {data, meta} = await fetchUsers({filter: filter.value, page: pagination.value} as UserRequestParam)
  users.value = data
  pagination.value = meta as Pagination
}

onRequest()

const clearFilter = async (): Promise<void> => {
  await Object.keys(filter.value).forEach(key => {
    filter.value[key] = null;
  });

  await onRequest()
}

const openConfirmModal = (user: User): void => {
  current.value = user
  showConfirmDelete.value = true
}

const remove = async (): Promise<void> => {
  try {
    await deleteUser(current.value.id)
    q.notify({type: 'positive', message: `User ${current.value.email} was successfully removed`})
    current.value = new User()
    await onRequest()
    showConfirmDelete.value = false
  } catch (err) {
    q.notify(err.message)
  }
}
</script>