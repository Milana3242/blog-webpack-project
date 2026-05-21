import { MutableRefObject, useCallback, useRef } from "react";

//этот хук вызывается когда прошло delay миллисекунд с момента последнего вызова функциию
//тоесть этот хук ждет пока пользователь закончит что то делать и только через delay миллисек с момента когда закончит - вызвать функцию
//у нас используется в инпутах-как пользователь закончит писать в инпут отправляется запрос

export function useDebounce(callback: (...args: any[]) => void, delay: number) {
  const timer = useRef<NodeJS.Timeout>();
  return useCallback(
    (...args: any[]) => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
      timer.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );
}
