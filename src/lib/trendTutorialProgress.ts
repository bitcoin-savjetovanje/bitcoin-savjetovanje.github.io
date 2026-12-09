export type TutorialProgressState = {
  activeStation: number
  completed: number[]
  bestFitR2: number | null
  bestFitIntercept: number | null
  bestFitSlope: number | null
}

const STORAGE_KEY = "bs_trend_tutorial_v1"

export const DEFAULT_TUTORIAL_PROGRESS: TutorialProgressState = {
  activeStation: 0,
  completed: [],
  bestFitR2: null,
  bestFitIntercept: null,
  bestFitSlope: null,
}

export function loadTutorialProgress(): TutorialProgressState {
  if (typeof window === "undefined") {
    return DEFAULT_TUTORIAL_PROGRESS
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_TUTORIAL_PROGRESS
    const parsed = JSON.parse(raw) as Partial<TutorialProgressState>
    const completed = Array.isArray(parsed.completed)
      ? parsed.completed.filter(
          (n): n is number =>
            typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= 10
        )
      : []

    return {
      activeStation:
        typeof parsed.activeStation === "number" &&
        Number.isInteger(parsed.activeStation) &&
        parsed.activeStation >= 0 &&
        parsed.activeStation <= 10
          ? parsed.activeStation
          : 0,
      completed: [...new Set(completed)],
      bestFitR2:
        typeof parsed.bestFitR2 === "number" &&
        Number.isFinite(parsed.bestFitR2)
          ? parsed.bestFitR2
          : null,
      bestFitIntercept:
        typeof parsed.bestFitIntercept === "number" &&
        Number.isFinite(parsed.bestFitIntercept)
          ? parsed.bestFitIntercept
          : null,
      bestFitSlope:
        typeof parsed.bestFitSlope === "number" &&
        Number.isFinite(parsed.bestFitSlope)
          ? parsed.bestFitSlope
          : null,
    }
  } catch {
    return DEFAULT_TUTORIAL_PROGRESS
  }
}

export function saveTutorialProgress(state: TutorialProgressState): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function resetTutorialProgress(): TutorialProgressState {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage failures
    }
  }
  return DEFAULT_TUTORIAL_PROGRESS
}
