import React from 'react';
import { ComponentStory, ComponentMeta } from '@storybook/react';

import { ArticleDetailsRecommendationList } from './ArticleDetailsRecommendationList';

export default {
    title: 'features/ArticleDetailsRecommendationList',
    component: ArticleDetailsRecommendationList,
    argTypes: {
        backgroundColor: { control: 'color' },
    },
} as ComponentMeta<typeof ArticleDetailsRecommendationList>;

const Template: ComponentStory<typeof ArticleDetailsRecommendationList> = (args) => <ArticleDetailsRecommendationList {...args} />;

export const Normal = Template.bind({});
Normal.args = {
   
};