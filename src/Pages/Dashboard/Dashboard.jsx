import { Outlet } from "react-router-dom";
import SideBar from "../../Components/Dashboard/SideBar";
import TopBar from "../../Components/Dashboard/TopBar";

export default function Dashboard() {
  return (
    <div className="dashboard-shell">
      <div className="dashboard-layout">
        <SideBar />
        <main className="dashboard-main">
          <div className="dashboard-topbar-wrap">
            <TopBar />
          </div>
          <div className="dashboard-content">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
