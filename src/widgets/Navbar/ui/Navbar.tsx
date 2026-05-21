import { useCallback, useEffect, useState } from "react";

import { classNames } from "@/shared/lib/classnames/classnames";
import { Button } from "@/shared/ui/Button/Button";
import { LoginModal } from "@/features/AuthByUserName";
import cls from "./Navbar.module.scss";
import { ButtonTheme } from "@/shared/ui/Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { initAuthData } from "@/entities/user/model/slice/userSlice";
import { getUserAuthData } from "@/entities/user";
import {
  setNameValue,
  setPasswordValue,
} from "@/features/AuthByUserName/model/slice/loginSlice";
import { HStack } from "@/shared/ui/Stack/HStack/HStack";
import { Text, TextTheme } from "@/shared/ui/Text/Text";
import { NotificationButton } from "@/features/notificationButton/ui/NotificationButton";
import { AvatarDropdown } from "@/features/avatarDropdown/AvatarDropdown";

export interface INavbarProps {
  className?: string;
}

export function Navbar({ className }: INavbarProps) {
  const [isAuthModal, setIsAuthModal] = useState(false);
  const dispatch = useDispatch();
  const authData = useSelector(getUserAuthData);

  const onCloseModal = useCallback(() => {
    setIsAuthModal(false);
    dispatch(setNameValue(""));
    dispatch(setPasswordValue(""));
  }, []);

  const onShowModal = useCallback(() => {
    setIsAuthModal(true);
  }, []);


  useEffect(() => {
    dispatch(initAuthData());
  }, []);

  if (authData) {
    return (
      <header  className={classNames(cls.Navbar, {}, [className])}>
         <Text
          className={cls.appName}
          title={"Milana App"}
          theme={TextTheme.PRIMARY}
        />
        <HStack
          gap="16"
          justify="spacebetween"
          className={classNames(cls.actions, {}, [className])}
        >
          <AvatarDropdown />
          <NotificationButton />
        </HStack>
      </header>
    );
  }

  return (
    <HStack className={classNames(cls.Navbar)}>
      <div>MILANA</div>
      <Button
        theme={ButtonTheme.CLEAR}
        className={cls.links}
        onClick={onShowModal}
      >
        Войти
      </Button>
      {isAuthModal && (
        <LoginModal isOpen={isAuthModal} onClose={onCloseModal} />
      )}
    </HStack>
  );
}
