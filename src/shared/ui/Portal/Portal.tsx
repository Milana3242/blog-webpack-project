import { ReactNode } from "react";
import { createPortal } from "react-dom";

export interface IPortalProps {
  children: ReactNode;
  element?: HTMLElement;
}

//Portal нужен для того чтоб любой компонент который мы хотим(в основном модалки,всплывашки)
//были отделены от остального дом-дерева,тоесть вне <div id='root'>.
//element означает куда мы ходим прокинуть этот компонент(по умолчанию просто в body документа)

export function Portal({ children, element = document.body }: IPortalProps) {
  return createPortal(children, element);
}
