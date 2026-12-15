import Sidebar from "@/feature/navigation/components/Sidebar";
import { Outlet } from "react-router";

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <Sidebar />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-8 sm:px-8">
        <Outlet />
      </main>
    </div>
  );
}
