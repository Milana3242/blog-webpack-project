import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./EditableProfileCard.module.scss";
import { ProfileCard } from "@/entities/profile";
import { useCallback, useEffect } from "react";
import { useAppDispatch } from "@/app/providers/StoreProvider";
import { useSelector } from "react-redux";
import { Currency } from "@/entities/currency";
import { Country } from "@/entities/country";
import {
    DynamicModuleLoader,
    ReducersList,
} from "@/shared/lib/components/DynamicModuleLoader";
import profile, {
    updateProfile,
} from "../../model/slice/profileSlice";
import {
    getProfileError,
    getProfileForm,
    getProfileIsLoading,
    getProfileReadonly,
} from "../../model/selectors/getProfile";
import { fetchProfileData } from "../../model/services/fetchProfileData";
import { EditableProfileCardHeader } from "../EditableProfileCardHeader/EditableProfileCardHeader";

interface IEditableProfileCardProps {
  className?: string;
  id: string;
}

const reducers: ReducersList = {
  profile: profile,
};

export function EditableProfileCard({
  className,
  id,
}: IEditableProfileCardProps) {
  const dispatch = useAppDispatch();
  const formData = useSelector(getProfileForm);
  const isLoading = useSelector(getProfileIsLoading);
  const error = useSelector(getProfileError);
  const readonly = useSelector(getProfileReadonly);

  useEffect(() => {
    if (id) {
      dispatch(fetchProfileData(id));
    }
  }, []);

  const onChangeFirstname = useCallback(
    (value?: string) => {
      dispatch(updateProfile({ first: value || "" }));
    },
    [dispatch]
  );

  const onChangeLastname = useCallback(
    (value?: string) => {
      dispatch(updateProfile({ lastname: value || "" }));
    },
    [dispatch]
  );

  const onChangeCity = useCallback(
    (value?: string) => {
      dispatch(updateProfile({ city: value || "" }));
    },
    [dispatch]
  );

  const onChangeAge = useCallback(
    (value?: string) => {
      dispatch(updateProfile({ age: Number(value || 0) }));
    },
    [dispatch]
  );

  const onChangeUsername = useCallback(
    (value?: string) => {
      dispatch(updateProfile({ username: value || "" }));
    },
    [dispatch]
  );

  const onChangeAvatar = useCallback(
    (value?: string) => {
      dispatch(updateProfile({ avatar: value || "" }));
    },
    [dispatch]
  );

  const onChangeCurrency = useCallback(
    (currency: Currency) => {
      dispatch(updateProfile({ currency }));
    },
    [dispatch]
  );

  const onChangeCountry = useCallback(
    (country: Country) => {
      dispatch(updateProfile({ country }));
    },
    [dispatch]
  );
  return (
    <DynamicModuleLoader reducers={reducers}>
      <div className={classNames(cls.EditableProfileCard, {}, [className])}>
        <EditableProfileCardHeader/>
        <ProfileCard
          data={formData}
          isLoading={isLoading}
          error={error}
          readonly={readonly}
          onChangeFirstname={onChangeFirstname}
          onChangeLastname={onChangeLastname}
          onChangeAge={onChangeAge}
          onChangeCity={onChangeCity}
          onChangeUsername={onChangeUsername}
          onChangeAvatar={onChangeAvatar}
          onChangeCurrency={onChangeCurrency}
          onChangeCountry={onChangeCountry}
        />
      </div>
    </DynamicModuleLoader>
  );
}
