import { classNames } from "./classnames";

describe("ClassNames", () => {
  test("classNames with only element", () => {
    expect(classNames("class")).toBe("class");
    // expect(true).toBe(true)
  });
  test("classNames with additional element", () => {
    expect(classNames("class", {}, ["class1", "class2"])).toBe(
      "class class1 class2"
    );
  });
  test("classNames with mods", () => {
    expect(classNames("class", {hovered:true},["class1", "class2"])).toBe(
      "class class1 class2 hovered"
    );
  });
  test("classNames with one mod is false", () => {
    expect(classNames("class", {hovered:true,scrollable:false},["class1", "class2"])).toBe(
      "class class1 class2 hovered"
    );
  });
  test("classNames with one mod is undefined", () => {
    expect(classNames("class", {hovered:true,scrollable:undefined},["class1", "class2"])).toBe(
      "class class1 class2 hovered"
    );
  });
});
