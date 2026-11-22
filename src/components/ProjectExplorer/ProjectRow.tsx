import Dot from "../Dot"
import { useTheme } from "../../context/ThemeContext"
import { projectStatusLabels } from "../../constants/tables"
import type { Project } from "../../constants/locales/experience"

interface ProjectRowProps {
    project: Project
    onOpen: () => void
    maxTags?: number
}

export default function ProjectRow({
    project,
    onOpen,
    maxTags = 3
}: ProjectRowProps) {
    const { theme } = useTheme()

    const visibleTags = project.tags.slice(0, maxTags).join(", ")
    const hiddenTagCount = project.tags.length - maxTags

    return(
        <button
            type="button"
            onClick={onOpen}
            className={`
                group
                grid
                grid-cols-12
                items-center
                gap-3
                w-full
                p-2
                text-left
                text-sm
                rounded-lg
                hover:bg-gray-300/10
                hover:cursor-pointer
                transition-colors
                duration-150
            `}
        >
            <div className="md:col-span-4 col-span-8 flex items-center gap-3">
                <img
                    src={project.preview}
                    alt=""
                    className="
                        size-10
                        shrink-0
                        object-cover
                        object-top
                        rounded-md
                        border
                        border-gray-300/10
                    "
                />
                <span className={theme.text.primary}>{project.name}</span>
            </div>
            <div className={`md:col-span-2 col-span-3 flex items-center gap-2 ${theme.text.secondary}`}>
                <Dot color={project.status} />
                <span className="hidden md:inline">{projectStatusLabels[project.status]}</span>
            </div>
            <div className={`col-span-5 hidden md:block truncate ${theme.text.secondary}`}>
                {visibleTags}
                {hiddenTagCount > 0 && ` +${hiddenTagCount}`}
            </div>
            <div className="col-span-1 flex justify-end">
                <img
                    src="/icons/arrow.svg"
                    alt=""
                    height={18}
                    width={18}
                    className="
                        opacity-40
                        group-hover:opacity-100
                        group-hover:translate-x-0.5
                        transition-all
                        duration-150
                    "
                />
            </div>
        </button>
    )
}
