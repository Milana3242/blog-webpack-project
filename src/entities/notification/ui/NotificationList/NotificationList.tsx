import * as React from "react";
import { useNotifications } from "../../api/notificationApi";
import { NotificationItem } from "../NotificationItem/NotificationItem";
import { VStack } from "@/shared/ui/Stack/VStack/VStack";
import cls from "./NotificationList.module.scss";
import { classNames } from "@/shared/lib/classnames/classnames";
import { Skeleton } from "@/shared/ui/Skeleton/Skeleton";
export interface INotificationProps {
  className?: string;
}

export function NotificationList({ className }: INotificationProps) {
  const { data, isLoading } = useNotifications(null,{
    pollingInterval:10000//это лонгпулинг.с периодичность в 10 сек будет уходить запрос на сервер чтоб уведомления всегда были актуальными
  });

  if (isLoading) {
    return (
        <VStack
            gap="16"
            max
            className={classNames(cls.NotificationList, {}, [className])}
        >
            <Skeleton width="100%" border="8px" height="80px" />
            <Skeleton width="100%" border="8px" height="80px" />
            <Skeleton width="100%" border="8px" height="80px" />
        </VStack>
    );
}
  return (
    <VStack className={classNames(cls.NotificationList, {}, [className])}>
      {data?.map((item) => {
        return <NotificationItem key={item.id} item={item} />;
      })}
    </VStack>
  );
}
