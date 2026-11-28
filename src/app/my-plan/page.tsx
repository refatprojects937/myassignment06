"use client";

import { useState } from "react";
import Link from "next/link";
import { useFitLog } from "@/components/FitLogProvider";

export default function MyPlan() {
  const {
    plan,
    saved,
    removeFromPlan,
    removeFromSaved,
    doneWorkout,
  } = useFitLog();

  const [tab, setTab] = useState<"plan" | "saved">("plan");

  const list = tab === "plan" ? plan : saved;

  const minutes = plan.reduce(
    (sum, x) => sum + x.duration,
    0
  );

  const calories = plan.reduce(
    (sum, x) => sum + x.caloriesBurned,
    0
  );

  return (
    <section className="plan-page">
      <div className="plan-head">
        <div>
          <p className="eyebrow">YOUR WORKOUTS</p>

          <h1>MY PLAN</h1>

          <p>
            Cap of five lifts for today. Finish them,
            then load more.
          </p>
        </div>
      </div>

      <div className="metrics">
        <div>
          <small>EXERCISES</small>
          <strong>{plan.length}</strong>
        </div>

        <div>
          <small>MINUTES</small>
          <strong>{minutes}</strong>
        </div>

        <div>
          <small>CALORIES</small>
          <strong>{calories}</strong>
        </div>
      </div>

      <div className="tabs">
        <button
          className={tab === "plan" ? "tab-active" : ""}
          onClick={() => setTab("plan")}
        >
          TODAYS PLAN ({plan.length})
        </button>

        <button
          className={tab === "saved" ? "tab-active" : ""}
          onClick={() => setTab("saved")}
        >
          SAVED ({saved.length})
        </button>
      </div>

      {list.length === 0 ? (
        <div className="empty">
          <h2>NOTHING HERE YET</h2>

          <p>
            Browse the library and add a lift to get
            today moving.
          </p>

          <Link href="/" className="btn">
            GO TO WORKOUTS
          </Link>
        </div>
      ) : (
        <div className="plan-list">
          {list.map((workout) => (
            <div className="plan-card" key={workout.id}>
              <img
                src={workout.image}
                alt={workout.name}
              />

              <div className="plan-content">
                <h3>{workout.name}</h3>

                <p>{workout.equipment}</p>

                <div className="stats">
                  <span>◷ {workout.duration} min</span>
                  <span>
                    🔥 {workout.caloriesBurned} kcal
                  </span>
                  <span>★ {workout.rating}</span>
                </div>
              </div>

              <div className="plan-actions">
                <Link
                  href={`/workout/${workout.id}`}
                  className="small-btn"
                >
                  VIEW DETAILS
                </Link>

                {tab === "plan" && (
                  <button
                    className="small-btn"
                    onClick={() => doneWorkout(workout.id)}
                  >
                    ✓ DONE
                  </button>
                )}

                <button
                  className="remove"
                  onClick={() =>
                    tab === "plan"
                      ? removeFromPlan(workout.id)
                      : removeFromSaved(workout.id)
                  }
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}