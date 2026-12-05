
"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type Announcement = {
  id: number;
  title: string;
  description: string;
};

type Complaint = {
  id: number;
  name: string;
  title: string;
  description: string;
};

type CampusContextType = {
  announcements: Announcement[];
  complaints: Complaint[];
  addComplaint: (
    name: string,
    title: string,
    description: string
  ) => void;
};

const CampusContext = createContext<CampusContextType | undefined>(
  undefined
);

export function CampusProvider({ children }: { children: ReactNode }) {
  const [announcements] = useState<Announcement[]>([
    {
      id: 1,
      title: "Internal Assessment",
      description: "Internal exams begin next week.",
    },
    {
      id: 2,
      title: "Library Update",
      description: "Library timings are extended until 6 PM.",
    },
    {
      id: 3,
      title: "Holiday Notice",
      description: "Check the college calendar for updates.",
    },
  ]);

  const [complaints, setComplaints] = useState<Complaint[]>([]);

  function addComplaint(
    name: string,
    title: string,
    description: string
  ) {
    const newComplaint = {
      id: Date.now(),
      name,
      title,
      description,
    };

    setComplaints((previous) => [...previous, newComplaint]);
  }

  return (
    <CampusContext.Provider
      value={{ announcements, complaints, addComplaint }}
    >
      {children}
    </CampusContext.Provider>
  );
}

export function useCampus() {
  const context = useContext(CampusContext);

  if (!context) {
    throw new Error("useCampus must be used inside CampusProvider");
  }

  return context;
}
