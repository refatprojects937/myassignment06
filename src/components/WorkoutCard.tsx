"use client";

import Link from "next/link";
import { Workout } from "@/lib/types";

export default function WorkoutCard({
  workout,
}: {
  workout: Workout;
}) {
  return (
    <Link href={`/workout/${workout.id}`} className="workout-card">
      <img src={workout.image} alt={workout.name} />

      <div className="card-body">
        <div className="tags">
          {workout.muscleGroups.slice(0, 2).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <h3>{workout.name}</h3>

        <p className="equipment">
          {workout.equipment}
        </p>

        <div className="stats">
          <span>◷ {workout.duration} min</span>
          <span>🔥 {workout.caloriesBurned} kcal</span>
          <span>★ {workout.rating}</span>
        </div>
      </div>
    </Link>
  );
}