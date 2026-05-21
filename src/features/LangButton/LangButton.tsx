import { useTranslation } from "react-i18next";
import { memo } from "react";
import { Button } from "@/shared/ui/Button/Button";
import { ButtonTheme } from "@/shared/ui/Button/Button";
import { classNames } from "@/shared/lib/classnames/classnames";

interface LangButtonProps {
  className?: string;
  short?: boolean;
}

export const LangButton = memo(({ className, short }: LangButtonProps) => {
  const { t, i18n } = useTranslation();

  const toggle = async () => {
    i18n.changeLanguage(i18n.language === "ru" ? "en" : "ru");
  };

  return (
    <Button
      className={classNames("", {}, [className])}
      theme={ButtonTheme.CLEAR}
      onClick={toggle}
    >
      {t(short ? "Короткий язык" : "Язык")}
    </Button>
  );
});
