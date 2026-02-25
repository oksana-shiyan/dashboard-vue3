<template>
  <q-page class="q-pa-md q-pa-md-lg">
    <div class="q-mb-xl">
      <h1>H1 - Geologica Roman, Regular, size 26px, line-height 34px</h1>
      <h2>H2 - Geologica Roman, Regular, size 22px, line-height 28px</h2>
      <h3>H3 - Geologica Roman, Regular, size 20px, line-height 26px</h3>
      <h4>H4 - Geologica Roman, Regular, size 18px, line-height 24px</h4>
      <h5>H5 - Geologica Roman, Regular, size 16px, line-height 20px</h5>
      <h6>H6 - Geologica Roman, Regular, size 18px, line-height 14px</h6>
    </div>

    <div class="q-mb-xl">
      <p>p1 - Geologica Roman, Light, size 16px, line-height 22px</p>
      <p class="text-body1">p2 - Geologica Roman, Light, size 14px, line-height 20px</p>
      <p class="text-body2">p3 - Geologica Roman, Light, size 12px, line-height 18px </p>
    </div>

    <div class="q-mb-xl">
      <div class="q-gutter-sm q-mb-md">
        <q-btn color="primary" label="Button" />
        <q-btn color="blue-8" label="Button" />
        <q-btn color="primary" outline label="Button" />
      </div>
      <div class="q-gutter-sm q-mb-md">
        <q-btn color="primary" label="Button" disable />
        <q-btn color="blue-8" label="Button" disable />
        <q-btn color="primary" outline label="Button" disable />
      </div>
      <div class="q-gutter-sm q-mb-md">
        <q-btn color="primary" label="Button" icon="fa-regular fa-rectangle-xmark" />
        <q-btn color="blue-8" label="Button" icon="fa-regular fa-rectangle-xmark" />
        <q-btn color="primary" outline label="Button" icon="fa-regular fa-rectangle-xmark" />
      </div>
      <div class="q-gutter-sm q-mb-md">
        <q-btn color="primary" label="Button" icon-right="fa-regular fa-rectangle-xmark" />
        <q-btn color="blue-8" label="Button" icon-right="fa-regular fa-rectangle-xmark" />
        <q-btn color="primary" outline label="Button" icon-right="fa-regular fa-rectangle-xmark" />
      </div>
      <div class="q-gutter-sm q-mb-md">
        <q-btn color="primary" label="Button" size="sm" />
        <q-btn color="blue-8" label="Button" size="sm" />
        <q-btn color="primary" outline label="Button" size="sm" />
      </div>
      <div class="q-gutter-sm q-mb-md">
        <q-btn color="primary" label="Button" icon="fa-regular fa-rectangle-xmark" size="sm" />
        <q-btn color="blue-8" label="Button" icon="fa-regular fa-rectangle-xmark" size="sm" />
        <q-btn color="primary" outline label="Button" icon="fa-regular fa-rectangle-xmark" size="sm" />
      </div>
      <div class="q-gutter-sm q-mb-md">
        <q-btn color="primary" label="Button" icon-right="fa-regular fa-rectangle-xmark" size="sm" />
        <q-btn color="blue-8" label="Button" icon-right="fa-regular fa-rectangle-xmark" size="sm" />
        <q-btn color="primary" outline label="Button" icon-right="fa-regular fa-rectangle-xmark" size="sm" />
      </div>
    </div>

    <div class="q-mb-xl">
      <a href="#">Link</a>
    </div>

    <q-input filled dense placeholder="Input" class="q-mb-md" />
    <q-input filled dense placeholder="Input" :error="true" :no-error-icon="true" error-message="Error Text" bottom-slots class="q-mb-md" />

    <q-input v-model="password" filled dense placeholder="Password" :type="isPwd ? 'password' : 'text'" class="q-mb-md">
      <template v-slot:append>
        <q-icon
          :name="isPwd ? 'visibility_off' : 'visibility'"
          class="cursor-pointer"
          @click="isPwd = !isPwd"
        />
      </template>
    </q-input>

    <q-select filled dense options-dense :options="['Google', 'Facebook', 'Twitter', 'Apple', 'Oracle']" label="Standard" dropdown-icon="fa-solid fa-caret-down" class="q-mb-md" />

    <q-input filled dense v-model="date" mask="date" class="q-mb-md">
      <template v-slot:append>
        <q-icon name="fa-regular fa-calendar" class="cursor-pointer">
          <q-popup-proxy cover transition-show="scale" transition-hide="scale" :square="true">
            <q-date
              v-model="date"
              :minimal="true"
              :square="true"
              :locale="{ daysShort: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] }"
              :years-in-month-view="true"
              mask="YYYY/MM//DD"
            ></q-date>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>

    <q-input filled dense v-model="time" mask="time" class="q-mb-md">
      <template v-slot:append>
        <q-icon name="fa-regular fa-clock" class="cursor-pointer">
          <q-popup-proxy cover transition-show="scale" transition-hide="scale">
            <q-time v-model="time"></q-time>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>

    <q-input
      v-model="textarea"
      filled
      type="textarea"
      placeholder="Text area"
      class="q-mb-md"
    />

    <q-input v-model="search" filled dense type="search" placeholder="Search..." class="q-mb-md">
      <template v-slot:append>
        <q-icon name="fa-solid fa-magnifying-glass" />
      </template>
    </q-input>

    <q-checkbox v-model="checkbox" dense label="Checkbox" class="q-mb-md" />

    <div class="q-gutter-sm q-mb-md">
      <q-radio v-model="radio" dense val="line" label="Line" />
      <q-radio v-model="radio" dense val="rectangle" label="Rectangle" />
      <q-radio v-model="radio" dense val="ellipse" label="Ellipse" />
      <q-radio v-model="radio" dense val="polygon" label="Polygon" />
    </div>

    <div class="q-mb-md">
      <q-pagination
        icon-prev="fa-solid fa-chevron-left"
        icon-next="fa-solid fa-chevron-right"
        v-model="paginationExample"
        direction-links
        :max-pages="3"
        :max="10"
        gutter="8px"
        color="secondary"
      />
    </div>

    <q-toggle
      v-model="toggle"
      dense
      checked-icon="fa-solid fa-grip-lines-vertical"
      unchecked-icon="fa-solid fa-grip-lines-vertical"
    />
  </q-page>
</template>

<script lang="ts" setup>
  import {ref} from 'vue'

  const password = ref<string>('');
  const isPwd = ref<Boolean>(true);

  const date = ref('2019/02/01');
  const time = ref('10:56');

  const textarea = ref('');
  const search = ref('');
  const checkbox = ref('');
  const radio = ref('');

  const paginationExample = ref(3);
  const toggle = ref(false);
</script>