//тренировочный компонент


// import { useState } from "react";
// import { Icon } from "../Icon/Icon";
// import starIcon from "@/shared/assets/icons/star.svg";
// import { classNames } from "@/shared/lib/classnames/classnames";
// import cls from "./StarRating.module.scss";

// export interface IStarRatingProps {
//   className?: string;
//   onSelect: (selectStar: number) => void;
//   selectedStar: number;
// }

// export function StarRating2({
//   className,
//   onSelect,
//   selectedStar = 0,
// }: IStarRatingProps) {
//   const stars = [1, 2, 3, 4, 5];
//   const [currentStarsCount, setCurrentStarsCount] = useState(0);
//   const [isSelected, setIsSelected] = useState(Boolean(selectedStar));

//   const onHover = (starsCount: number) => () => {
//     if (!isSelected) {
//       setCurrentStarsCount(starsCount);
//     }
//   };
//   const onLeave = () => {
//     if (!isSelected) {
//       setCurrentStarsCount(0);
//     }
//   };

//   const onClick = (starNumber: number) => () => {
//     if (!isSelected) {
//       onSelect(starNumber);
//       setCurrentStarsCount(starNumber);
//       setIsSelected(true);
//     }
//   };

//   return (
//     <div>
//       {stars.map((starNumber) => {
//         return (
//           <Icon
//             className={classNames(
//               cls.starIcon,
//               {
//                 [cls.selected]: isSelected,
//               },
//               [currentStarsCount >= starNumber ? cls.hovered : cls.normal,className],
//               )}
//             Svg={starIcon}
//             key={starNumber}
//             onMouseEnter={onHover(starNumber)}
//             onMouseLeave={onLeave}
//             onClick={onClick(starNumber)}
//           ></Icon>
//         );
//       })}
//     </div>
//   );
// }
