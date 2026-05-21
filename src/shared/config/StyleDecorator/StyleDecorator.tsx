import '@/app/styles/index.scss'
import { Story } from '@storybook/react'

//этот декоратор нужен чтоб во все стори прокидывались стили/переменные из index.scss
export const StyleDecorator=(story:()=>Story)=>story()








