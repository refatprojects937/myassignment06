"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Workout } from "@/lib/types";

import {
  getPlan,
  getSaved,
  savePlan,
  saveSaved,
} from "@/lib/storage";

type ContextType = {
  plan: Workout[];
  saved: Workout[];
  toast: string;
  addToPlan: (workout: Workout) => void;
  addToSaved: (workout: Workout) => void;
  removeFromPlan: (id: number) => void;
  removeFromSaved: (id: number) => void;
  doneWorkout: (id: number) => void;
};

const FitLogContext = createContext<ContextType | null>(null);

export function FitLogProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [plan, setPlan] = useState<Workout[]>([]);
  const [saved, setSaved] = useState<Workout[]>([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setPlan (getPlan());
    setSaved(getSaved());
  }, []);

  function showToast(message: string) {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2000);
  }

  function addToPlan(workout: Workout) {
    if (plan.length >= 5) {
      showToast("Today's plan is full");
      return;
    }

    if (plan.some((x) => x.id === workout.id)) {
      showToast("Already in today's plan");
      return;
    }

    const updated = [...plan, workout];
    setPlan(updated);
    savePlan(updated);
    showToast("Added to today's plan");
  }

  function addToSaved(workout: Workout) {
    if (saved.some((x) => x.id === workout.id)) {
      showToast("Already saved");
      return;
    }

    const updated = [...saved, workout];
    setSaved(updated);
    saveSaved(updated);
    showToast("Saved for later");
  }

  function removeFromPlan(id: number) {
    const updated = plan.filter((x) => x.id !== id);

    setPlan(updated);
    savePlan(updated);
    showToast("Workout removed");
  }

  function removeFromSaved(id: number) {
    const updated = saved.filter((x) => x.id !== id);

    setSaved(updated);
    saveSaved(updated);
    showToast("Removed from saved");
  }

  function doneWorkout(id: number) {
    const updated = plan.filter((x) => x.id !== id);

    setPlan(updated);
    savePlan(updated);
    showToast("Workout completed");
  }

  return (
    <FitLogContext.Provider
      value={{
        plan,
        saved,
        toast,
        addToPlan,
        addToSaved,
        removeFromPlan,
        removeFromSaved,
        doneWorkout,
      }}
    >
      {children}

      {toast && (
        <div className="toast">
          {toast}
        </div>
      )}
    </FitLogContext.Provider>
  );
}

export function useFitLog() {
  const context = useContext(FitLogContext);

  if (!context) {
    throw new Error("useFitLog must be inside FitLogProvider");
  }

  return context;
}