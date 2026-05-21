//компонент для ассинхронной подгрузки библиотек @react-spring/web и @use-gesture/react
import { Spring } from "@react-spring/web";
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
//import библиотек
type SpringType = typeof import("@react-spring/web");
type GestureType = typeof import("@use-gesture/react");

interface AnimationContextPayload {
  Spring?: SpringType;
  Gesture?: GestureType;
  isLoaded?: boolean;
}

const AnimationContext = createContext<AnimationContextPayload>({});

//Этот хук позволяет любому компоненту получить доступ к загруженным библиотекам.
export const useAnimationLibs = () => {
  return useContext(AnimationContext) as Required<AnimationContextPayload>;
};

const getAsyncAnimationModules = () => {
  //обе либы загружаются одновременно
  return Promise.all([
    import("@react-spring/web"),
    import("@use-gesture/react"),
  ]);
};

interface AnimationProviderProps {
  children: ReactNode;
}

export const AnimationProvider = ({children}: AnimationProviderProps) => {
  // Место для хранения библиотек
  const SpringRef = useRef<SpringType>();
  const GestureRef = useRef<GestureType>();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    getAsyncAnimationModules().then(([Spring, Gesture]) => {
      SpringRef.current = Spring; // Сохраняем первую библиотеку
      GestureRef.current = Gesture; // Сохраняем вторую библиотеку
      setIsLoaded(true); // Говорим что загрузка завершена
    });
  }, []);
  return (
    // Раздаем библиотеки всем детям
    <AnimationContext.Provider
      value={{
        Gesture: GestureRef.current,
        Spring: SpringRef.current,
        isLoaded,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
};
