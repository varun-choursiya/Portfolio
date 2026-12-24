import { createContext, useCallback, useContext, useEffect, useState } from "react"

const RouterContext = createContext({
  path: "/",
  hash: "",
  navigate: () => {},
})

function scrollToHash(hash) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "instant" })
    return
  }
  const id = hash.replace(/^#/, "")
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

export function RouterProvider({ children }) {
  const [location, setLocation] = useState(() => ({
    path: window.location.pathname || "/",
    hash: window.location.hash || "",
  }))

  useEffect(() => {
    const onPopState = () => {
      const next = {
        path: window.location.pathname || "/",
        hash: window.location.hash || "",
      }
      setLocation(next)
      if (next.hash) {
        requestAnimationFrame(() => scrollToHash(next.hash))
      } else {
        window.scrollTo({ top: 0, behavior: "instant" })
      }
    }
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  const navigate = useCallback((to) => {
    if (!to) return
    if (/^(https?:|mailto:|tel:)/.test(to)) {
      window.open(to, "_blank", "noopener,noreferrer")
      return
    }

    const [rawPath, rawHash] = to.split("#")
    const targetPath = rawPath === "" ? "/" : rawPath.startsWith("/") ? rawPath : `/${rawPath}`
    const targetHash = rawHash ? `#${rawHash}` : ""
    const currentPath = window.location.pathname || "/"

    const url = targetHash ? `${targetPath}${targetHash}` : targetPath

    if (targetPath === currentPath) {
      if (window.location.hash !== targetHash) {
        window.history.pushState({}, "", url)
      }
      setLocation({ path: targetPath, hash: targetHash })
      scrollToHash(targetHash)
      return
    }

    window.history.pushState({}, "", url)
    setLocation({ path: targetPath, hash: targetHash })
    if (targetHash) {
      // Wait for homepage to render before scrolling to anchor
      window.setTimeout(() => scrollToHash(targetHash), 60)
    } else {
      window.scrollTo({ top: 0, behavior: "instant" })
    }
  }, [])

  return (
    <RouterContext.Provider value={{ ...location, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function useRouter() {
  return useContext(RouterContext)
}

export function matchRoute(path) {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path

  if (clean === "/admin" || clean.startsWith("/admin/")) {
    const section = clean === "/admin" ? "overview" : clean.slice("/admin/".length).split("/")[0]
    return { name: "admin", section }
  }
  if (clean === "/") return { name: "home" }
  if (clean === "/publications" || clean === "/journal") return { name: "publications" }
  if (clean === "/open-source") return { name: "open-source" }

  const projectMatch = clean.match(/^\/projects\/([^/]+)$/)
  if (projectMatch) return { name: "project", slug: decodeURIComponent(projectMatch[1]) }

  const researchMatch = clean.match(/^\/research\/([^/]+)$/)
  if (researchMatch) return { name: "research", slug: decodeURIComponent(researchMatch[1]) }

  const pubMatch = clean.match(/^\/(?:publications|journal)\/([^/]+)$/)
  if (pubMatch) return { name: "article", slug: decodeURIComponent(pubMatch[1]) }

  return { name: "not-found", path: clean }
}

export function Link({ to, onClick, children, ...props }) {
  const { navigate } = useRouter()

  function handleClick(e) {
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return
    }
    if (onClick) onClick(e)
    e.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
