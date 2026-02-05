import { Outlet } from "react-router-dom";
import Header from "../sections/header/Header";
import Footer from "../sections/footer/Footer";

const AppLayout = () => {
  return (
    <section className="app-layout">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </section>
  );
};

export default AppLayout;
