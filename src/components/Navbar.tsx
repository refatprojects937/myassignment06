"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useFitLog } from "./FitLogProvider";

export default function Navbar() {
  const pathname = usePathname();
  const { plan, saved } = useFitLog();
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link href="/" className="logo" onClick={() => setOpen(false)}>
        <img src="/logo.png" alt="FitLog" />
        <span>FITLOG</span>
      </Link>

      <div className={`nav-links ${open ? "show" : ""}`}>
        <Link
          href="/"
          className={pathname === "/" ? "active" : ""}
          onClick={() => setOpen(false)}
        >
          WORKOUT
        </Link>

        <Link
          href="/my-plan"
          className={pathname === "/my-plan" ? "active" : ""}
          onClick={() => setOpen(false)}
        >
          MY PLAN
        </Link>
      </div>

      <Link
        href="/my-plan"
        className="badges"
        onClick={() => setOpen(false)}
      >
        <span className="plan-badge">
          PLAN <b>{plan.length}</b>
        </span>

        <span className="saved-badge">
          SAVED <b>{saved.length}</b>
        </span>
      </Link>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        ☰
      </button>
    </nav>
  );
}