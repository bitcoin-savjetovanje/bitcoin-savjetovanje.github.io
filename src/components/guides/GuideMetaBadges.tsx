import { formatDate } from "@/lib/formatDate"
import type { Guide } from "@/content/guides"

type GuideMetaBadgeData = Pick<
  Guide,
  "difficulty" | "freshness" | "editorialReview"
>

export function GuideMetaBadges({ guide }: { guide: GuideMetaBadgeData }) {
  if (
    !guide.difficulty &&
    guide.freshness !== "često se mijenja" &&
    !guide.editorialReview
  ) {
    return null
  }

  return (
    <ul className="guide-meta-badges" aria-label="Oznake vodiča">
      {guide.difficulty ? <li>{guide.difficulty}</li> : null}
      {guide.freshness === "često se mijenja" ? (
        <li>Često se mijenja</li>
      ) : null}
      {guide.editorialReview?.status === "review-needed" ? (
        <li>Zadnja urednička provjera: potrebna</li>
      ) : null}
      {guide.editorialReview?.status === "reviewed" &&
      guide.editorialReview.reviewedAt ? (
        <li>
          Zadnja urednička provjera:{" "}
          {formatDate(guide.editorialReview.reviewedAt)}
        </li>
      ) : null}
    </ul>
  )
}
