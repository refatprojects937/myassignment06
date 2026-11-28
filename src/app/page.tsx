"use client";

import { useEffect, useState } from "react";
import WorkoutCard from "@/components/WorkoutCard";
import Loading from "@/components/Loading";
import { Workout } from "@/lib/types";

export default function Home() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [sort, setSort] = useState("duration");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        setWorkouts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const sorted = [...workouts].sort((a, b) => {
    if (sort === "calories") {
      return b.caloriesBurned - a.caloriesBurned;
    }

    if (sort === "rating") {
      return b.rating - a.rating;
    }

    return a.duration - b.duration;
  });

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">WORKOUT LIBRARY</p>

          <h1>
            TRAIN WITH INTENT.
            <br />
            LOG EVERY SET.
          </h1>

          <p>
            FitLog is a dark, no-nonsense gym companion:
            pick a lift, lock it into todays plan, and watch
            the weeks work add up.
          </p>

          <a href="#library" className="btn">
            ↓ BROWSE WORKOUTS
          </a>
        </div>

        <img src="/banner.png" alt="Workout" />
      </section>

      <section id="library" className="library">
        <div className="section-head">
          <div>
            <p className="eyebrow">WORKOUTS</p>
            <h2>THE LIBRARY</h2>
            <p>Twelve lifts covering every major muscle group.</p>
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="duration">Sort By: Duration</option>
            <option value="calories">Sort By: Calories</option>
            <option value="rating">Sort By: Rating</option>
          </select>
        </div>

        {loading ? (
          <Loading />
        ) : (
          <div className="workout-grid">
            {sorted.map((workout) => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}