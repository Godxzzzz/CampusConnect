
"use client";

import { useState, type FormEvent } from "react";
import { useCampus } from "./context/CampusContext";

const lostItems = [
  {
    id: 1,
    name: "Water Bottle",
    category: "Personal Belongings",
    location: "Near the college library",
    date: "2 December 2026",
    description:
      "A blue stainless steel water bottle was found near the library entrance.",
    instructions:
      "Contact the college helpdesk and describe the item to claim it.",
  },
  {
    id: 2,
    name: "College ID Card",
    category: "Documents",
    location: "Near the main entrance",
    date: "3 December 2026",
    description:
      "A student identity card was found near the main entrance.",
    instructions:
      "Visit the college office with your student details to collect it.",
  },
  {
    id: 3,
    name: "Notebook",
    category: "Study Materials",
    location: "Computer Science Department",
    date: "3 December 2026",
    description:
      "A notebook was found in a classroom after lectures.",
    instructions:
      "Contact the department office and identify the notebook.",
  },
];

const events = [
  {
    id: 1,
    name: "Campus Hackathon",
    date: "15 December 2026",
    time: "9:00 AM onwards",
    venue: "College Auditorium",
    description:
      "A technical competition where students work in teams to develop creative solutions.",
    registration:
      "Register through the college event coordinator.",
  },
  {
    id: 2,
    name: "Technical Workshop",
    date: "20 December 2026",
    time: "10:00 AM",
    venue: "Computer Science Department",
    description:
      "An interactive workshop introducing students to modern technologies and practical development skills.",
    registration:
      "Contact your department coordinator for registration.",
  },
  {
    id: 3,
    name: "Cultural Fest",
    date: "25 December 2026",
    time: "11:00 AM onwards",
    venue: "College Open Ground",
    description:
      "A student celebration featuring cultural performances, activities and competitions.",
    registration:
      "Check with the student cultural committee.",
  },
];

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export default function Home() {
  const [active, setActive] = useState("Dashboard");

  const [selectedNotice, setSelectedNotice] =
    useState<number | null>(null);

  const [selectedItem, setSelectedItem] =
    useState<number | null>(null);

  const [selectedEvent, setSelectedEvent] =
    useState<number | null>(null);

  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // Gemini chatbot states
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] =
    useState<ChatMessage[]>([]);
  const [chatLoading, setChatLoading] = useState(false);

  const { announcements, complaints, addComplaint } =
    useCampus();

  const notice = announcements.find(
    (item) => item.id === selectedNotice
  );

  const selectedLostItem = lostItems.find(
    (item) => item.id === selectedItem
  );

  const selectedEventData = events.find(
    (item) => item.id === selectedEvent
  );

  const menu = [
    "Dashboard",
    "Announcements",
    "Lost & Found",
    "Events",
    "Complaints",
    "AI Assistant",
  ];

  function changePage(page: string) {
    setActive(page);
    setSelectedNotice(null);
    setSelectedItem(null);
    setSelectedEvent(null);
    setMessage("");
  }

  // Complaint submission
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !name.trim() ||
      !title.trim() ||
      !description.trim()
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    addComplaint(
      name.trim(),
      title.trim(),
      description.trim()
    );

    setName("");
    setTitle("");
    setDescription("");
    setMessage("Complaint submitted successfully!");
  }

  // Gemini AI chatbot with campus information
  async function handleChat(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!chatInput.trim() || chatLoading) return;

    const userMessage = chatInput.trim();

    setChatMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          campusData: {
            events,
            announcements,
            lostItems,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong"
        );
      }

      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "No response received.",
        },
      ]);
    } catch (error) {
      console.error("Chat Error:", error);

      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "Sorry, Gemini is currently unavailable. Please try again.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  }

  function renderNotice(
    item: (typeof announcements)[number]
  ) {
    return (
      <div className="card" key={item.id}>
        <h3>📢 {item.title}</h3>
        <p>{item.description}</p>

        <button
          className="view-button"
          onClick={() => {
            setSelectedNotice(item.id);
            setActive("Announcements");
          }}
        >
          View Details →
        </button>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>CampusConnect</h1>
        <p>Your Smart Campus Helpdesk</p>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <h3>Menu</h3>

          {menu.map((item) => (
            <button
              key={item}
              className={active === item ? "active" : ""}
              onClick={() => changePage(item)}
            >
              {item === "AI Assistant"
                ? "🤖 AI Assistant"
                : item}
            </button>
          ))}
        </aside>

        <main className="main">
          {/* DASHBOARD */}

          {active === "Dashboard" && (
            <>
              <h2>Welcome to CampusConnect!</h2>
              <p>
                Your college information, all in one place.
              </p>

              <div className="cards">
                <div className="card">
                  <h3>📢 Announcements</h3>
                  <p>
                    {announcements.length} campus updates
                  </p>
                </div>

                <div className="card">
                  <h3>🎉 Events</h3>
                  <p>{events.length} upcoming events</p>
                </div>

                <div className="card">
                  <h3>🔍 Lost & Found</h3>
                  <p>{lostItems.length} listed items</p>
                </div>

                <div className="card">
                  <h3>📝 Complaints</h3>
                  <p>
                    {complaints.length} complaints submitted
                  </p>
                </div>
              </div>

              <h2>Recent Announcements</h2>
              {announcements.map(renderNotice)}

              <h2>Upcoming Events</h2>

              {events.slice(0, 2).map((event) => (
                <div className="card" key={event.id}>
                  <h3>🎉 {event.name}</h3>
                  <p>{event.date}</p>

                  <button
                    className="view-button"
                    onClick={() => {
                      setSelectedEvent(event.id);
                      setActive("Events");
                    }}
                  >
                    View Event →
                  </button>
                </div>
              ))}
            </>
          )}

          {/* ANNOUNCEMENTS */}

          {active === "Announcements" && (
            <>
              {notice ? (
                <>
                  <button
                    className="view-button"
                    onClick={() => setSelectedNotice(null)}
                  >
                    ← Back to Announcements
                  </button>

                  <h2>{notice.title}</h2>

                  <div className="card">
                    <h3>📢 Campus Notice</h3>
                    <p>{notice.description}</p>
                  </div>

                  <p>
                    Please check official college communication
                    channels for further updates.
                  </p>
                </>
              ) : (
                <>
                  <h2>Campus Announcements</h2>
                  <p>
                    Stay updated with the latest college information.
                  </p>

                  {announcements.map(renderNotice)}
                </>
              )}
            </>
          )}

          {/* LOST AND FOUND */}

          {active === "Lost & Found" && (
            <>
              {selectedLostItem ? (
                <>
                  <button
                    className="view-button"
                    onClick={() => setSelectedItem(null)}
                  >
                    ← Back to Lost & Found
                  </button>

                  <h2>{selectedLostItem.name}</h2>

                  <div className="card">
                    <h3>🔍 Item Information</h3>

                    <p>
                      <strong>Category:</strong>{" "}
                      {selectedLostItem.category}
                    </p>

                    <p>
                      <strong>Found at:</strong>{" "}
                      {selectedLostItem.location}
                    </p>

                    <p>
                      <strong>Date:</strong>{" "}
                      {selectedLostItem.date}
                    </p>

                    <p>
                      <strong>Description:</strong>{" "}
                      {selectedLostItem.description}
                    </p>
                  </div>

                  <div className="card">
                    <h3>📌 Collection Instructions</h3>
                    <p>{selectedLostItem.instructions}</p>
                  </div>
                </>
              ) : (
                <>
                  <h2>🔍 Lost & Found</h2>
                  <p>Find belongings reported on campus.</p>

                  {lostItems.map((item) => (
                    <div className="card" key={item.id}>
                      <h3>🎒 {item.name}</h3>
                      <p>{item.description}</p>

                      <p>
                        <strong>Location:</strong>{" "}
                        {item.location}
                      </p>

                      <button
                        className="view-button"
                        onClick={() =>
                          setSelectedItem(item.id)
                        }
                      >
                        View Details →
                      </button>
                    </div>
                  ))}
                </>
              )}
            </>
          )}

          {/* EVENTS */}

          {active === "Events" && (
            <>
              {selectedEventData ? (
                <>
                  <button
                    className="view-button"
                    onClick={() => setSelectedEvent(null)}
                  >
                    ← Back to Events
                  </button>

                  <h2>{selectedEventData.name}</h2>

                  <div className="card">
                    <h3>🎉 Event Information</h3>

                    <p>
                      <strong>Date:</strong>{" "}
                      {selectedEventData.date}
                    </p>

                    <p>
                      <strong>Time:</strong>{" "}
                      {selectedEventData.time}
                    </p>

                    <p>
                      <strong>Venue:</strong>{" "}
                      {selectedEventData.venue}
                    </p>

                    <p>
                      <strong>Description:</strong>{" "}
                      {selectedEventData.description}
                    </p>
                  </div>

                  <div className="card">
                    <h3>📝 Registration Information</h3>
                    <p>{selectedEventData.registration}</p>
                  </div>
                </>
              ) : (
                <>
                  <h2>🎉 Upcoming Events</h2>
                  <p>
                    Explore activities and events happening on campus.
                  </p>

                  {events.map((event) => (
                    <div className="card" key={event.id}>
                      <h3>🎊 {event.name}</h3>

                      <p>
                        <strong>Date:</strong> {event.date}
                      </p>

                      <p>
                        <strong>Time:</strong> {event.time}
                      </p>

                      <p>
                        <strong>Venue:</strong> {event.venue}
                      </p>

                      <button
                        className="view-button"
                        onClick={() =>
                          setSelectedEvent(event.id)
                        }
                      >
                        View Event Details →
                      </button>
                    </div>
                  ))}
                </>
              )}
            </>
          )}

          {/* COMPLAINTS */}

          {active === "Complaints" && (
            <>
              <h2>📝 Submit a Complaint</h2>
              <p>Tell us about an issue on campus.</p>

              <form
                className="complaint-form"
                onSubmit={handleSubmit}
              >
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

                <input
                  type="text"
                  placeholder="Enter complaint title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />

                <textarea
                  placeholder="Describe your issue"
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  required
                />

                <button type="submit">
                  Submit Complaint
                </button>

                {message && <p role="status">{message}</p>}
              </form>

              <h2>Submitted Complaints</h2>

              {complaints.length === 0 ? (
                <p>No complaints submitted yet.</p>
              ) : (
                complaints.map((item) => (
                  <div className="card" key={item.id}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <small>
                      Submitted by: {item.name}
                    </small>
                  </div>
                ))
              )}
            </>
          )}

          {/* GEMINI AI ASSISTANT */}

          {active === "AI Assistant" && (
            <>
              <h2>🤖 CampusConnect AI Assistant</h2>

              <p>
                Ask questions and get assistance powered by
                Google Gemini AI.
              </p>

              <div
                className="card"
                style={{
                  maxWidth: "750px",
                  marginTop: "20px",
                }}
              >
                <h3>💬 Chat with Gemini</h3>

                <div
                  style={{
                    minHeight: "300px",
                    maxHeight: "450px",
                    overflowY: "auto",
                    padding: "15px",
                    background: "#f5f7fb",
                    borderRadius: "10px",
                    marginBottom: "15px",
                  }}
                >
                  {chatMessages.length === 0 && (
                    <p
                      style={{
                        textAlign: "center",
                        color: "#666",
                        marginTop: "100px",
                      }}
                    >
                      👋 Hello! I'm your CampusConnect AI
                      Assistant. Ask me anything!
                    </p>
                  )}

                  {chatMessages.map((chat, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent:
                          chat.role === "user"
                            ? "flex-end"
                            : "flex-start",
                        marginBottom: "15px",
                      }}
                    >
                      <div
                        style={{
                          background:
                            chat.role === "user"
                              ? "#2563eb"
                              : "#ffffff",
                          color:
                            chat.role === "user"
                              ? "#ffffff"
                              : "#222222",
                          padding: "12px 16px",
                          borderRadius: "12px",
                          maxWidth: "85%",
                          whiteSpace: "pre-wrap",
                          overflowWrap: "anywhere",
                          boxShadow:
                            "0 1px 4px rgba(0,0,0,0.08)",
                        }}
                      >
                        <strong>
                          {chat.role === "user"
                            ? "You"
                            : "🤖 Gemini"}
                        </strong>

                        <p style={{ margin: "6px 0 0" }}>
                          {chat.text}
                        </p>
                      </div>
                    </div>
                  ))}

                  {chatLoading && (
                    <p style={{ color: "#555" }}>
                      🤖 Gemini is thinking...
                    </p>
                  )}
                </div>

                <form
                  onSubmit={handleChat}
                  style={{
                    display: "flex",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <input
                    type="text"
                    placeholder="Ask something..."
                    value={chatInput}
                    onChange={(e) =>
                      setChatInput(e.target.value)
                    }
                    disabled={chatLoading}
                    style={{
                      flex: "1",
                      minWidth: "180px",
                      padding: "12px",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                    }}
                  />

                  <button
                    type="submit"
                    disabled={
                      chatLoading || !chatInput.trim()
                    }
                    style={{
                      padding: "12px 22px",
                      border: "none",
                      borderRadius: "8px",
                      background:
                        chatLoading || !chatInput.trim()
                          ? "#999"
                          : "#2563eb",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    {chatLoading ? "Thinking..." : "Send"}
                  </button>
                </form>

                <button
                  type="button"
                  className="view-button"
                  style={{ marginTop: "12px" }}
                  onClick={() => setChatMessages([])}
                >
                  Clear Chat
                </button>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
