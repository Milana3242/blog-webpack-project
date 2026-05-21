import * as React from "react";

export interface IErrorPageProps {}

export function ErrorPage(props: IErrorPageProps) {

  return (
    <div>
      Произошла ошибка!!! <button onClick={()=>window.location.reload()}>Обновите страницу</button>
    </div>
  );
}
