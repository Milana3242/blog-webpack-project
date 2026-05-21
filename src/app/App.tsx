import { useTheme } from "./providers/ThemeProvider";
import { AppRoutes } from "./providers/routes";
import { classNames } from "@/shared/lib/classnames/classnames";
import { Navbar } from "@/widgets/Navbar";
import { Sidebar } from "@/widgets/Sidebar";
import { Suspense } from "react";

const App = () => {
  const { theme } = useTheme();

  return (
    <div className={classNames("app", {}, [theme])}>
      <Suspense fallback="...">
        <Navbar />
        <div className="content-page">
          <Sidebar />
          <AppRoutes />
          {/* <Counter/> */}
        </div>
      </Suspense>
    </div>
  );
};

export default App;
