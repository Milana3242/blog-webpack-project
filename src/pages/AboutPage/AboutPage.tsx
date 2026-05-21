import { Rating } from "@/entities/rating";
import { StarRating } from "@/shared/ui/StarRating/StarRating";
import { useTranslation } from "react-i18next";

export interface IAboutPageProps {}

function AboutPage(props: IAboutPageProps) {
  const { t } = useTranslation();

  return (
    <div>
      {t("О сайте")}
    <Rating onCancel={(s)=>console.log(s)} onAccept={(stars,feedBack)=>console.log(stars,feedBack)} hasFeedBack title="Oцените пж" feedBackTitle="Оцените"/>
    </div>
  );
}

export default AboutPage;
