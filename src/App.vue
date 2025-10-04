<script setup lang="ts">
import { computed } from "vue";
import ListItem from "./components/ListItem.vue";
import type { IListItemProps } from "./types";
import { useFormStore } from "./store/form";

const formStore = useFormStore()
formStore.getLocalForms()
const newForm = computed(()=> formStore.newForm);
const forms = computed(()=> formStore.forms);
const currentId = computed(()=> formStore.currentId);
const createForm = () => {
  formStore.addNewForm({
    id: currentId.value + 1,
    label: [''],
    recordType: 2,
    login: '',
    password: '',
  })
};
const changeItem = (val: IListItemProps)=>{
  if (val.index !== undefined) {
    formStore.changeForm(val.data, val.index)    
  }
}
const addItem = (val: IListItemProps)=>{
    formStore.addForm(val.data)    

}


</script>

<template>
  <div>
    <h1 class="title">
      <span>Учетные записи</span> 
      <button @click="createForm">+</button>
    </h1>
  </div>
  <ListItem
    @change="changeItem"
    v-for="data, index in forms"
    :key="data.id"
    :data="data"
    :index="index"
  />
  <ListItem
    @change="addItem"
    v-if="newForm"
    :key="newForm.id"
    :data="newForm"    
  />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
