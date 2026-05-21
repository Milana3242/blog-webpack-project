import { ReactNode } from "react";
import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./Code.module.scss";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import Copy from "@/shared/assets/icons/copy.svg";
import { ButtonTheme } from "../Button/Button";

export interface ICodeProps {
  text: string;
  className?: string;
}

export function Code({ text, className }: ICodeProps) {
  function onCopy(){
    navigator.clipboard.writeText(text)
  }
  return (
    <pre>
      <div className={classNames(cls.Code, {}, [className])}>
        <Button theme={ButtonTheme.CLEAR} onClick={onCopy} className={classNames(cls.copyBtn)}>
          <Copy />
        </Button>
        <code> {text}</code>
      </div>
    </pre>
  );
}
