import { Workout } from "./types";

const PLAN = "fitlog-plan";
const SAVED = "fitlog-saved";

export function getPlan(): Workout[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(PLAN) || "[]");
}

export function getSaved(): Workout[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(SAVED) || "[]");
}

export function savePlan(items: Workout[]) {
  localStorage.setItem(PLAN, JSON.stringify(items));
}

export function saveSaved(items: Workout[]) {
  localStorage.setItem(SAVED, JSON.stringify(items));
}