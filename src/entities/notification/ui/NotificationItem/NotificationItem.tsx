import * as React from "react";
import { Notification } from "../../model/types/notification";
import { Card, CardTheme } from "@/shared/ui/Card/Card";
import { Text } from "@/shared/ui/Text/Text";
import cls from "./NotificationItem.module.scss";
export interface INotificationItemProps {
  item: Notification;
}

export function NotificationItem({ item }: INotificationItemProps) {


  const content = (
    <Card className={cls.NotificationItem} theme={CardTheme.OUTLINED}>
      <Text title={item.title} text={item.description} />
    </Card>
  );
  if (item.href) {
    return (
      <a className={cls.link} href={item.href}>
        {content}
      </a>
    );
  }
  return content;
}
