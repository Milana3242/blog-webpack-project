import { addDecorator } from '@storybook/react';
import { Theme } from 'app/providers/ThemeProvider/types';
import { RouterDecorator } from 'shared/config/RouterDecorator/RouterDecorator';
import { StyleDecorator } from 'shared/config/StyleDecorator/StyleDecorator';
import { ThemeDecorator } from 'shared/config/ThemeDecorator/ThemeDecorator';

export const parameters = {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
        matchers: {
            color: /(background|color)$/i,
            date: /Date$/,
        },
    },
};

addDecorator(StyleDecorator);
addDecorator(ThemeDecorator(Theme.LIGHT));
addDecorator(RouterDecorator);
