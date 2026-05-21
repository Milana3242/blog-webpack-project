import { Story } from "@storybook/react";
import loginForm from "@/features/AuthByUserName/model/slice/loginSlice"; //reducer loginReducer
import profile from "@/features/editableProfileCard/model/slice/profileSlice";
import { StateSchema, StateSchemaKey } from "@/app/providers/StoreProvider/config/StateSchema";
import { Reducer } from "@reduxjs/toolkit";
import { StoreProvider } from "@/app/providers/StoreProvider";

  //этот декоратор нужен чтоб все стори были обернуты в StoreProvider


export type ReducersList = {
    [name in StateSchemaKey]?: Reducer<NonNullable<StateSchema[name]>>;
}


const defaultAsyncReducers: ReducersList = {
  loginForm: loginForm,
  profile: profile,
};

export const StoreDecorator =
  (state: DeepPartial<StateSchema>, asyncReducers?: ReducersList) =>
  (StoryComponent: Story) =>
    (
      <StoreProvider
        initialState={state}
        asyncReducers={{ ...defaultAsyncReducers, ...asyncReducers }}
      >
        <StoryComponent />
      </StoreProvider>
    );
