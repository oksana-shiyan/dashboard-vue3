<template>
  <q-page class="q-px-md q-px-md-lg q-pb-lg">
    <Breadcrumbs :value="[{title: 'Settings', icon: 'fa-solid fa-sliders'}]"></Breadcrumbs>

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
          <q-select filled v-model="filter.group" :options="groups" class="my-select" dense label="Group" options-dense dropdown-icon="fa-solid fa-caret-down" />
        </div>
        <div class="col-auto">
          <div class="row items-center no-wrap q-gutter-sm">
            <q-btn round flat dense icon="fa-solid fa-filter" @click="onRequest"/>
            <q-btn round flat dense icon="fa-solid fa-xmark" @click="clearFilter"/>
          </div>
        </div>
      </div>
    </div>

    <h3 class="q-mb-md">Settings</h3>

    <q-table :columns="columns"
             :hide-pagination="true"
             :rows="settings"
             :rows-per-page-options="[0]"
             class="no-shadow"
             row-key="name"
             separator="cell"
    >
      <template v-slot:body-cell-value="props">
        <q-td :props="props">
          <div v-if="props.row.type === 'switch'">
            <span v-if="props.row.value" class="text-green"> Yes </span>
            <span v-else class="text-red"> No </span>
          </div>
          <div v-if="props.row.type === 'multiselect'">
          <span> {{ props.row.value?.join(', ')  }} </span>
          </div>
          <div v-if="props.row.type !== 'multiselect' && props.row.type !== 'switch'">
            <span> {{ props.row.value }} </span>
          </div>
        </q-td>
      </template>
      <template v-slot:body-cell-key="props">
        <q-td :props="props">
          <p class="text-weight-medium no-margin">
            {{ props.row.key }}
          </p>
        </q-td>
      </template>
      <template v-slot:body-cell-isPublic="props">
        <q-td :props="props">
          <q-toggle
            dense
            v-model="props.row.isPublic"
            checked-icon="fa-solid fa-grip-lines-vertical"
            unchecked-icon="fa-solid fa-grip-lines-vertical"
            @update:model-value="update(props.row)"
          />
        </q-td>
      </template>
      <template v-slot:body-cell-action="props">
        <q-td :props="props">
          <div class="q-gutter-md row justify-end">
            <q-btn round flat dense icon="fa-solid fa-pen-to-square" color="grey-5" @click="openDialog(props.row)" />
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

    <q-dialog v-model="showDialog" title="My title" @ok="showDialog=false">
      <q-card bordered class="no-shadow">
        <q-card-section>
          <div class="row">
            <div class="col-12"><p>Setting: {{ current.key }}</p></div>
            <div class="col-12">
              <q-item>
                <setting-select
                    v-if="current.type==='select' || current.type==='multiselect'"
                    v-model="current"
                    :label="current.key"
                    float-label="Setting"
                    type="text"
                />
                <setting-switch
                    v-if="current.type==='switch'"
                    v-model="current"
                    :label="current.key"
                    float-label="Setting"
                    type="text"
                />
                <setting-input
                    v-if="current.type==='input'"
                    v-model="current"
                    :label="current.key"
                    float-label="Setting"
                    type="text"
                />
              </q-item>
            </div>
          </div>
          <q-card-actions align="right">
            <q-btn color="primary" label="OK" @click="update"/>
            <q-btn color="primary" label="Cancel" @click="showDialog=false"/>
          </q-card-actions>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<style lang="scss" scoped>
.q-btn {
  .q-icon {
    &.fa-filter {
      font-size: 1em;
    }
  }
}
</style>

<script lang="ts" setup>
import {ref} from 'vue'
import {useQuasar} from 'quasar';
import {Pagination} from 'src/types/response'
import Breadcrumbs from 'src/components/common/Breadcrumbs.vue'
import {useSetting} from 'app/src/stores/setting-store'
import Setting from 'app/src/types/models/setting'
import SettingSelect from 'src/components/inputs/setting/SettingSelect.vue'
import SettingSwitch from 'src/components/inputs/setting/SettingSwitch.vue'
import {SettingFilter, SettingRequestParam} from 'app/src/types/setting'
import SettingInput from 'src/components/inputs/setting/SettingInput.vue';

const {fetchSettings, updateSetting, fetchGroups} = useSetting();
const columns = [
  {name: 'group', align: 'left', label: 'Group', field: 'group', sortable: true, classes: 'ellipsis bg-blue-10 text-weight-regular', headerStyle: 'width: 225px'},
  {name: 'key', align: 'left', label: 'Key', field: 'key', sortable: true},
  {name: 'value', align: 'left', label: 'Value', field: 'value', sortable: true},
  {name: 'isPublic', align: 'left', label: 'isPublic', field: 'isPublic', sortable: true},
  {name: 'action', align: 'left', label: '', field: '', sortable: false},
];
const q = useQuasar()
const settings = ref<Setting[]>([]);
const filter = ref<SettingFilter>({query: null, group: null})
const pagination = ref<Pagination>({page: 1, perPage: 20, total: 0});
const current = ref<Setting>(new Setting())
const showDialog = ref<Boolean>(false)
const groups = ref<string[]>([])

const onRequest = async (): Promise<void> => {
  const {data, meta} = await fetchSettings({filter: filter.value, page: pagination.value} as SettingRequestParam)
  settings.value = data
  pagination.value = meta as Pagination
}

onRequest()

const getGroups = async (): Promise<void> => {
  groups.value = await fetchGroups()
}

getGroups()

const clearFilter = async (): Promise<void> => {
  await Object.keys(filter.value).forEach(key => {
    filter.value[key] = null;
  });

  await onRequest()
}

const openDialog = (setting: Setting) => {
  current.value = Object.assign({}, setting)
  showDialog.value = true
}

const update = async (): Promise<void> => {
  try {
    await updateSetting(current.value.id, current.value)
    showDialog.value = false
    await onRequest()
  } catch (err) {
    q.notify(err.message)
  }
}
</script>