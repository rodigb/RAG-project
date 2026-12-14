import ChatInput from "@/feature/chat/components/ChatInput";
import ChatMessages from "@/feature/chat/components/ChatMessages";

export default function App() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-5 py-8 sm:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-gray-950 dark:text-white">
        Chat
      </h1>
      <ChatMessages />
      <ChatInput />
    </main>
  );
}
