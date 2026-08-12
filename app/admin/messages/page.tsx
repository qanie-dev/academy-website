"use client";

import { useEffect, useState } from "react";

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);

  async function fetchMessages() {
    const res = await fetch("/api/messages");
    const data = await res.json();
    setMessages(data);
  }

  async function deleteMessage(id: number) {
    if (!confirm("Delete this message?")) return;

    await fetch("/api/messages", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    fetchMessages();
  }

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Messages
      </h1>

      <div className="space-y-6">
        {messages.map((msg: any) => (
          <div
            key={msg.id}
            className="border border-gray-200 rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col space-y-2">
              <h2 className="font-bold text-xl text-gray-900">
                {msg.name}
              </h2>
              
              <div className="flex flex-col sm:flex-row sm:gap-6 text-sm text-gray-600">
                <p className="flex items-center">
                  <span className="font-medium mr-1">Email:</span> {msg.email}
                </p>
                <p className="flex items-center">
                  <span className="font-medium mr-1">Phone:</span> {msg.phone}
                </p>
              </div>

              <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-gray-700 leading-relaxed">
                  {msg.message}
                </p>
              </div>

              <button
                onClick={() => deleteMessage(msg.id)}
                className="mt-4 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition-colors duration-200 self-start"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {messages.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-xl border border-gray-200">
            <p className="text-gray-500 text-lg">No messages yet</p>
          </div>
        )}
      </div>
    </div>
  );
}