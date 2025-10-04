import { defineStore } from "pinia";
import type { IFormData, IRecordType } from "../types";
interface IFormState {
  forms: IFormData[];
  currentId: number;
  newForm: IFormData | null;
  recordType: IRecordType[]
}

export const useFormStore = defineStore("form", {
  state: (): IFormState => ({
    forms: [],
    currentId: 0,
    newForm: null,
    recordType: [
      { text: "LDAP", value: 1 },
      { text: "Локальная", value: 2 },
    ],
  }),
  actions: {
    changeForm(data: IFormData, index: number) {
      this.forms[index] = data;
    },
    addForm(data: IFormData) {
      this.forms.push(data);
      this.currentId = data.id;
      this.newForm = null;
      localStorage.setItem('forms_vue', JSON.stringify(this.forms))
    },
    addNewForm(data: IFormData) {
      this.newForm = data;
      this.currentId = data.id;
    },
    removeForm(id: number) {      
      const newForms = this.forms.filter((elem)=> elem.id !== id);
      this.forms = newForms;
      localStorage.setItem('forms_vue', JSON.stringify(this.forms))
    },
    getLocalForms(){
      const localForms = localStorage.getItem('forms_vue');
      if(localForms){
        const arrForms = JSON.parse(localForms);
        this.forms = arrForms;
        const lastIndex = arrForms.length - 1;
        this.currentId = lastIndex >= 0 ? arrForms[lastIndex].id : 0;
      }
    }
  },
});
