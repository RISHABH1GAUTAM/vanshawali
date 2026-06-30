import { Outlet } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";

const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
        
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;
