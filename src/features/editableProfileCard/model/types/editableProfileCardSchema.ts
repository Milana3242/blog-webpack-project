import { Profile } from "@/entities/profile";

export interface ProfileSchema {
    data?: Profile; //то что пришло с сервера(не меняем никогда)
    form?: Profile; //тут измененное пользователем состояние того что пришло с сервера,т.е измененная data
    isLoading: boolean;
    error?: string;
    readonly: boolean;
  }
