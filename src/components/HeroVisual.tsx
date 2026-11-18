"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Check, ClipboardList, Clock3, Globe2, LayoutDashboard, MapPin, Plus, Stethoscope, Users } from "lucide-react";

const appointments = [
  { initials: "AS", name: "Ananya Sharma", visit: "Follow-up", time: "09:30", status: "Checked in" },
  { initials: "RK", name: "Rahul Kapoor", visit: "Consultation", time: "10:00", status: "Scheduled" },
  { initials: "PM", name: "Priya Mehta", visit: "First visit", time: "10:30", status: "Scheduled" },
];

export default function HeroVisual() {
  const [view, setView] = useState<"clinic" | "portfolio">("clinic");
  return (
    <div className="product-scene">
      <div className="scene-orbit orbit-one" aria-hidden="true" /><div className="scene-orbit orbit-two" aria-hidden="true" />
      <div className="scene-label"><span className="scene-label-line" /> A little more clarity. Every day.</div>
      <div className="preview-switch" role="group" aria-label="Choose a product preview">
        <button type="button" aria-pressed={view === "clinic"} onClick={() => setView("clinic")}><LayoutDashboard size={15} aria-hidden="true" /> Clinic software</button>
        <button type="button" aria-pressed={view === "portfolio"} onClick={() => setView("portfolio")}><Globe2 size={15} aria-hidden="true" /> Doctor portfolio</button>
      </div>
      <div className="preview-window">
        <div className="window-top"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>{view === "clinic" ? "MedsTech / Your practice" : "Your personal practice website"}</span><span className="preview-tag">PREVIEW</span></div>
        {view === "clinic" ? <div className="clinic-preview">
          <aside className="preview-sidebar" aria-hidden="true"><span className="mini-brand"><Plus size={20} /></span><LayoutDashboard className="selected" /><CalendarDays /><Users /><ClipboardList /></aside>
          <div className="preview-content">
            <div className="preview-heading"><div><span className="preview-eyebrow">YOUR PRACTICE, AT A GLANCE</span><h3>A calmer clinic day.</h3></div><span className="staff-avatar">DR</span></div>
            <div className="preview-stats"><div><span>Appointments</span><strong>12<small>Today</small></strong></div><div><span>Checked in</span><strong>04<small>Patients</small></strong></div><div><span>Completed</span><strong>08<Check size={16} /></strong></div></div>
            <div className="schedule-heading"><h4>Today’s appointments</h4><CalendarDays size={17} aria-hidden="true" /></div>
            <div className="appointment-list">{appointments.map(patient => <div className="appointment-row" key={patient.initials}><span className="patient-avatar">{patient.initials}</span><div className="patient-name"><strong>{patient.name}</strong><span>{patient.visit}</span></div><span className="appointment-time">{patient.time}</span><span className={`appointment-status ${patient.status === "Checked in" ? "checked-in" : ""}`}>{patient.status}</span></div>)}</div>
            <Link href="/demo" className="preview-demo-link">Explore the interactive clinic demo</Link>
          </div>
        </div> : <div className="doctor-preview">
          <div className="doctor-preview-nav"><span><Stethoscope size={18} aria-hidden="true" /> Your practice</span><span>About · Expertise · Contact</span></div>
          <div className="doctor-profile-body"><span className="doctor-monogram" aria-hidden="true">Dr.</span><span className="preview-eyebrow">PERSONAL CARE. PROFESSIONAL PRESENCE.</span><h3>Your expertise.<br />Beautifully presented.</h3><p>A dedicated home for your qualifications, approach to care, and clinic information.</p><Link href="/services/doctor-website-development" className="premium-button button-dark">Explore doctor portfolios</Link></div>
          <div className="doctor-preview-details"><span><MapPin size={15} aria-hidden="true" /> Your clinic location</span><span><Clock3 size={15} aria-hidden="true" /> Consultation hours</span></div>
        </div>}
      </div>
      <div className="scene-note"><span className="scene-note-icon"><Stethoscope size={22} aria-hidden="true" /></span><div><strong>Built around your practice</strong><span>From the first impression to the next visit.</span></div></div>
      <p className="sample-disclaimer">Illustrative product preview · Sample data only</p>
    </div>
  );
}
