import {} from "react";
import { Button } from "@/shared/ui/Button/Button";
import cls from "./EditableProfileCardHeader.module.scss";
import { ButtonTheme } from "@/shared/ui/Button/Button";
import { Text } from "@/shared/ui/Text/Text";
import { useSelector } from "react-redux";
import { useAppDispatch } from "@/app/providers/StoreProvider";
import {
  cancelUpdateProfile,
  setProfileReadonly,
} from "../../model/slice/profileSlice";
import { getUserAuthData } from "@/entities/user";
import {
  getProfileData,
  getProfileReadonly,
} from "../../model/selectors/getProfile";
import { updateProfileData } from "../../model/services/updateProfileData";
export interface IProfilePageHeaderProps {}

export function EditableProfileCardHeader(props: IProfilePageHeaderProps) {
  const readonly = useSelector(getProfileReadonly);
  const authData = useSelector(getUserAuthData);
  const profileData = useSelector(getProfileData);
  const dispatch = useAppDispatch();
  const canEdit = authData?.id === profileData?.id;
  function onEdit() {
    dispatch(setProfileReadonly(false));
  }

  function onCancel() {
    dispatch(cancelUpdateProfile());
  }
  function onSave() {
    if (profileData?.id) {
      dispatch(updateProfileData(profileData.id));
    }
  }

  return (
    <div className={cls.ProfilePageHeader}>
      <Text title="Профиль" />
      {canEdit && (
        <div>
          {" "}
          {readonly && (
            <Button
              onClick={onEdit}
              className={cls.editBtn}
              theme={ButtonTheme.OUTLINE}
            >
              Редактировать
            </Button>
          )}
          {!readonly && (
            <>
              <Button
                onClick={onCancel}
                className={cls.editBtn}
                theme={ButtonTheme.OUTLINE}
              >
                Отменить
              </Button>
              <Button
                onClick={onSave}
                className={cls.editBtn}
                theme={ButtonTheme.OUTLINE}
              >
                Сохранить
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
