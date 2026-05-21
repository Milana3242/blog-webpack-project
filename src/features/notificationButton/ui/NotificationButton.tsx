import { NotificationList } from "@/entities/notification";
import * as React from "react";
import { BrowserView, MobileView } from "react-device-detect";
import { Button, ButtonTheme } from "@/shared/ui/Button/Button";
import { Drawer } from "@/shared/ui/Drawer/Drawer";
import { Icon } from "@/shared/ui/Icon/Icon";
import { Popover } from "@/shared/ui/Popover/Popover";
import profile from "@/shared/assets/icons/profile.svg";
import cls from './NotificationButton.module.scss'
import { AnimationProvider } from "@/shared/lib/components/AnimationContextPayload";

export interface INotificationButtonProps {}

export function NotificationButton({}: INotificationButtonProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  function onCloseDrawer() {
    setIsOpen(false);
  }
  function onOpenDrawer() {
    console.log("www", isOpen);
    setIsOpen(true);
  }

  const trigger = (
    <Button onClick={onOpenDrawer} theme={ButtonTheme.CLEAR}>
      <Icon Svg={profile} inverted />
    </Button>
  );

  return (
    <div >
      <BrowserView>
        <Popover direction="bottom left" trigger={trigger}>
          <NotificationList className={cls.notifications}/>
        </Popover>
      </BrowserView>
      <MobileView>
        {trigger}
        <Drawer isOpen={isOpen} onClose={onCloseDrawer}>
          <NotificationList />
        </Drawer>
        </MobileView>
    </div>
  );
}
