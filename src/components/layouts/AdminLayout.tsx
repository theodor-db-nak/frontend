import { Outlet } from "react-router-dom";
import AdminHeader from "../sections/header/AdminHeader";

const AdminLayout = () => {
  return (
    <section className="admin-layout">
      <AdminHeader />
      <aside>admin menu</aside>
      <main>
        <Outlet />
      </main>
    </section>
  );
};

export default AdminLayout;
