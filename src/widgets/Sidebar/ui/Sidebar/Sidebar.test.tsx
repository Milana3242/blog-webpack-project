import { fireEvent, screen } from "@testing-library/react";
import { Sidebar } from "./Sidebar";
import { componentRender } from "@/shared/lib/tests/componentRender/componentRender";

describe("Sidebar", () => {
  test("find Sidebar", () => {
    componentRender(<Sidebar />);
    expect(screen.getByTestId("sidebar")).toBeInTheDocument();
  });
  test("Sidebar collapsed", () => {
    componentRender(<Sidebar />);
    const toogleBtn = screen.getByTestId("sidebar-toggle");
    fireEvent.click(toogleBtn);
    expect(screen.getByTestId("sidebar")).toHaveClass("collapsed");
  });
});
