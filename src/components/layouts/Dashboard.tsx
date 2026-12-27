import { ReactNode } from "react";

import { UserRole } from "@/helpers/validation";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Configurator from "./Configurator";
import ConfiguratorBtn from "./ConfiguratorBtn";
import Footer from "./Footer";

interface DashboardLayoutProps {
  children: ReactNode;
  userRole: UserRole;
}

const DashboardLayout = ({ children, userRole }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen bg-blue-gray-50/50">
      <Sidebar userRole={userRole} />
      <div className="flex flex-col min-h-screen p-4 xl:ml-80">
        <Navbar />
        <Configurator />
        <ConfiguratorBtn />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;
