"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", content: "Halo! Saya Chatbot Ragil. Ada yang bisa dibantu?" },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // 1. Tampilkan pesan user
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      // 2. Kirim ke Backend Next.js
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: input }), 
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      // 3. Ambil jawaban
      // @ts-ignore (Biar gak rewel soal tipe data)
      const botReply = data.text || data.output || data.content || data.result || "Maaf, format jawaban tidak dikenali.";
      
      setMessages([...newMessages, { role: "bot", content: botReply }]);
    } catch (error) {
      console.error("Error:", error);
      setMessages([...newMessages, { role: "bot", content: "Maaf, terjadi kesalahan sistem." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-4 bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden h-[80vh] flex flex-col">
        <div className="bg-blue-600 p-4 text-white font-bold text-center">
          Tugas Chatbot Ragil
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`p-3 rounded-lg max-w-[80%] ${msg.role === "user" ? "bg-blue-500 text-white rounded-br-none" : "bg-gray-200 text-gray-800 rounded-bl-none"}`}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && <p className="text-gray-400 text-sm animate-pulse">Sedang mengetik...</p>}
        </div>
        <div className="p-4 border-t border-gray-200 flex gap-2">
          <input
            type="text"
            className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="Ketik sesuatu..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage} disabled={loading} className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 disabled:opacity-50">
            Kirim
          </button>
        </div>
      </div>
    </main>
  );
}