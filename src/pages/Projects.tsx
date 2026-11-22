import { useState } from "react"
import Divider from "../components/Divider"
import ExplorerToolbar from "../components/ProjectExplorer/ExplorerToolbar"
import ProjectRow from "../components/ProjectExplorer/ProjectRow"
import ProjectTile from "../components/ProjectExplorer/ProjectTile"
import QuickLook from "../components/ProjectExplorer/QuickLook"
import TagFilter from "../components/ProjectExplorer/TagFilter"
import Mac from "../components/Tabbed/Mac"
import PrimaryTitle from "../components/Titles/PrimaryTitle"
import { useTheme } from "../context/ThemeContext"
import { projects } from "../constants/locales/experience"
import type { ViewOption } from "../constants/tables"

export default function Projects() {
    const { theme } = useTheme()

    const delayStep = 90
    const itemDelayOffset = 3

    const [query, setQuery] = useState("")
    const [activeTag, setActiveTag] = useState<string | null>(null)
    const [view, setView] = useState<ViewOption>("grid")
    const [openId, setOpenId] = useState<number | null>(null)

    const allTags = [...new Set(projects.flatMap((project) => project.tags))]
    const activeCount = projects.filter((project) => project.status === "active").length
    const normalizedQuery = query.trim().toLowerCase()

    const filteredProjects = projects.filter((project) => {
        const matchesTag = !activeTag || project.tags.some((tag) => tag === activeTag)
        const matchesQuery = !normalizedQuery || [project.name, ...project.tags]
            .some((value) => value.toLowerCase().includes(normalizedQuery))

        return matchesTag && matchesQuery
    })

    const openIndex = filteredProjects.findIndex((project) => project.id === openId)
    const openProject = openIndex >= 0 ? filteredProjects[openIndex] : null

    const handleStep = (step: number) => {
        const nextIndex = (openIndex + step + filteredProjects.length) % filteredProjects.length
        setOpenId(filteredProjects[nextIndex].id)
    }

    const path = activeTag ? `~/projects/#${activeTag.toLowerCase()}` : "~/projects"

    return(
        <Mac link="/">
            <div className="w-full flex flex-col gap-5">
                <div
                    className="stagger-in"
                    style={{ animationDelay: "0ms" }}
                >
                    <PrimaryTitle title="Projects" margin={1} />
                    <div className={`text-sm ${theme.text.secondary}`}>
                        {path}
                        <span className="cursor">_</span>
                    </div>
                </div>

                <div
                    className="flex flex-col gap-4 stagger-in"
                    style={{ animationDelay: `${delayStep}ms` }}
                >
                    <ExplorerToolbar
                        query={query}
                        onQueryChange={setQuery}
                        view={view}
                        onViewChange={setView}
                    />
                    <TagFilter
                        tags={allTags}
                        activeTag={activeTag}
                        onTagChange={setActiveTag}
                    />
                </div>

                <div
                    className="stagger-in"
                    style={{ animationDelay: `${2 * delayStep}ms` }}
                >
                    <Divider />
                </div>

                {
                    filteredProjects.length === 0 ? (
                        <div className={`py-10 text-center text-sm ${theme.text.secondary}`}>
                            grep: no matches for '{query || activeTag}'
                        </div>
                    ) : view === "grid" ? (
                        <div className="grid md:grid-cols-2 grid-cols-1 gap-5">
                            {
                                filteredProjects.map((project, index) => (
                                    <div
                                        key={project.id}
                                        className="stagger-in"
                                        style={{ animationDelay: `${(index + itemDelayOffset) * delayStep}ms` }}
                                    >
                                        <ProjectTile
                                            project={project}
                                            onOpen={() => setOpenId(project.id)}
                                        />
                                    </div>
                                ))
                            }
                        </div>
                    ) : (
                        <div className="flex flex-col gap-1">
                            <div
                                className={`
                                    hidden
                                    md:grid
                                    grid-cols-12
                                    gap-3
                                    px-2
                                    text-xs
                                    ${theme.text.secondary}
                                `}
                            >
                                <span className="col-span-4">name</span>
                                <span className="col-span-2">status</span>
                                <span className="col-span-5">stack</span>
                            </div>
                            {
                                filteredProjects.map((project, index) => (
                                    <div
                                        key={project.id}
                                        className="stagger-in"
                                        style={{ animationDelay: `${(index + 1) * delayStep / 2}ms` }}
                                    >
                                        <ProjectRow
                                            project={project}
                                            onOpen={() => setOpenId(project.id)}
                                        />
                                    </div>
                                ))
                            }
                        </div>
                    )
                }

                <div
                    className={`
                        flex
                        justify-between
                        pt-3
                        text-xs
                        border-t-[1px]
                        border-gray-300/10
                        stagger-in
                        ${theme.text.secondary}
                    `}
                    style={{ animationDelay: `${(filteredProjects.length + itemDelayOffset) * delayStep}ms` }}
                >
                    <span>{filteredProjects.length} of {projects.length} items · {activeCount} active</span>
                    <span className="hidden md:inline">click to open · ← → to browse · esc to close</span>
                </div>
            </div>

            {
                openProject && (
                    <QuickLook
                        project={openProject}
                        position={openIndex + 1}
                        total={filteredProjects.length}
                        onClose={() => setOpenId(null)}
                        onPrevious={() => handleStep(-1)}
                        onNext={() => handleStep(1)}
                    />
                )
            }
        </Mac>
    )
}
