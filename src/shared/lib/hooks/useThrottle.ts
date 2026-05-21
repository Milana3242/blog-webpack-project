import { useCallback, useRef } from "react";

//это хук который ограничивает частоту вызова функции.
//тоесть первый вузов-функция выполняется сразу,delay-сколько по времени функция не будет выполняться,после истечения delay-функция снова выполняется
//в нашем приложении используется для скролла(чтоб запрос на получение новых статей выполнялся один раз при прокрутке а не кучу раз)
export function useThrottle(callback: (...args: any[]) => void, delay: number) {
  const throttleRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout>();
  return useCallback(
    (...args: any[]) => {
      if (!throttleRef.current) {
        callback(...args);
        throttleRef.current = true;
      }

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        throttleRef.current = false;
      }, delay);
    },
    [callback, delay]
  );
}
