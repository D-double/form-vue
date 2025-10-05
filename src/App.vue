<script setup lang="ts">
import { computed, watch } from "vue";
import ListItem from "./components/ListItem.vue";
import type { IListItemProps } from "./types";
import { useFormStore } from "./store/form";

const formStore = useFormStore()
formStore.getLocalForms()
const newForm = computed(() => formStore.newForm);
const forms = computed(() => formStore.forms);
const currentId = computed(() => formStore.currentId);
const createForm = () => {
  formStore.addNewForm({
    id: currentId.value + 1,
    label: [],
    recordType: 2,
    login: '',
    password: '',
  })
};
watch(forms.value, ()=>{
  localStorage.setItem('forms_vue', JSON.stringify(forms.value));
})
const changeItem = (val: IListItemProps) => {
  if (val.index !== undefined) {
    console.log(val);
    formStore.changeForm(val.data, val.index)
  }
}
const addItem = (val: IListItemProps) => {
  formStore.addForm(val.data)

}


</script>

<template>
  <div class="container">
    <h1 class="title">
      <span>Учетные записи</span>
      <button @click="createForm">+</button>
    </h1>
    <p class="alert">
      <img src="./assets/img/cuida--alert-outline.svg" alt="">
      <span>
        Для указания нескольких меток для одной пары логин/пароль используйте разделитель - ;
      </span>
    </p>
    <div class="header">
      <p class="header__label">Метки</p>
      <p class="header__label">Тип записи</p>
      <p class="header__label">Логин</p>
      <p class="header__label">Пароль</p>
    </div>
    <ListItem @change="changeItem" v-for="data, index in forms" :key="data.id" :data="data" :index="index" />
    <ListItem @change="addItem" v-if="newForm" :key="newForm.id" :data="newForm" />
  </div>
</template>

<style scoped>

</style>
