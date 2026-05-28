"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { API_KEY_STORAGE } from "@/lib/storage";

export default function SetupPage() {
  const router = useRouter();
  const [apiKey, setApiKey] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedKey = apiKey.trim();
    if (!trimmedKey) {
      setError("Por favor, ingresa tu API key de OpenAI.");
      return;
    }

    if (!trimmedKey.startsWith("sk-")) {
      setError("La API key debe comenzar con 'sk-'.");
      return;
    }

    sessionStorage.setItem(API_KEY_STORAGE, trimmedKey);
    router.push("/");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 rounded-lg border border-gray-200 bg-white p-8 shadow-md dark:border-gray-700 dark:bg-gray-800">
        <div className="text-center">
          <div className="mb-4 flex justify-center">
            <Image
              src="/images/logo.png"
              alt="IBEM Logo"
              width={120}
              height={120}
              priority
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">IBEM Chatbot</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Ingresa tu API key de OpenAI para comenzar
          </p>
        </div>

        {error && (
          <div className="rounded-md bg-red-50 p-4 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              OpenAI API Key
            </label>
            <input
              id="apiKey"
              name="apiKey"
              type="password"
              autoComplete="off"
              required
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
              placeholder="sk-..."
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              La key se guarda solo en esta sesión del navegador y no se envía a ninguna base de datos.
            </p>
          </div>

          <button
            type="submit"
            className="group relative flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Comenzar
          </button>
        </form>
      </div>
    </div>
  );
}
