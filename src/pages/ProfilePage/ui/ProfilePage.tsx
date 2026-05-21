import { classNames } from "@/shared/lib/classnames/classnames";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Page } from "@/shared/ui/Page/Page";
import { VStack } from "@/shared/ui/Stack/VStack/VStack";
import { getUserAuthData } from "@/entities/user";
import { EditableProfileCard } from "@/features/editableProfileCard";
import { Text } from "@/shared/ui/Text/Text";
import { getRouteMain } from "@/shared/const/routes";

interface ProfilePageProps {
  className?: string;
}

const ProfilePage = ({ className }: ProfilePageProps) => {
  const authData = useSelector(getUserAuthData);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return <Text text="NOTFOUND!!!" />;
  }

  useEffect(() => {
    if (!authData) {
      navigate(getRouteMain());
    }
  }, [authData]);

  return (
    <Page className={classNames("", {}, [className])}>
      <VStack gap="16" max>
        <EditableProfileCard id={id} />
      </VStack>
    </Page>
  );
};

export default ProfilePage;
