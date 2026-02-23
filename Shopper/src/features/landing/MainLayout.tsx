import Footer from "../../components/layouts/Footer";
import Header from "../../components/layouts/Header";

const MainLayout = () => {
  return (
    <>
      <Header />
      <main className="container text-center">this is content</main>
      <Footer />
    </>
  );
};

export default MainLayout;
