import { Outlet } from "react-router-dom";
import FloatingCart from "@/components/FloatingCart";

export default function MainLayout() {
  return (
    <div className="min-h-screen w-full bg-[#38B6FF] relative">
      {/* Pages render here */}
      <Outlet />

      {/* GLOBAL shopping cart (ALL pages) */}
      <FloatingCart />
    </div>
  );
}
