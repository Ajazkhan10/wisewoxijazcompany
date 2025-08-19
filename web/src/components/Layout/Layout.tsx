import { ReactNode } from "react";
import Footer from "../Footer";
import Navbar from "../Navbar";

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="bg-[#001E2B]">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout
