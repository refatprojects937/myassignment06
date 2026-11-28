"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Workout } from "@/lib/types";
import { useFitLog } from "@/components/FitLogProvider";
import Loading from "@/components/Loading";

export default function WorkoutDetails() {
  const params = useParams();
  const router = useRouter();

  const { addToPlan, addToSaved } = useFitLog();

  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data: Workout[]) => {
        const item = data.find(
          (x) => x.id === Number(params.id)
        );

        setWorkout(item || null);
        setLoading(false);
      });
  }, [params.id]);

  if (loading) return <Loading />;

  if (!workout) {
    return (
      <div className="empty-page">
        <h1>WORKOUT NOT FOUND</h1>
        <button
          className="btn"
          onClick={() => router.push("/")}
        >
          BACK TO WORKOUTS
        </button>
      </div>
    );
  }

  return (
    <section className="details">
      <div className="details-image">
        <img src={workout.image} alt={workout.name} />
      </div>

      <div className="details-info">
        <p className="eyebrow">WORKOUT DETAILS</p>

        <h1>{workout.name}</h1>

        <p className="description">
          {workout.description}
        </p>

        <div className="tags">
          {workout.muscleGroups.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="specs">
          <div>
            <small>EQUIPMENT</small>
            <b>{workout.equipment}</b>
          </div>

          <div>
            <small>DIFFICULTY</small>
            <b>{workout.difficulty}</b>
          </div>

          <div>
            <small>SETS</small>
            <b>{workout.sets}</b>
          </div>

          <div>
            <small>REPS</small>
            <b>{workout.reps}</b>
          </div>

          <div>
            <small>DURATION</small>
            <b>{workout.duration} min</b>
          </div>

          <div>
            <small>CALORIES</small>
            <b>{workout.caloriesBurned} kcal</b>
          </div>

          <div>
            <small>RATING</small>
            <b>★ {workout.rating}</b>
          </div>
        </div>

        <h2>INSTRUCTIONS</h2>

        <ol className="instructions">
          {workout.instructions.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        <div className="actions">
          <button
            className="btn"
            onClick={() => addToPlan(workout)}
          >
            + ADD TO TODAYS PLAN
          </button>

          <button
            className="outline-btn"
            onClick={() => addToSaved(workout)}
          >
            ♡ SAVE FOR LATER
          </button>
        </div>
      </div>
    </section>
  );
}