import { classNames } from "@/shared/lib/classnames/classnames";
import cls from "./Rating.module.scss";
import { Card } from "@/shared/ui/Card/Card";
import { VStack } from "@/shared/ui/Stack/VStack/VStack";
import { Text } from "@/shared/ui/Text/Text";
import { StarRating } from "@/shared/ui/StarRating/StarRating";
import { Modal } from "@/shared/ui/Modal/Modal";
import { useState } from "react";
import { Input } from "@/shared/ui/Input/Input";
import { HStack } from "@/shared/ui/Stack/HStack/HStack";
import { Button } from "@/shared/ui/Button/Button";
import { BrowserView, MobileView } from "react-device-detect";
import { Drawer } from "@/shared/ui/Drawer/Drawer";

interface IRatingProps {
  className?: string;
  feedBackTitle: string;
  hasFeedBack?: boolean;
  onCancel?: (starsCount: number) => void;
  onAccept?: (starsCount: number, feedback?: string) => void;
  title: string;
  rate?: number;
}

export function Rating({
  className,
  title,
  feedBackTitle,
  onAccept,
  onCancel,
  hasFeedBack,
  rate = 0,
}: IRatingProps) {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [starsCount, setStarsCount] = useState(rate);
  const [feedBack, setFeedBack] = useState("");

  function onSelectStars(stars: number) {
    setStarsCount(stars);
    if (hasFeedBack) {
      setModalIsOpen(true);
    } else {
      onAccept?.(stars);
    }
  }

  function onSaveFeedback() {
    setModalIsOpen(false);
    onAccept?.(starsCount, feedBack);
  }
  function onCancelFeedback() {
    setModalIsOpen(false);
    onCancel?.(starsCount);
  }

  const content = (
    <VStack>
      <Text text={feedBackTitle} />
      <Input
        className={cls["rating-input"]}
        onChange={setFeedBack}
        placeholder={`Ваша оценка:${starsCount}.Опишите почему:`}
      />
      <HStack gap="16">
        <Button onClick={onSaveFeedback}>Отправить</Button>
        <Button onClick={onCancelFeedback}>Отменить</Button>
      </HStack>
    </VStack>
  );

  return (
    <Card className={classNames(cls.Rating, {}, [className])}>
      <VStack align="center">
        <Text text={starsCount ? "Спасибо за оценку!" : title} />
        <StarRating selectedStars={starsCount} onSelect={onSelectStars} />
      </VStack>
      <BrowserView>
        <Modal lazy isOpen={modalIsOpen}>
          {content}
        </Modal>
      </BrowserView>
      <MobileView>
        <Drawer lazy isOpen={modalIsOpen}>
          {content}
        </Drawer>
      </MobileView>
    </Card>
  );
}
