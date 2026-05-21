import "@/app/styles/index.scss";
import { Story } from "@storybook/react";
import { BrowserRouter } from "react-router-dom";

export const RouterDecorator = (StoryComponent: Story) => (
  //этот декоратор нужен чтоб все стори были обернуты в BrowserRouter
  <BrowserRouter>
    <StoryComponent />
  </BrowserRouter>
);
