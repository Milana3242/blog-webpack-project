import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { routeConfig } from "./config/routeConfig/routeConfig";
import { PageLoader } from "@/shared/ui/PageLoader";

export interface IAppProps {}

export function AppRoutes(props: IAppProps) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {Object.values(routeConfig).map(({ path, element }, index) => (
          <Route path={path} element={element} key={"app-routes" + index} />
        ))}
      </Routes>
    </Suspense>
  );
}
