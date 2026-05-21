import React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { ProfilePage } from "..";
import { StoreDecorator } from "@/shared/config/StoreDecorator/StoreDecorator";
import { Country } from "@/entities/country";
import { Currency } from "@/entities/currency";
import { ThemeDecorator } from "@/shared/config/ThemeDecorator/ThemeDecorator";
import { Theme } from "@/app/providers/ThemeProvider/types";
export default {
  title: "pages/ProfilePage",
  component: ProfilePage,
  argTypes: {
    backgroundColor: { control: "color" },
  },
} as ComponentMeta<typeof ProfilePage>;

const Template: ComponentStory<typeof ProfilePage> = (args) => (
  <ProfilePage {...args} />
);

export const Normal = Template.bind({});
Normal.args = {};
Normal.decorators = [
  StoreDecorator({
    profile: {
      form: {
        username: "admin",
        age: 22,
        country: Country.Ukraine,
        lastname: "ulbi tv",
        first: "asd",
        city: "asf",
        currency: Currency.USD,
      },
    },
  }),
];

export const Dark = Template.bind({});
Dark.args = {};
Dark.decorators = [
  ThemeDecorator(Theme.DARK),
  StoreDecorator({
    profile: {
      form: {
        username: "admin",
        age: 22,
        country: Country.Ukraine,
        lastname: "ulbi tv",
        first: "asd",
        city: "asf",
        currency: Currency.USD,
      },
    },
  }),
];
