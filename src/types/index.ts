import type { ErrorObject } from "@vuelidate/core";

export interface IInputProps {
  error?: ErrorObject[];
  value?: string;
  name: string;
  type?: string;
  placeholder: string;
  width?: string;
}
export interface IFormData {
  id: number;
  label: string[];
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
