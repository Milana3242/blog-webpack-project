import {
  CombinedState,
  Reducer,
  ReducersMapObject,
  configureStore,
} from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import user from "@/entities/user/model/slice/userSlice";
import scrollSave from "@/features/scrollSave/model/slices/scrollSaveSlices";
import { createReducerManager } from "./reducerManager";
import { StateSchema, ThunkExtraArg } from "./StateSchema";
import { rtkApi } from "@/shared/api/rtkApi";
import { $api } from "@/shared/api/api";

export function createReduxStore(
  initialState?: StateSchema,
  asyncReducers?: ReducersMapObject<StateSchema>
) {
  const rootReducers: ReducersMapObject<StateSchema> = {
    ...asyncReducers,
    user,
    scrollSave,
    [rtkApi.reducerPath]:rtkApi.reducer
  };

  const extraArg: ThunkExtraArg = {
    api: $api,
};

  const reducerManager = createReducerManager(rootReducers);

  const store = configureStore({
    reducer: reducerManager.reduce as Reducer<CombinedState<StateSchema>>,
    devTools: __IS_DEV__,
    preloadedState: initialState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
      thunk: {
          extraArgument: extraArg,
      },
  }).concat(rtkApi.middleware),
  });

  // @ts-ignore
  store.reducerManager = reducerManager;

  return store;
}

export type AppDispatch = ReturnType<typeof createReduxStore>["dispatch"];
export const useAppDispatch = () => useDispatch<AppDispatch>();
