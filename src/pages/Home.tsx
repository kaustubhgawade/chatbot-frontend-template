import Sidebar from "../layouts/SideBar";
import ChatSection from "../layouts/Chat";

export default function Home() {
  return (
    <div className="h-screen flex bg-black overflow-hidden">
      <Sidebar />
      <ChatSection />
    </div>
  );
}
