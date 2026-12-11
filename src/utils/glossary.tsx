import type { ReactNode } from "react"

import { InlineGlossaryTerm } from "@/components/guides/GlossaryTerm"
import { glossaryTerms, type GlossaryTerm } from "@/content/glossary"

type GlossaryMatch = {
  end: number
  index: number
  text: string
  term: GlossaryTerm
}

const MAX_GLOSSARY_TERMS_PER_TEXT = 3
const WORD_BOUNDARY = String.raw`\p{L}\p{N}_-`
const INLINE_LINK_PATTERN = /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g

type RenderGlossaryOptions = {
  maxTerms?: number
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function findFirstTermMatch(text: string, term: GlossaryTerm) {
  const variants = [...term.terms].sort((a, b) => b.length - a.length)

  return variants.reduce<GlossaryMatch | null>((bestMatch, variant) => {
    const pattern = new RegExp(
      `(^|[^${WORD_BOUNDARY}])(${escapeRegExp(variant)})(?![${WORD_BOUNDARY}])`,
      term.caseSensitive ? "u" : "iu"
    )
    const match = pattern.exec(text)

    if (!match || match.index === undefined || !match[2]) {
      return bestMatch
    }

    const prefixLength = match[1]?.length ?? 0
    const index = match.index + prefixLength
    const nextMatch = {
      index,
      end: index + match[2].length,
      text: match[2],
      term,
    }

    if (!bestMatch) {
      return nextMatch
    }

    if (nextMatch.index < bestMatch.index) {
      return nextMatch
    }

    if (
      nextMatch.index === bestMatch.index &&
      nextMatch.text.length > bestMatch.text.length
    ) {
      return nextMatch
    }

    return bestMatch
  }, null)
}

function matchesOverlap(first: GlossaryMatch, second: GlossaryMatch) {
  return first.index < second.end && second.index < first.end
}

function glossaryMatchesForText(text: string, maxTerms: number) {
  const matches = glossaryTerms
    .map((term) => findFirstTermMatch(text, term))
    .filter((match): match is GlossaryMatch => Boolean(match))
    .sort((a, b) => {
      if (a.index !== b.index) {
        return a.index - b.index
      }

      return b.text.length - a.text.length
    })

  const nonOverlappingMatches: GlossaryMatch[] = []

  for (const match of matches) {
    if (
      nonOverlappingMatches.some((selected) => matchesOverlap(selected, match))
    ) {
      continue
    }

    nonOverlappingMatches.push(match)
  }

  return nonOverlappingMatches
    .sort((a, b) => {
      const priorityDifference = (b.term.priority ?? 0) - (a.term.priority ?? 0)

      if (priorityDifference !== 0) {
        return priorityDifference
      }

      return a.index - b.index
    })
    .slice(0, maxTerms)
    .sort((a, b) => a.index - b.index)
}

function renderPlainSegmentWithGlossary(
  text: string,
  keyPrefix: string,
  remainingTerms: { count: number }
): ReactNode[] {
  if (!text || remainingTerms.count <= 0) {
    return text ? [text] : []
  }

  const matches = glossaryMatchesForText(text, remainingTerms.count)

  if (matches.length === 0) {
    return [text]
  }

  remainingTerms.count -= matches.length

  const nodes: ReactNode[] = []
  let cursor = 0

  matches.forEach((match) => {
    if (match.index > cursor) {
      nodes.push(text.slice(cursor, match.index))
    }

    nodes.push(
      <InlineGlossaryTerm
        key={`${keyPrefix}-${match.term.id}-${match.index}`}
        term={match.term}
      >
        {match.text}
      </InlineGlossaryTerm>
    )

    cursor = match.end
  })

  if (cursor < text.length) {
    nodes.push(text.slice(cursor))
  }

  return nodes
}

export function renderWithGlossary(
  text: string,
  options: RenderGlossaryOptions = {}
): ReactNode[] {
  const remainingTerms = {
    count: options.maxTerms ?? MAX_GLOSSARY_TERMS_PER_TEXT,
  }
  const linkRegex = new RegExp(INLINE_LINK_PATTERN)
  const linkMatches = [...text.matchAll(linkRegex)]

  if (linkMatches.length === 0) {
    return renderPlainSegmentWithGlossary(text, "plain", remainingTerms)
  }

  const nodes: ReactNode[] = []
  let cursor = 0

  linkMatches.forEach((match, idx) => {
    const matchIndex = match.index ?? 0
    const [fullMatch, label, href] = match

    if (matchIndex > cursor) {
      nodes.push(
        ...renderPlainSegmentWithGlossary(
          text.slice(cursor, matchIndex),
          `seg-${idx}`,
          remainingTerms
        )
      )
    }

    nodes.push(
      <a
        key={`link-${matchIndex}-${idx}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-foreground underline decoration-primary/45 underline-offset-4 transition-colors hover:text-primary"
      >
        {label}
      </a>
    )

    cursor = matchIndex + fullMatch.length
  })

  if (cursor < text.length) {
    nodes.push(
      ...renderPlainSegmentWithGlossary(
        text.slice(cursor),
        `seg-end`,
        remainingTerms
      )
    )
  }

  return nodes
}
