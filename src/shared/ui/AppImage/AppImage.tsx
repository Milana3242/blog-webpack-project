import {
  ImgHTMLAttributes,
  ReactElement,
  useLayoutEffect,
  useState,
} from "react";

export interface IAppImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallback?: ReactElement;
  errorFallback?: ReactElement;
}

//это компонент для поддержки загрузки изображений с поддержкой состояния загрузки(isLoading) и ошибки(hasError)

export function AppImage({
  src,
  alt = "image",
  fallback,
  errorFallback,
  ...otherProps
}: IAppImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  //этот хук выполняется синхронно после изменений в DOM(тоесть компонент рендерится и этот хук выполняется сразу,до отрисовки изображения)
  //хук useEffect тут не подходит,так как при нем при рендере сначала отрисовывается изображение потом только выполняется код из хука
  useLayoutEffect(() => {
    const img = new Image();
    img.src = src ?? "";
    img.onload = () => {
      setIsLoading(false);
    };
    img.onerror = () => {
      setIsLoading(false);
      setHasError(true);
    };
  }, [src]);

  if (isLoading && fallback) {
    return fallback;
  }
  if (hasError && errorFallback) {
    return errorFallback;
  }
  return <img src={src} alt={alt} {...otherProps}></img>;
}
