"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import {
  Newspaper,
  FileText,
  Calendar,
  Image as ImageIcon,
  Save,
  Plus,
  Trash2,
} from "lucide-react";

interface NewsEvent {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  order: number;
  featured: boolean;
}

export default function NewsEventsPage() {
  const [events, setEvents] = useState<NewsEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  async function fetchEvents() {
    const res = await fetch("/api/news-events?admin=true");
    const data = await res.json();
    setEvents(data);
    setLoading(false);
  }

  function handleChange(
    index: number,
    field: keyof NewsEvent,
    value: string | boolean
  ) {
    const updated = [...events];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setEvents(updated);
  }

  async function saveEvents() {
    const res = await fetch("/api/news-events", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(events),
    });

    if (res.ok) {
      alert("News & Events updated successfully.");
      fetchEvents();
    } else {
      alert("Something went wrong.");
    }
  }

  async function addEvent() {
    const res = await fetch("/api/news-events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "New Event",
        description: "Description",
        image: "/images/default.jpg",
        date: "2026-07-04",
        featured: false,
      }),
    });

    if (res.ok) {
      fetchEvents();
    } else {
      alert("Something went wrong.");
    }
  }

  async function deleteEvent(id: number) {
    if (!confirm("Delete this event?")) return;

    const res = await fetch("/api/news-events", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      fetchEvents();
    } else {
      alert("Something went wrong.");
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <h2 className="text-2xl font-bold text-[#082B5C]">Loading...</h2>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-6xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-[#082B5C]">
              News & Events
            </h1>

            <p className="text-gray-500 mt-2">
              Manage academy news and events.
            </p>
          </div>

          <button
            onClick={addEvent}
            className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold"
          >
            <Plus size={18} />
            Add Event
          </button>
        </div>

        <div className="space-y-8 mt-10">
          {events.map((event, index) => (
            <div
              key={event.id}
              className="bg-white rounded-3xl shadow-lg p-8"
            >
              <div className="flex justify-between items-start mb-8">
                <h2 className="text-2xl font-bold text-[#082B5C]">
                  Event {index + 1}
                </h2>

                <button
                  onClick={() => deleteEvent(event.id)}
                  className="bg-red-600 hover:bg-red-700 transition text-white px-5 py-2 rounded-xl flex items-center gap-2 font-semibold"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>

              <div className="space-y-6">
                {/* Title */}
                <div>
                  <label className="font-semibold block mb-2 text-[#082B5C]">
                    Title
                  </label>

                  <div className="relative">
                    <Newspaper
                      className="absolute left-4 top-4 text-gray-400"
                      size={20}
                    />

                    <input
                      value={event.title}
                      onChange={(e) =>
                        handleChange(index, "title", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                      placeholder="Enter event title"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="font-semibold block mb-2 text-[#082B5C]">
                    Description
                  </label>

                  <div className="relative">
                    <FileText
                      className="absolute left-4 top-4 text-gray-400"
                      size={20}
                    />

                    <textarea
                      rows={4}
                      value={event.description}
                      onChange={(e) =>
                        handleChange(index, "description", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 resize-none outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                      placeholder="Enter event description"
                    />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="font-semibold block mb-2 text-[#082B5C]">
                    Date
                  </label>

                  <div className="relative">
                    <Calendar
                      className="absolute left-4 top-4 text-gray-400"
                      size={20}
                    />

                    <input
                      type="date"
                      value={event.date}
                      onChange={(e) =>
                        handleChange(index, "date", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                    />
                  </div>
                </div>

                {/* Image */}
                <div>
                  <label className="font-semibold block mb-2 text-[#082B5C]">
                    Image Path
                  </label>

                  <div className="relative">
                    <ImageIcon
                      className="absolute left-4 top-4 text-gray-400"
                      size={20}
                    />

                    <input
                      value={event.image}
                      onChange={(e) =>
                        handleChange(index, "image", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-xl pl-12 py-4 pr-4 bg-white text-[#082B5C] placeholder:text-gray-400 outline-none focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20"
                      placeholder="/images/event-image.jpg"
                    />
                  </div>
                </div>

                {/* Featured */}
                <div className="border-t border-gray-200 pt-5 mt-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={event.featured}
                      onChange={(e) =>
                        handleChange(index, "featured", e.target.checked)
                      }
                      className="w-5 h-5 rounded border-gray-300 text-[#D4A017] focus:ring-[#D4A017] focus:ring-2 cursor-pointer"
                    />

                    <span className="font-semibold text-[#082B5C]">
                      Show on Home Page
                    </span>
                  </label>

                  <p className="text-sm text-gray-500 ml-8 mt-1">
                    When checked, this event will appear in the News & Events section on the homepage.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={saveEvents}
          className="mt-10 bg-[#082B5C] hover:bg-[#061f45] transition text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold"
        >
          <Save size={20} />
          Save All Changes
        </button>
      </div>
    </AdminLayout>
  );
}