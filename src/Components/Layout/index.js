import { Outlet, useLocation } from "react-router-dom";
import Header from "../Header";
import "./index.scss";

function Layout() {
  const location = useLocation();
  const hideHeader = location.pathname === "/login";

  return (
    <div className="App">
      {!hideHeader && <Header />}

      <Outlet />
    </div>
  );
}

export default Layout;
