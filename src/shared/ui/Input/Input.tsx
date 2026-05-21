import { memo } from "react";
import cls from "./Input.module.scss";
import { classNames } from "@/shared/lib/classnames/classnames";

//omit-берем все из React.InputHTMLAttributes<HTMLInputElement> кроме "onChange" | "value"|"readonly"
export type HTMLInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value" | "readonly"
>;

export interface IInputProps extends HTMLInputProps {
  className?: string;
  value?: string|number;
  placeholder: string;
  onChange?: (value: string) => void;
  readonly?: boolean;
}

export const Input = memo(
  ({
    value,
    placeholder,
    onChange,
    className,
    readonly,
    type = "text",
    ...otherProps
  }: IInputProps) => {
    //сразу отдаем наверх value а не весь event
    function changeValue(e: React.ChangeEvent<HTMLInputElement>) {
      if (readonly) return;
      onChange?.(e.target.value);
    }

    return (
      <div
        className={classNames(cls.Input, { [cls.readonly]: true }, [className])}
      >
        <input
          value={value}
          placeholder={placeholder}
          onChange={(e) => changeValue(e)}
          {...otherProps}
        />
      </div>
    );
  }
);
