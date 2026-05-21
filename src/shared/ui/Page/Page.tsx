import {
  memo,
  MutableRefObject,
  ReactNode,
  UIEvent,
  useEffect,
  useRef,
} from "react";
import { useInfiniteScroll } from "@/shared/lib/hooks/useInfiniteScroll";
import cls from "./Page.module.scss";
import { classNames } from "@/shared/lib/classnames/classnames";
import { StateSchema, useAppDispatch } from "@/app/providers/StoreProvider";
import { useLocation } from "react-router-dom";
import { setScrollPosition } from "@/features/scrollSave/model/slices/scrollSaveSlices";
import { useSelector } from "react-redux";
import { useThrottle } from "@/shared/lib/hooks/useThrottle";
import { getScrollSaveByPath } from "@/features/scrollSave";

interface PageProps {
  className?: string;
  children: ReactNode;
  onScrollEnd?: () => void;
}


export const Page = memo((props: PageProps) => {
  const { className, children, onScrollEnd } = props;
  const dispatch = useAppDispatch();
  const wrapperRef = useRef() as MutableRefObject<HTMLDivElement>;
  const triggerRef = useRef() as MutableRefObject<HTMLDivElement>;
  const { pathname } = useLocation();
  const scrollPosition = useSelector((state: StateSchema) =>
    getScrollSaveByPath(state, pathname)
  );


  useInfiniteScroll({
    triggerRef,
    wrapperRef,
    callback: onScrollEnd,
  });

  useEffect(() => {
    wrapperRef.current.scrollTop = scrollPosition; //при возврате на предыдущую страницу скролл чтоб сохранялся на том же месте
  }, []);

  const onScroll = useThrottle((e: UIEvent<HTMLDivElement>) => {
    dispatch(
      setScrollPosition({ path: pathname, position: e.currentTarget.scrollTop })
    );
  }, 500);

  return (
    <section
      onScroll={onScroll}
      ref={wrapperRef}
      className={classNames(cls.Page, {}, [className])}
    >
      {children}
      <div ref={triggerRef} />
    </section>
  );
});
