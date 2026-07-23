import { auth } from "@clerk/nextjs/server";
import ChatBotClient from "@/components/ChatBotClient";

export default async function ChatBot() {
  await auth.protect();

  return <ChatBotClient />;
}
