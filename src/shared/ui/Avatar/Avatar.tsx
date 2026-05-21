import { useMemo } from "react";
import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./Avatar.module.scss";
import { AppImage } from "../AppImage/AppImage";
import { Skeleton } from "../Skeleton/Skeleton";
import { Icon } from "../Icon/Icon";
import userFilled from "@/shared/assets/icons/user-filled.svg";

export interface IAvatarProps {
  src?: string;
  alt?: string;
  size?: number;
  className?: string;
}

export function Avatar({ src, alt, size, className }: IAvatarProps) {
  const styles = useMemo(
    () => ({
      width: size || 100,
      height: size || 100,
    }),
    [size]
  );

  const errorFallback = (
    <Icon width={size} height={size} Svg={userFilled}/>
  );
  const fallback = (
    <Skeleton width={size} height={size} />
  );

  return (
    <AppImage
      errorFallback={errorFallback}
      fallback={fallback}
      className={classNames(cls.Avatar, {}, [className])}
      src={src}
      alt={alt}
      style={styles}
    ></AppImage>
  );
}
