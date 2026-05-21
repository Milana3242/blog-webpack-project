import { ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import i18nForTests from "@/shared/config/i18n/i18nForTests";
import { MemoryRouter } from "react-router-dom";
import { StateSchema, StoreProvider } from "@/app/providers/StoreProvider";
import { render } from "@testing-library/react";

export interface componentRenderOptions {
  route?: string;
  initialState?: DeepPartial<StateSchema>;
}

// этот компонент нужен чтоб все компоненты которые мы прокидываем в тесты Jest были обернуты
// в стор(с initialState  который мы придумываем в тестах чтоб протестировать функционал),
// роутер и библиотеку с иностранными языками
export function componentRender(
  component: ReactNode,
  options: componentRenderOptions = {}
) {
  const { route = "/", initialState } = options;

  return render(
    <MemoryRouter initialEntries={[route]}>
      <StoreProvider initialState={initialState}>
        <I18nextProvider i18n={i18nForTests}>{component}</I18nextProvider>
      </StoreProvider>
    </MemoryRouter>
  );
}
