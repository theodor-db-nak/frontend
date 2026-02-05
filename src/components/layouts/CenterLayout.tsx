import { Outlet } from "react-router-dom";
import Header from "../sections/header/Header";

const CenterLayout = () => {
  return (
    <section className="app-layout">
      <Header />
      <main>
        <Outlet />
      </main>
    </section>
  );
};

export default CenterLayout;
