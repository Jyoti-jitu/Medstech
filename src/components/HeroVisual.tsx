"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, ClipboardList, Clock3, Globe2, LayoutDashboard, MapPin, Plus, Stethoscope, Users } from "lucide-react";

const appointments = [
  { initials: "AS", name: "Ananya Sharma", time: "09:30", status: "Checked in" },
  { initials: "RK", name: "Rahul Kapoor", time: "10:00", status: "Scheduled" },
];

export default function HeroVisual() {
  const [view, setView] = useState<"clinic" | "portfolio">("clinic");

  return (
    <div className="product-scene">
      <div className="preview-switch" role="group" aria-label="Product preview">
        <button type="button" aria-pressed={view === "clinic"} onClick={() => setView("clinic")}>
          <LayoutDashboard size={16} aria-hidden="true" />
          Clinic software
        </button>
        <button type="button" aria-pressed={view === "portfolio"} onClick={() => setView("portfolio")}>
          <Globe2 size={16} aria-hidden="true" />
          Doctor website
        </button>
      </div>
      <div className="preview-window">
        {view === "clinic" ? (
          <div className="clinic-preview">
            <aside className="preview-sidebar" aria-hidden="true">
              <span className="mini-brand"><Plus size={20} /></span>
              <LayoutDashboard className="selected" />
              <CalendarDays />
              <Users />
              <ClipboardList />
            </aside>
            <div className="preview-content">
              <div className="preview-heading">
                <h2>Clinic dashboard</h2>
                <span className="staff-avatar" aria-hidden="true">DR</span>
              </div>
              <div className="preview-stats">
                <div><span>Appointments</span><strong>12</strong></div>
                <div><span>Checked in</span><strong>4</strong></div>
                <div><span>Completed</span><strong>8</strong></div>
              </div>
              <div className="schedule-heading">
                <h3>Today’s appointments</h3>
                <CalendarDays size={16} aria-hidden="true" />
              </div>
              <ul>
                {appointments.map((patient) => (
                  <li className="appointment-row" key={patient.initials}>
                    <span className="patient-avatar" aria-hidden="true">{patient.initials}</span>
                    <span className="patient-name"><strong>{patient.name}</strong></span>
                    <time className="appointment-time">{patient.time}</time>
                    <span className={`appointment-status ${patient.status === "Checked in" ? "checked-in" : ""}`}>{patient.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="doctor-preview">
            <div className="doctor-preview-nav"><Stethoscope size={18} aria-hidden="true" /> Example clinic</div>
            <div className="doctor-profile-body">
              <span className="doctor-monogram" aria-hidden="true">DR</span>
              <h2>Dr. Anika Rao</h2>
              <p>Family medicine</p>
              <Link href="/services/doctor-website-development" className="premium-button button-teal">Explore doctor websites</Link>
            </div>
            <div className="doctor-preview-details">
              <span><MapPin size={15} aria-hidden="true" /> Clinic location</span>
              <span><Clock3 size={15} aria-hidden="true" /> Consultation hours</span>
            </div>
          </div>
        )}
      </div>
      <p className="sample-disclaimer">Preview with sample data</p>
    </div>
  );
}
