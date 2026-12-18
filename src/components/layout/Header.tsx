import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react"

import { SiteSearch } from "@/components/layout/SiteSearch"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  directNavLinks,
  navGroups,
  type NavGroup,
} from "@/content/navigation"
import { CONVERSATION_PATH } from "@/content/site"

function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1)
  }

  return pathname
}

function pathFromHref(href: string) {
  return normalizePath(href.split("#")[0] || "/")
}

function hashFromHref(href: string) {
  const hash = href.split("#")[1]

  return hash ? `#${hash}` : ""
}

type ActiveNavState = {
  activeGroupId: NavGroup["id"] | null
  activeHref: string
}

function resolveActiveNavState(pathname: string, hash: string): ActiveNavState {
  const normalizedPath = normalizePath(pathname)

  const directMatch = directNavLinks.find(
    (link) => pathFromHref(link.href) === normalizedPath
  )

  if (directMatch) {
    return { activeGroupId: null, activeHref: directMatch.href }
  }

  if (hash) {
    for (const group of navGroups) {
      const hashMatch = group.items.find(
        (item) =>
          pathFromHref(item.href) === normalizedPath &&
          hashFromHref(item.href) === hash
      )

      if (hashMatch) {
        return { activeGroupId: group.id, activeHref: hashMatch.href }
      }
    }
  }

  for (const group of navGroups) {
    const exactMatch = group.items.find(
      (item) =>
        !hashFromHref(item.href) && pathFromHref(item.href) === normalizedPath
    )

    if (exactMatch) {
      return { activeGroupId: group.id, activeHref: exactMatch.href }
    }
  }

  if (normalizedPath.startsWith("/za-tvrtke/")) {
    return { activeGroupId: "savjetovanje", activeHref: "/za-tvrtke/" }
  }

  if (normalizedPath.startsWith("/vodici/")) {
    return { activeGroupId: "vodici", activeHref: "/vodici/" }
  }

  return { activeGroupId: null, activeHref: "" }
}

type HeaderProps = {
  currentPath: string
}

export function Header({ currentPath }: HeaderProps) {
  const navId = useId()
  const navRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRefs = useRef<
    Partial<Record<NavGroup["id"], HTMLButtonElement | null>>
  >({})

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openGroupId, setOpenGroupId] = useState<NavGroup["id"] | null>(null)
  const [activeState, setActiveState] = useState<ActiveNavState>(() =>
    resolveActiveNavState(currentPath, "")
  )
  const [openMobileGroups, setOpenMobileGroups] = useState<
    Partial<Record<NavGroup["id"], boolean>>
  >(() => {
    const initial = resolveActiveNavState(currentPath, "")

    return initial.activeGroupId
      ? { [initial.activeGroupId]: true }
      : { savjetovanje: true }
  })

  const { resolvedTheme, toggleTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const onConversationPage = currentPath === "/razgovor"
  const onHomePage = currentPath === "/"

  useEffect(() => {
    function syncActiveState() {
      const pathname =
        typeof window !== "undefined" ? window.location.pathname : currentPath
      const hash = typeof window !== "undefined" ? window.location.hash : ""
      const next = resolveActiveNavState(pathname, hash)

      setActiveState(next)
    }

    syncActiveState()
    window.addEventListener("hashchange", syncActiveState)

    return () => {
      window.removeEventListener("hashchange", syncActiveState)
    }
  }, [currentPath])

  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return
      }

      if (openGroupId) {
        event.preventDefault()
        const triggerToFocus = triggerRefs.current[openGroupId]

        setOpenGroupId(null)
        triggerToFocus?.focus()
        return
      }

      if (mobileMenuOpen) {
        event.preventDefault()
        setMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    function handleResize() {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false)
      } else {
        setOpenGroupId(null)
      }
    }

    window.addEventListener("keydown", handleKeydown)
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("keydown", handleKeydown)
      window.removeEventListener("resize", handleResize)
    }
  }, [mobileMenuOpen, openGroupId])

  useEffect(() => {
    if (!openGroupId) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target

      if (!(target instanceof Node)) {
        return
      }

      if (navRef.current?.contains(target)) {
        return
      }

      setOpenGroupId(null)
    }

    document.addEventListener("pointerdown", handlePointerDown)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
    }
  }, [openGroupId])

  useEffect(() => {
    const rootEl = document.documentElement
    const prevRootOverflow = rootEl.style.overflow

    if (mobileMenuOpen) {
      rootEl.dataset.mobileNavOpen = "true"
      delete rootEl.dataset.headerHidden
      rootEl.style.overflow = "hidden"
    } else {
      delete rootEl.dataset.mobileNavOpen
    }

    return () => {
      delete rootEl.dataset.mobileNavOpen
      rootEl.style.overflow = prevRootOverflow
    }
  }, [mobileMenuOpen])

  function handleMobileMenuToggle() {
    setOpenGroupId(null)
    setMobileMenuOpen((open) => {
      const nextOpen = !open

      if (nextOpen) {
        const targetGroup = activeState.activeGroupId ?? "savjetovanje"

        setOpenMobileGroups({ [targetGroup]: true })
      }

      return nextOpen
    })
  }

  return (
    <>
      <header className={`site-header ${onHomePage ? "site-header--home" : ""}`}>
      <div className="site-header__shell">
        <div className="site-header__inner">
          <a className="site-header__brand" href="/">
            <img
              src="/bitcoin-logo.png"
              alt=""
              aria-hidden="true"
              className="site-header__logo"
              width="256"
              height="256"
              decoding="async"
              fetchPriority="low"
              draggable="false"
            />
            <span>BITCOIN SAVJETOVANJE</span>
          </a>

          <nav
            ref={navRef}
            className="site-header__nav"
            aria-label="Glavna navigacija"
          >
            <ul className="site-header__nav-list">
              {navGroups.map((group) => {
                const isOpen = openGroupId === group.id
                const groupActive = activeState.activeGroupId === group.id
                const triggerId = `${navId}-desktop-trigger-${group.id}`
                const panelId = `${navId}-desktop-panel-${group.id}`

                return (
                  <li
                    key={group.id}
                    className="site-nav-item"
                    onBlur={(event) => {
                      if (
                        isOpen &&
                        event.relatedTarget instanceof Node &&
                        !event.currentTarget.contains(event.relatedTarget)
                      ) {
                        setOpenGroupId(null)
                      }
                    }}
                  >
                    <button
                      ref={(element) => {
                        triggerRefs.current[group.id] = element
                      }}
                      id={triggerId}
                      type="button"
                      className="site-nav-link site-nav-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      data-active={groupActive ? "true" : undefined}
                      onClick={() =>
                        setOpenGroupId((current) =>
                          current === group.id ? null : group.id
                        )
                      }
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className="site-nav-trigger__chevron size-3.5"
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen ? (
                      <div
                        id={panelId}
                        className={`site-nav-dropdown ${
                          group.showDescriptions
                            ? "site-nav-dropdown--detailed"
                            : "site-nav-dropdown--compact"
                        }`}
                        role="region"
                        aria-labelledby={triggerId}
                      >
                        <ul className="site-nav-dropdown__list">
                          {group.items.map((item) => {
                            const itemActive =
                              activeState.activeHref === item.href

                            return (
                              <li key={item.href}>
                                <a
                                  href={item.href}
                                  className="site-nav-dropdown__link"
                                  data-active={itemActive ? "true" : undefined}
                                  aria-current={
                                    itemActive
                                      ? hashFromHref(item.href)
                                        ? "location"
                                        : "page"
                                      : undefined
                                  }
                                  onClick={() => setOpenGroupId(null)}
                                >
                                  <span className="site-nav-dropdown__title">
                                    {item.label}
                                  </span>
                                  {group.showDescriptions &&
                                  item.description ? (
                                    <span className="site-nav-dropdown__description">
                                      {item.description}
                                    </span>
                                  ) : null}
                                </a>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    ) : null}
                  </li>
                )
              })}

              {directNavLinks.map((link) => {
                const active = activeState.activeHref === link.href

                return (
                  <li key={link.href} className="site-nav-item">
                    <a
                      href={link.href}
                      className="site-nav-link"
                      data-active={active ? "true" : undefined}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenGroupId(null)}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <SiteSearch
              onOpen={() => {
                setMobileMenuOpen(false)
                setOpenGroupId(null)
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="site-theme-toggle"
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={
                isDark
                  ? "Prebacite na svijetli prikaz"
                  : "Prebacite na tamni prikaz"
              }
              title={
                isDark
                  ? "Prebacite na svijetli prikaz"
                  : "Prebacite na tamni prikaz"
              }
            >
              <span className="site-header__menu-icon-stack" aria-hidden="true">
                <Moon
                  className="site-header__menu-icon size-4"
                  data-visible={!isDark ? "true" : undefined}
                />
                <Sun
                  className="site-header__menu-icon size-4"
                  data-visible={isDark ? "true" : undefined}
                />
              </span>
            </Button>
            {!onConversationPage ? (
              <Button
                asChild
                size="lg"
                className="cta-primary site-header__cta"
              >
                <a href={CONVERSATION_PATH} data-cta="header-intro-call">
                  Rezervirajte razgovor
                </a>
              </Button>
            ) : null}
            <Button
              ref={menuButtonRef}
              variant="outline"
              size="icon"
              className="site-header__menu-button"
              onClick={handleMobileMenuToggle}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={
                mobileMenuOpen ? "Zatvorite navigaciju" : "Otvorite navigaciju"
              }
            >
              <span className="site-header__menu-icon-stack" aria-hidden="true">
                <Menu
                  className="site-header__menu-icon size-4"
                  data-visible={!mobileMenuOpen ? "true" : undefined}
                />
                <X
                  className="site-header__menu-icon size-4"
                  data-visible={mobileMenuOpen ? "true" : undefined}
                />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>

      {mobileMenuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobilna navigacija"
          className="mobile-nav-panel"
        >
          <div className="mobile-nav-groups">
            {navGroups.map((group) => {
              const expanded = Boolean(openMobileGroups[group.id])
              const groupActive = activeState.activeGroupId === group.id
              const mobilePanelId = `${navId}-mobile-panel-${group.id}`

              return (
                <div key={group.id} className="mobile-nav-group">
                  <button
                    type="button"
                    className="mobile-nav-group__trigger"
                    aria-expanded={expanded}
                    aria-controls={mobilePanelId}
                    data-active={groupActive ? "true" : undefined}
                    onClick={() =>
                      setOpenMobileGroups((current) =>
                        current[group.id] ? {} : { [group.id]: true }
                      )
                    }
                  >
                    <span>{group.mobileLabel ?? group.label}</span>
                    <ChevronDown
                      className="mobile-nav-group__chevron size-4"
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={mobilePanelId}
                    className="mobile-nav-group__panel"
                    hidden={!expanded}
                  >
                    <ul className="mobile-nav-group__list">
                      {group.items.map((item) => {
                        const itemActive = activeState.activeHref === item.href

                        return (
                          <li key={item.href}>
                            <a
                              href={item.href}
                              className="mobile-nav-group__link"
                              data-active={itemActive ? "true" : undefined}
                              aria-current={
                                itemActive
                                  ? hashFromHref(item.href)
                                    ? "location"
                                    : "page"
                                  : undefined
                              }
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              <span className="mobile-nav-group__title">
                                {item.label}
                              </span>
                              {group.showDescriptions && item.description ? (
                                <span className="mobile-nav-group__description">
                                  {item.description}
                                </span>
                              ) : null}
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mobile-nav-footer">
            <div className="mobile-nav-direct">
              {directNavLinks.map((link) => {
                const active = activeState.activeHref === link.href

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className="mobile-nav-link"
                    data-active={active ? "true" : undefined}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                )
              })}
            </div>

            {!onConversationPage ? (
              <a
                href={CONVERSATION_PATH}
                className="cta-primary mt-1 rounded-lg border border-border/70 px-4 py-3.5 text-center text-sm font-semibold shadow-sm"
                onClick={() => setMobileMenuOpen(false)}
                data-cta="mobile-menu-intro-call"
              >
                Rezervirajte razgovor
              </a>
            ) : null}
          </div>
        </nav>
      ) : null}
    </>
  )
}
