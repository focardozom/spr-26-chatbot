"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ChatInterface from "./components/ChatInterface";
import { API_KEY_STORAGE } from "@/lib/storage";

export default function Home() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const apiKey = sessionStorage.getItem(API_KEY_STORAGE);
    if (!apiKey) {
      router.push("/login");
      return;
    }
    setReady(true);
  }, [router]);

  const handleChangeApiKey = () => {
    sessionStorage.removeItem(API_KEY_STORAGE);
    router.push("/login");
  };

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg">Cargando...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 dark:bg-gray-900">
      <header className="border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-800">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">IBEM Chat</h1>
          <button
            onClick={handleChangeApiKey}
            className="rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
          >
            Cambiar API Key
          </button>
        </div>
      </header>

      <main className="flex flex-1 flex-col p-6">
        <div className="flex h-full flex-1 flex-col">
          <ChatInterface />
        </div>
      </main>
    </div>
  );
}
