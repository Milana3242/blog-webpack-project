import { getUserAuthData } from "@/entities/user";
import { logout } from "@/entities/user/model/slice/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { Avatar } from "@/shared/ui/Avatar/Avatar";
import { Dropdown, DropdownItem } from "@/shared/ui/Dropdown/Dropdown";
import { getRouteProfile } from "@/shared/const/routes";

export interface IAvatarDropdownProps {}

export function AvatarDropdown(props: IAvatarDropdownProps) {
  const dispatch = useDispatch();
  // const isAdmin = useSelector(isUserAdmin);
  // const isManager = useSelector(isUserManager);
  const authData = useSelector(getUserAuthData);

  const onLogout = () => {
    dispatch(logout());
  };

  // const isAdminPanelAvailable = isAdmin || isManager;

  if (!authData) {
    return null;
  }

  const itemsNavbar: DropdownItem[] = [
    {
      content: "Выйти",
      onClick: onLogout,
    },
    {
      content: "Профиль",
      href: getRouteProfile(authData?.id),
    },
  ];
  return (
    <Dropdown
      direction="bottom left"
      items={itemsNavbar}
      trigger={<Avatar size={30} src={authData.avatar} />}
    ></Dropdown>
  );
}
