import ChatInput from "@/feature/chat/components/ChatInput";
import ChatMessages from "@/feature/chat/components/ChatMessages";

export default function ChatPage() {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight text-gray-950 dark:text-white">
        Chat
      </h1>
      <ChatMessages />
      <ChatInput />
    </>
  );
}
