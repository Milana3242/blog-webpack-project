import {
  AnyAction,
  CombinedState,
  EnhancedStore,
  Reducer,
  ReducersMapObject,
} from "@reduxjs/toolkit";

import { ArticleDetailSchema } from "@/entities/article";
import { ArticleDetailsPageSchema } from "@/pages/ArticleDetailsPage";
import { UserSchema } from "@/entities/user";
import { LoginSchema } from "@/features/AuthByUserName";
import { AddCommentFormSchema } from "@/features/addCommentForm";
import { ArticlesPageSchema } from "@/pages/ArticlesPage";
import { ScrollSaveSchema } from "@/features/scrollSave";
import { AxiosInstance } from "axios";
import { rtkApi } from "@/shared/api/rtkApi";
import { ProfileSchema } from "@/features/editableProfileCard";

export interface StateSchema {
  user: UserSchema;
  scrollSave:ScrollSaveSchema
  [rtkApi.reducerPath]:ReturnType<typeof rtkApi.reducer>
  // Асинхронные редюсеры
  loginForm?: LoginSchema;
  profile?: ProfileSchema;
  articleDetails?:ArticleDetailSchema
  articlesPage?:ArticlesPageSchema
  addCommentForm?:AddCommentFormSchema
  articleDetailsPage?:ArticleDetailsPageSchema
}

export type StateSchemaKey = keyof StateSchema; //ключи из обьекта StateSchema (user,scrollSave... )
export type MountedReducers = OptionalRecord<StateSchemaKey, boolean>;

export interface ReducerManager {
  getReducerMap: () => ReducersMapObject<StateSchema>;
  reduce: (state: StateSchema, action: AnyAction) => CombinedState<StateSchema>;
  add: (key: StateSchemaKey, reducer: Reducer) => void;
  remove: (key: StateSchemaKey) => void;
  getMountedReducers: () => MountedReducers;
}

export interface ReduxStoreWithManager extends EnhancedStore<StateSchema> {
  reducerManager: ReducerManager;
}

export interface ThunkExtraArg {
  api: AxiosInstance;
}

export interface ThunkConfig<T> {
  rejectValue: T;
  extra: ThunkExtraArg;
  state: StateSchema;
}
