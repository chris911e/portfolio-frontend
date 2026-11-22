import Dot from "../Dot"
import Tabbed from "../Tabbed/Tabbed"
import Tag from "../Tabbed/Tag"
import CustomText from "../Titles/CustomText"
import { projectStatusLabels } from "../../constants/tables"
import type { Project } from "../../constants/locales/experience"

interface ProjectTileProps {
    project: Project
    onOpen: () => void
    maxTags?: number
}

export default function ProjectTile({
    project,
    onOpen,
    maxTags = 3
}: ProjectTileProps) {
    const visibleTags = project.tags.slice(0, maxTags)
    const hiddenTagCount = project.tags.length - visibleTags.length

    return(
        <button
            type="button"
            onClick={onOpen}
            className="group w-full h-full text-left hover:cursor-pointer"
        >
            <Tabbed backgroundColor="primary" rounded="lg" padding={0}>
                <div className="relative overflow-hidden rounded-t-lg">
                    <img
                        src={project.preview}
                        alt={`${project.name} preview`}
                        className="
                            w-full
                            h-44
                            object-cover
                            object-top
                            transition-transform
                            duration-500
                            ease-out
                            group-hover:scale-105
                        "
                    />
                    <div
                        className="
                            absolute
                            inset-0
                            flex
                            items-end
                            justify-end
                            p-3
                            bg-linear-to-t
                            from-black/70
                            via-black/10
                            to-transparent
                            opacity-0
                            group-hover:opacity-100
                            transition-opacity
                            duration-300
                        "
                    >
                        <span className="text-xs text-white/80">quick look ↗</span>
                    </div>
                    <div className="absolute top-2 left-2">
                        <Tag>
                            <Dot color={project.status} />
                            {projectStatusLabels[project.status]}
                        </Tag>
                    </div>
                </div>
                <div className="flex flex-col gap-3 p-4">
                    <div>
                        <CustomText
                            title={project.name}
                            size="lg"
                        />
                        <div className="line-clamp-2">
                            <CustomText
                                title={project.shortDescription}
                                size="sm"
                                textColor="secondary"
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {
                            visibleTags.map((tag) => (
                                <Tag key={tag}>
                                    {tag}
                                </Tag>
                            ))
                        }
                        {
                            hiddenTagCount > 0 && (
                                <Tag>+{hiddenTagCount}</Tag>
                            )
                        }
                    </div>
                </div>
            </Tabbed>
        </button>
    )
}
