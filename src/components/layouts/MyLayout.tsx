import { Outlet } from "react-router-dom";
import Footer from "../sections/footer/Footer";
import Header from "../sections/header/Header";

const MyLayout = () => {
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

export default MyLayout;
