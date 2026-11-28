import { Workout } from "./types";

export async function getWorkouts(): Promise<Workout[]> {
  const res = await fetch("/data.json");

  if (!res.ok) {
    throw new Error("Failed to load workouts");
  }

  return res.json();
}