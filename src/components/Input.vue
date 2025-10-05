<script setup lang="ts">
import type { IInputProps } from "../types";

const emit = defineEmits(["update:value"]);
const props = defineProps<IInputProps>();

const updateValue = (e: Event) => {
  const input = e.target as HTMLInputElement;
  emit("update:value", input.value);
};

</script>

<template>
  <div class="form__wrapper" :class="{active: props.active}">
    <input
      class="form__input"
      :class="{form__input_err: props.error?.length}"
      :type="props.type"
      :name="props.name"
      :placeholder="props.placeholder"
      :value="props.value"
      @input="updateValue"
    />
    <TransitionGroup>
      <div class="form__error" v-for="element of props.error" :key="element.$uid">
        {{ element.$message }}
      </div>
    </TransitionGroup>
  </div>
</template>

<style lang="scss">
.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
