
"use client";

import { useState, type FormEvent } from "react";

export default function Home() {
  const [active, setActive] = useState("Dashboard");

  const menu = [
    "Dashboard",
    "Announcements",
    "Lost & Found",
    "Events",
    "Complaints"
  ];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("Complaint submitted successfully!");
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
              onClick={() => setActive(item)}
            >
              {item}
            </button>
          ))}
        </aside>

        <main className="main">

          {active === "Dashboard" && (
            <>
              <h2>Welcome to CampusConnect!</h2>
              <p>Your college information, all in one place.</p>

              <div className="cards">
                <div className="card">
                  <h3>📢 Announcements</h3>
                  <p>5 new updates</p>
                </div>

                <div className="card">
                  <h3>🎉 Events</h3>
                  <p>3 upcoming events</p>
                </div>

                <div className="card">
                  <h3>🔍 Lost & Found</h3>
                  <p>4 listed items</p>
                </div>

                <div className="card">
                  <h3>📝 Complaints</h3>
                  <p>Submit campus issues</p>
                </div>
              </div>
            </>
          )}

          {active === "Announcements" && (
            <>
              <h2>Campus Announcements</h2>
              <div className="card">
                <h3>Internal Assessment</h3>
                <p>Internal exams begin next week.</p>
              </div>
              <div className="card">
                <h3>Library Update</h3>
                <p>Library timings are extended until 6 PM.</p>
              </div>
              <div className="card">
                <h3>Holiday Notice</h3>
                <p>Check the college calendar for updates.</p>
              </div>
            </>
          )}

          {active === "Lost & Found" && (
            <>
              <h2>Lost & Found</h2>
              <div className="card">
                <h3>Water Bottle</h3>
                <p>Found near the library.</p>
              </div>
              <div className="card">
                <h3>College ID Card</h3>
                <p>Found near the main entrance.</p>
              </div>
            </>
          )}

          {active === "Events" && (
            <>
              <h2>Upcoming Events</h2>
              <div className="card">
                <h3>Hackathon</h3>
                <p>Date: 15 December</p>
              </div>
              <div className="card">
                <h3>Technical Workshop</h3>
                <p>Date: 20 December</p>
              </div>
            </>
          )}

          {active === "Complaints" && (
            <>
              <h2>Submit a Complaint</h2>

              <form
                className="complaint-form"
                onSubmit={handleSubmit}
              >
                <input placeholder="Enter your name" required />
                <input placeholder="Enter complaint title" required />
                <textarea placeholder="Describe your issue" required />
                <button type="submit">Submit Complaint</button>
              </form>
            </>
          )}

        </main>
      </div>
    </div>
  );
}
