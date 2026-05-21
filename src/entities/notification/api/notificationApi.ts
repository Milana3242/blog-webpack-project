import { rtkApi } from "@/shared/api/rtkApi";
import { Notification } from "../model/types/notification";

//добавление в rtkApi endpoints новый endpoints,который отправляет запрос на бэк для получения уведомлений
const notificationApi = rtkApi.injectEndpoints({
  endpoints: (build) => ({
    getNotification: build.query<Notification[], null>({
      query: () => ({
        url: "/notifications",
      }),
    }),
  }),
});
//через эту константу можно получить все необходимые параметры-data,isLoading,error и тд
export const useNotifications = notificationApi.useGetNotificationQuery;
