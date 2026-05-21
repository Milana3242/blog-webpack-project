import { memo, useState } from "react";
import { useTranslation } from "react-i18next";
import cls from "./Sidebar.module.scss";
import { classNames } from "@/shared/lib/classnames/classnames";
import { Button } from "@/shared/ui/Button/Button";
import { ButtonSize, ButtonTheme } from "@/shared/ui/Button/Button";
import { ThemeButton } from "@/features/ThemeButton";
import { LangButton } from "@/features/LangButton/LangButton";
import { SidebarItem } from "../SidebarItem/SidebarItem";
import { SidebarItemType, getSidebarItems } from "../../model/selectors/getSidebarItems";
import { useSelector } from "react-redux";
import { HStack } from "@/shared/ui/Stack/HStack/HStack";
import { VStack } from "@/shared/ui/Stack/VStack/VStack";

interface SidebarProps {
  className?: string;
}

export const Sidebar = memo(({ className }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const { t } = useTranslation();
  const SidebarItemsList=useSelector(getSidebarItems)

  const onToggle = () => {
    setCollapsed((prev) => !prev);
  };

  return (
    <div
      data-testid="sidebar"
      className={classNames(cls.Sidebar, { [cls.collapsed]: collapsed }, [
        className,
      ])}
    >
      <Button
        data-testid="sidebar-toggle"
        onClick={onToggle}
        className={cls.collapseBtn}
        theme={ButtonTheme.BACKGROUND_INVERTED}
        size={ButtonSize.L}
        square
      >
        {collapsed ? ">" : "<"}
      </Button>
      <VStack  className={cls.items}>
        {SidebarItemsList.map((item:SidebarItemType) => (
          <SidebarItem item={item} collapsed={collapsed} key={item.path} />
        ))}
      </VStack>
      <HStack justify="center" className={cls.switchers}>
        <ThemeButton />
        <LangButton short={collapsed} className={cls.lang} />
      </HStack>
    </div>
  );
});
