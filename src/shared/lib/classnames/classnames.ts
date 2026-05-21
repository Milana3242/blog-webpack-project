export type Mods = Record<string, string | boolean | undefined>;

//это самодельный хелпер который помогает в первом параметре обьявлять главный класс,во втором какие то классы по условию(если true то класс добавится,в третьем параметре все остальные классы которые мы передали)
export function classNames(
  cls: string,
  mods: Mods = {},
  additional: Array<string | undefined> = []
): string {
  return [
    cls,
    ...additional.filter(Boolean),
    ...Object.entries(mods)
      .filter(([className, value]) => Boolean(value))
      .map(([className]) => className),
  ].join(" ");
}
