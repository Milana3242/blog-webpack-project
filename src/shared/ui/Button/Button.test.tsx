import { Button } from './Button';
import {render,screen} from '@testing-library/react'
import { ThemeButton } from '@/features/ThemeButton';

describe("Button", () => {
  test("Button include text", () => {
        render(<Button>TEXT</Button>)
        expect(screen.getByText('TEXT')).toBeInTheDocument()
  });
  test("Button include class", () => {
        render(<Button className='clear'>TEXT</Button>)
        expect(screen.getByText('TEXT')).toHaveClass('clear')
        screen.debug()
  });

});
