import Sidebar from "@/feature/navigation/components/Sidebar";
import ChatInput from "@/feature/chat/components/ChatInput";
import ChatMessages from "@/feature/chat/components/ChatMessages";

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <Sidebar />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-8 sm:px-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-950 dark:text-white">
          Chat
        </h1>
        <ChatMessages />
        <ChatInput />
      </main>
    </div>
  );
}
