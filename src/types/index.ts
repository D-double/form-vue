import type { ErrorObject } from "@vuelidate/core";
import type { Ref } from "vue";

export interface IInputProps {
  error?: ErrorObject[];
  value?: Ref<string | null, string | null> | string;
  name: string;
  type?: string;
  placeholder: string;
  active?: boolean;
}

interface ILabel {
  id: number;
  text: string;
}

export interface IFormData {
  id: number;
  label: ILabel[];
  recordType: number;
  login: string;
  password: string | null;
}

export interface IListItemProps {
  data: IFormData;
  index?: number;
}

export interface IRecordType {
  text: string;
  value: number;
}
