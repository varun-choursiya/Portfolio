import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { isSupabaseConfigured, supabase } from "./supabase.js"
import { site as staticSite } from "../data/site.js"
import { skillsData as staticSkillsData } from "../data/skills.js"
import {
  archivedProjects as staticArchived,
  projects as staticProjects,
} from "../data/projects.js"
import { publicationsData as staticPublications } from "../data/journal.js"
import { openSourceData as staticOpenSource } from "../data/opensource.js"
import {
  experienceData as staticExperience,
  recognitionData as staticRecognition,
} from "../data/recognition.js"

const staticSnapshot = {
  site: staticSite,
  skillsCategories: staticSkillsData.categories,
  projects: staticProjects.filter((p) => p.slug !== "bharatmandi-intelligence"),
  archivedProjects: staticArchived,
  publications: staticPublications.articles,
  publicationSeries: staticPublications.series,
  openSourceRepos: staticOpenSource.ownRepositories,
  openSourceCategories: staticOpenSource.categories,
  experience: staticExperience.items,
  achievements: staticRecognition.items,
  education: staticSite.education,
}

function mapProfileRow(row) {
  if (!row) return staticSite
  return {
    ...staticSite,
    brand: row.brand || staticSite.brand,
    brandShort: row.brand_short || staticSite.brandShort,
    roleTitle: row.role_title || staticSite.roleTitle,
    positioning: row.positioning || staticSite.positioning,
    githubUsername: row.github_username || staticSite.githubUsername,
    githubUrl: row.github_url || staticSite.githubUrl,
    linkedinUrl: row.linkedin_url || staticSite.linkedinUrl,
    hashnodeUrl: row.hashnode_url || "https://varunstechnotes.hashnode.dev/",
    email: row.email || staticSite.email,
    location: row.location || staticSite.location,
    resumePath: row.resume_url || staticSite.resumePath,
    hero: {
      ...staticSite.hero,
      name: row.brand || staticSite.hero.name,
      title: row.role_title || staticSite.hero.title,
      headline: row.headline || staticSite.hero.headline,
      supportingText: row.supporting_text || staticSite.hero.supportingText,
      portrait: row.portrait_url || staticSite.hero.portrait,
      portraitAlt: row.portrait_alt || staticSite.hero.portraitAlt,
    },
    about: {
      ...staticSite.about,
      eyebrow: row.about_eyebrow || "About",
      title: row.about_title || staticSite.about.title,
      paragraphs: Array.isArray(row.about_paragraphs) ? row.about_paragraphs : [],
      facts: Array.isArray(row.about_facts) ? row.about_facts : [],
    },
    socials: [
      { icon: "github", label: "GitHub", href: row.github_url || staticSite.githubUrl },
      { icon: "linkedin", label: "LinkedIn", href: row.linkedin_url || staticSite.linkedinUrl },
      { icon: "mail", label: "Email", href: `mailto:${row.email || staticSite.email}` },
    ],
    contact: {
      ...staticSite.contact,
      subtitle: row.contact_subtitle || staticSite.contact.subtitle,
      details: [
        {
          icon: "mail",
          label: "Email",
          value: row.email || staticSite.email,
          href: `mailto:${row.email || staticSite.email}`,
        },
        {
          icon: "linkedin",
          label: "LinkedIn",
          value: (row.linkedin_url || staticSite.linkedinUrl).replace(/^https?:\/\/(www\.)?/, ""),
          href: row.linkedin_url || staticSite.linkedinUrl,
        },
        {
          icon: "github",
          label: "GitHub",
          value: `github.com/${row.github_username || staticSite.githubUsername}`,
          href: row.github_url || staticSite.githubUrl,
        },
        {
          icon: "mapPin",
          label: "Location",
          value: row.location || staticSite.location,
          href: null,
        },
      ],
    },
    footer: {
      ...staticSite.footer,
      tagline: row.footer_tagline || staticSite.footer.tagline,
    },
    seoTitle: row.seo_title || "",
    seoDescription: row.seo_description || "",
  }
}

function mapProjectRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    index: row.index_label || "01",
    title: row.title,
    tagline: row.tagline || "",
    category: row.category || "",
    kind: row.kind || "Prototype",
    status: row.status || "In Development",
    date: row.date_label || null,
    featured: Boolean(row.featured),
    isArchived: Boolean(row.is_archived),
    coverVariant: row.cover_variant || "ml-pipeline",
    coverLabel: row.cover_label || "PROJECT",
    coverImage: row.cover_image_url || null,
    stack: Array.isArray(row.stack) ? row.stack : [],
    repoUrl: row.repo_url || null,
    liveUrl: row.live_url || null,
    overview: row.overview || "",
    problemStatement: row.problem_statement || null,
    whyItMatters: row.why_it_matters || null,
    implementation: row.implementation || null,
    contribution: row.contribution || null,
    architecture: row.architecture || { summary: null, layers: [] },
    metrics: row.metrics || null,
    technicalDecisions: Array.isArray(row.technical_decisions) ? row.technical_decisions : [],
    challenges: Array.isArray(row.challenges) ? row.challenges : [],
    limitations: Array.isArray(row.limitations) ? row.limitations : [],
    learnings: Array.isArray(row.learnings) ? row.learnings : [],
    futureImprovements: Array.isArray(row.future_improvements) ? row.future_improvements : [],
    screenshots: Array.isArray(row.screenshots) ? row.screenshots : [],
    notes: row.notes || null,
  }
}

function mapPublicationRow(row, seriesById) {
  const s = row.series_id ? seriesById.get(row.series_id) : null
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary || "",
    description: row.summary || "",
    publication: row.publication || "Beyond The Model",
    publicationUrl: row.publication_url || null,
    platform: row.platform || "Hashnode",
    author: row.author || "Varun Choursiya",
    series: s?.name || null,
    seriesUrl: s?.url || null,
    part: row.part || null,
    totalParts: row.total_parts || null,
    category: row.categories?.[0] || "Machine Learning",
    categories: Array.isArray(row.categories) ? row.categories : [],
    tags: Array.isArray(row.tags) ? row.tags : [],
    date: row.iso_date || row.date_label || "",
    dateLabel: row.date_label || row.iso_date || "",
    isoDate: row.iso_date || null,
    readingTime: row.reading_time || null,
    externalUrl: row.external_url || null,
    coverImage: row.cover_image_url || null,
    relatedProjects: Array.isArray(row.related_project_slugs) ? row.related_project_slugs : [],
    content: Array.isArray(row.content_blocks) ? row.content_blocks : [],
  }
}

const PortfolioContext = createContext({
  data: staticSnapshot,
  loading: false,
  error: null,
  isLive: false,
  refresh: async () => {},
})

export function PortfolioProvider({ children }) {
  const [state, setState] = useState(() => ({
    data: isSupabaseConfigured ? null : staticSnapshot,
    loading: isSupabaseConfigured,
    error: null,
    isLive: false,
  }))

  const fetchPublished = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      setState({ data: staticSnapshot, loading: false, error: null, isLive: false })
      return
    }

    setState((prev) => ({ ...prev, loading: !prev.data, error: null }))

    try {
      const [
        profileRes,
        projectsRes,
        seriesRes,
        pubsRes,
        osRes,
        groupsRes,
        skillsRes,
        timelineRes,
      ] = await Promise.all([
        supabase.from("profile_settings").select("*").eq("is_published", true).limit(1).maybeSingle(),
        supabase.from("projects").select("*").eq("is_published", true).order("sort_order", { ascending: true }),
        supabase.from("publication_series").select("*").eq("is_published", true).order("sort_order", { ascending: true }),
        supabase.from("publications").select("*").eq("is_published", true).order("iso_date", { ascending: false }).order("sort_order", { ascending: true }),
        supabase.from("open_source_items").select("*").eq("is_published", true).order("sort_order", { ascending: true }),
        supabase.from("skill_groups").select("*").eq("is_published", true).order("sort_order", { ascending: true }),
        supabase.from("skills").select("*").eq("is_published", true).order("sort_order", { ascending: true }),
        supabase.from("timeline_entries").select("*").eq("is_published", true).order("sort_order", { ascending: true }),
      ])

      const firstError =
        profileRes.error ||
        projectsRes.error ||
        seriesRes.error ||
        pubsRes.error ||
        osRes.error ||
        groupsRes.error ||
        skillsRes.error ||
        timelineRes.error

      if (firstError) throw firstError

      const seriesList = seriesRes.data || []
      const seriesById = new Map(seriesList.map((s) => [s.id, s]))

      const allProj = (projectsRes.data || []).map(mapProjectRow)
      const activeProjects = allProj.filter((p) => !p.isArchived)
      const archived = allProj.filter((p) => p.isArchived)

      const groups = (groupsRes.data || []).map((g) => ({
        id: g.slug,
        title: g.title,
        icon: g.icon,
        description: g.description,
        items: (skillsRes.data || [])
          .filter((sk) => sk.group_id === g.id)
          .map((sk) => ({ name: sk.name, level: sk.level })),
      }))

      const osItems = osRes.data || []
      const ownRepos = osItems
        .filter((i) => i.item_type === "own_repo")
        .map((i) => ({
          id: i.id,
          name: i.title,
          repoName: i.repo_name,
          url: i.url,
          description: i.description,
          topics: i.topics || [],
        }))

      const osCategories = [
        {
          id: "packages",
          title: "Published Python Packages",
          emptyText: "No PyPI packages published yet. Planned as reusable tooling matures.",
          items: osItems.filter((i) => i.item_type === "package").map((i) => ({
            id: i.id,
            title: i.title,
            repository: i.repo_name,
            link: i.url,
          })),
        },
        {
          id: "accepted-prs",
          title: "Accepted GitHub Contributions",
          emptyText: "Currently exploring and contributing to the Python ecosystem.",
          items: osItems.filter((i) => i.item_type === "accepted_pr").map((i) => ({
            id: i.id,
            title: i.title,
            repository: i.repo_name,
            link: i.url,
          })),
        },
        {
          id: "docs",
          title: "Documentation Contributions",
          emptyText: "Documentation fixes and guides will be listed here with verifiable links.",
          items: osItems.filter((i) => i.item_type === "docs").map((i) => ({
            id: i.id,
            title: i.title,
            repository: i.repo_name,
            link: i.url,
          })),
        },
        {
          id: "community",
          title: "Community Projects",
          emptyText: "Collaborative open-source projects will appear here as participation grows.",
          items: osItems.filter((i) => i.item_type === "community").map((i) => ({
            id: i.id,
            title: i.title,
            repository: i.repo_name,
            link: i.url,
          })),
        },
      ]

      const tl = timelineRes.data || []
      const expItems = tl
        .filter((e) => e.entry_type === "experience")
        .map((e) => ({
          id: e.id,
          role: e.title,
          organization: e.organization,
          period: e.period,
          location: e.location,
          type: e.category_label || "Experience",
          summary: e.summary,
          highlights: e.highlights || [],
        }))

      const achItems = tl
        .filter((e) => ["achievement", "certification", "community"].includes(e.entry_type))
        .map((e) => ({
          id: e.id,
          title: e.title,
          issuer: e.organization,
          category: e.category_label || "Achievement",
          date: e.period,
          description: e.summary,
          verifyUrl: e.verify_url,
        }))

      const eduRow = tl.find((e) => e.entry_type === "education")
      const education = eduRow
        ? {
            eyebrow: "Education",
            title: "Academic Background",
            degree: eduRow.title,
            institution: eduRow.organization,
            duration: eduRow.period || "",
            cgpa: eduRow.meta?.cgpa || "",
            summary: eduRow.summary,
            coursework: eduRow.highlights || [],
          }
        : staticSite.education

      setState({
        data: {
          site: mapProfileRow(profileRes.data),
          skillsCategories: groups,
          projects: activeProjects,
          archivedProjects: archived,
          publications: (pubsRes.data || []).map((row) => mapPublicationRow(row, seriesById)),
          publicationSeries: seriesList.map((s) => ({
            id: s.id,
            slug: s.slug,
            name: s.name,
            publication: s.publication,
            platform: s.platform,
            url: s.url,
            description: s.description,
          })),
          openSourceRepos: ownRepos,
          openSourceCategories: osCategories,
          experience: expItems,
          achievements: achItems,
          education,
        },
        loading: false,
        error: null,
        isLive: true,
      })
    } catch (err) {
      setState({
        data: null,
        loading: false,
        error: err?.message || "Failed to load portfolio content.",
        isLive: false,
      })
    }
  }, [])

  useEffect(() => {
    fetchPublished()
  }, [fetchPublished])

  return (
    <PortfolioContext.Provider value={{ ...state, refresh: fetchPublished }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  return useContext(PortfolioContext)
}
