import { useAppDispatch } from "@/app/providers/StoreProvider";
import { loginByUsername } from "@/features/AuthByUserName/model/services/loginByUsername";
import {
  setNameValue,
  setPasswordValue,
} from "@/features/AuthByUserName/model/slice/loginSlice";
import { useCallback } from "react";
import { useSelector } from "react-redux";
import { Button } from "@/shared/ui/Button/Button";
import { Input } from "@/shared/ui/Input/Input";
import { getLoginUsername } from "@/features/AuthByUserName/model/selectors/getLoginUsername";
import { getLoginPassword } from "@/features/AuthByUserName/model/selectors/getLoginPassword";
import { getLoginIsLoading } from "@/features/AuthByUserName/model/selectors/getLoginIsLoading";
import { getLoginError } from "@/features/AuthByUserName/model/selectors/getLoginError";
import { DynamicModuleLoader, ReducersList } from "@/shared/lib/components/DynamicModuleLoader";
import loginForm from "@/features/AuthByUserName/model/slice/loginSlice"; //reducer loginReducer
import { Text, TextTheme } from "@/shared/ui/Text/Text";

export interface ILoginFormProps {
  className?: string;
  onSuccess: () => void; //при успешной авторизации вызывается эта функция(в нашем случае чтоб при нажатии на кнопку выйти форма с авторизайией не открывалась снова)
}

const reducers: ReducersList = {
  loginForm: loginForm,
};

function LoginForm({ className, onSuccess }: ILoginFormProps) {
  const dispatch = useAppDispatch();

  const username = useSelector(getLoginUsername);
  const password = useSelector(getLoginPassword);
  const isLoading = useSelector(getLoginIsLoading);
  const error = useSelector(getLoginError);

  const onChangeUsername = useCallback(
    (value: string) => {
      dispatch(setNameValue(value));
    },
    [dispatch]
  );

  const onChangePassword = useCallback(
    (value: string) => {
      dispatch(setPasswordValue(value));
    },
    [dispatch]
  );

  const onLoginClick = useCallback(async () => {
    const result = await dispatch(loginByUsername({ password, username }));
    if ((result.meta.requestStatus = "fulfilled")) {
      onSuccess();
    }
  }, [dispatch, password, username, onSuccess]);

  return (
    <DynamicModuleLoader  reducers={reducers}>
      <Text title="Форма авторизации" />
      {!!error == true && (
        <Text
          text="Вы ввели неверный логин или пароль"
          theme={TextTheme.ERROR}
        />
      )}
      <Input onChange={onChangeUsername} value={username} placeholder="name" />
      <br></br>
      <br></br>
      <Input
        placeholder="password"
        value={password}
        onChange={onChangePassword}
      />
      <Button onClick={onLoginClick}>SignIn</Button>
    </DynamicModuleLoader>
  );
}
export default LoginForm;
