//это функция добавления параметров строки запроса на бэк в url адрес сайта
export function getQueryParams(params: Record<string, string>) {
  // Берём текущие параметры из URL
  const searchParams = new URLSearchParams(window.location.search);
  // Добавляем/обновляем параметры
  Object.entries(params).forEach(([name, value]) => {
    if (value != undefined) {
      searchParams.set(name, value); // Устанавливаем параметр
    }
  });
  return `?${searchParams.toString()}`;
}

export function addQueryParams(params: Record<string, string>) {
  // Меняем URL без перезагрузки страницы
  window.history.pushState(null, "", getQueryParams(params));
}
