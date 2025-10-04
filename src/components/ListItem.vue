<script setup lang="ts">
import { ref, reactive, computed } from "vue";
import useVuelidate from "@vuelidate/core";
import { helpers, minLength, required, requiredIf, maxLength, numeric, maxValue, minValue } from "@vuelidate/validators";
import Input from "./Input.vue";
import type { IFormData, IListItemProps } from "../types";
import { useFormStore } from "../store/form";

const {recordType, removeForm} = useFormStore()
const {data, index} = defineProps<IListItemProps>();
const labelField = ref(data.label.join(';'));
const selected = ref(data.recordType);
const show = ref(false);
const loginField = ref(data.login);
const passwordField = ref<string | null>(data.password);

const rules = computed(() => ({
  labelField: {
    maxLength: helpers.withMessage(
      "Максимальная длина: 50 символов",
      maxLength(50)
    ),
  },
  selected: {
    maxValue: maxValue(2),
    minValueValue: minValue(1),
    numeric: numeric
  },
  loginField: {
    minLength: helpers.withMessage(
      `Минимальная длина: 2 символа`,
      minLength(2)
    ),
    required: helpers.withMessage('Полея обязательно для заполнения', required),
  },
  passwordField: {
    minLength: helpers.withMessage(
      `Минимальная длина: 8 символов`,
      minLength(8)
    ),
    maxLength: helpers.withMessage(
      "Максимальная длина: 100 символов",
      maxLength(100)
    ),
    required: helpers.withMessage('Полея обязательно для заполнения', requiredIf(() => (selected.value == recordType[1]?.value ? true : false))),
  },
}));

const v = useVuelidate(rules, { labelField, selected, loginField, passwordField });
// const emit = defineEmits(["change"]);
const emit = defineEmits<{
  (e: 'change', val: IListItemProps): void
}>()
const submitForm = () => {
  v.value.$touch(); // проверка и вывод сообщений

  if (v.value.$error) return;
  const newData: IFormData = {
    id: data.id,
    label: labelField.value.split(';'),
    login: loginField.value,
    password: selected.value == recordType[1]?.value ? passwordField.value : null,
    recordType: selected.value
  }
  emit("change", {
    data: newData,
    index: index
  });
};
</script>

<template>
  <form @focusout="submitForm" class="form">
    <Input name="label" placeholder="Значение" v-model:value="labelField" :error="v.labelField.$errors" type="text" />
    <select @change="submitForm" name="recordType" v-model="selected" class="input-text">
      <option v-for="option in recordType" :key="option.text" :value="option.value">
        {{ option.text }}
      </option>
    </select>
    <Input name="login" placeholder="Значение" v-model:value="v.loginField.$model" :error="v.loginField.$errors" />
    <div v-if="selected == recordType[1]?.value" class="form__pass">
      <Input name="password" placeholder="Пароль" v-model:value="v.passwordField.$model" :error="v.passwordField.$errors" :type="show ? 'text' : 'password'" />
      <button @focusout.stop @click="show = !show" type="button">
        <img v-if="show" src="../assets/img/eye-slash-regular.svg" alt="">
        <img v-else src="../assets/img/eye-regular.svg" alt="">
      </button>
    </div>
    <button @focusout.stop v-if="index !== undefined" class="form__trash" type="button" @click="()=>{removeForm(data.id)}">
      <img src="../assets/img/trash-alt-regular.svg" alt="">
    </button>
  </form>
</template>

<style lang="scss">
.form {
  display: grid;
  gap: 15px;
  grid-template-columns: repeat(5, 1fr);

  &__pass {
    position: relative;    

    button {
      position: absolute;
      top: 0;
      right: 0;
      height: 100%;
      width: 40px;
      z-index: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }

  &__pass, &__trash {
    height: 40px;
    img {
      // width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  
}
</style>
