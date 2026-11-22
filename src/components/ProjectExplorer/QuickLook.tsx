import { useEffect } from "react"
import { createPortal } from "react-dom"
import Action from "../ActionList/Action"
import Divider from "../Divider"
import Dot from "../Dot"
import Tabbed from "../Tabbed/Tabbed"
import Tag from "../Tabbed/Tag"
import WindowButton from "../Tabbed/WindowButton"
import CustomText from "../Titles/CustomText"
import CloneCommand from "./CloneCommand"
import { useTheme } from "../../context/ThemeContext"
import { projectStatusLabels } from "../../constants/tables"
import type { Project } from "../../constants/locales/experience"

interface QuickLookProps {
    project: Project
    position: number
    total: number
    onClose: () => void
    onPrevious: () => void
    onNext: () => void
}

export default function QuickLook({
    project,
    position,
    total,
    onClose,
    onPrevious,
    onNext
}: QuickLookProps) {
    const { theme } = useTheme()

    const slug = project.name.toLowerCase().replaceAll(" ", "-")
    const hasSiblings = total > 1

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if(event.key === "Escape") {
                onClose()
            } else if(event.key === "ArrowLeft") {
                onPrevious()
            } else if(event.key === "ArrowRight") {
                onNext()
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        document.body.style.overflow = "hidden"

        return () => {
            window.removeEventListener("keydown", handleKeyDown)
            document.body.style.overflow = ""
        }
    }, [onClose, onPrevious, onNext])

    // Portal: the Mac window's stagger-in transform would otherwise trap position: fixed
    return createPortal(
        <div
            className={`
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                p-5
                bg-black/60
                backdrop-blur-sm
                select-none
                font-[Fira_Code]
                ${theme.text.primary}
            `}
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={`${project.name} details`}
                className="w-full max-w-3xl stagger-in"
                onClick={(event) => event.stopPropagation()}
            >
                <Tabbed rounded="xl" padding={0} backgroundColor="secondary">
                    <div className="grid grid-cols-3 items-center px-4 py-3">
                        <div className="flex items-center gap-2">
                            <WindowButton color="red" label="Close" onClick={onClose} />
                            <WindowButton color="yellow" label="Close" onClick={onClose} />
                            <WindowButton
                                color="green"
                                label="Open on GitHub"
                                onClick={() => window.open(project.github, "_blank")}
                            />
                        </div>
                        <span className={`text-center text-xs truncate ${theme.text.secondary}`}>
                            ~/projects/{slug}
                        </span>
                        {
                            hasSiblings && (
                                <div className={`flex justify-end items-center gap-3 text-xs ${theme.text.secondary}`}>
                                    <button
                                        type="button"
                                        aria-label="Previous project"
                                        onClick={onPrevious}
                                        className="opacity-60 hover:opacity-100 hover:cursor-pointer"
                                    >
                                        ←
                                    </button>
                                    <span>{position} / {total}</span>
                                    <button
                                        type="button"
                                        aria-label="Next project"
                                        onClick={onNext}
                                        className="opacity-60 hover:opacity-100 hover:cursor-pointer"
                                    >
                                        →
                                    </button>
                                </div>
                            )
                        }
                    </div>
                    <div
                        key={project.id}
                        className="
                            flex
                            flex-col
                            gap-5
                            p-5
                            pt-0
                            max-h-[80vh]
                            overflow-y-auto
                            stagger-in
                        "
                    >
                        <img
                            src={project.preview}
                            alt={`${project.name} preview`}
                            className="
                                w-full
                                md:h-80
                                h-52
                                object-cover
                                object-top
                                rounded-lg
                                border
                                border-gray-300/10
                            "
                        />
                        <div className="flex items-center justify-between gap-3">
                            <CustomText
                                title={project.name}
                                size="xl"
                            />
                            <Tag>
                                <Dot color={project.status} />
                                {projectStatusLabels[project.status]}
                            </Tag>
                        </div>
                        <CustomText
                            title={project.shortDescription}
                            size="md"
                            textColor="secondary"
                        />
                        <div className="flex flex-wrap gap-2">
                            {
                                project.tags.map((tag) => (
                                    <Tag key={tag}>
                                        {tag}
                                    </Tag>
                                ))
                            }
                        </div>
                        <Divider />
                        <div className="grid md:grid-cols-2 grid-cols-1 gap-3">
                            <CloneCommand repository={project.github} />
                            <Action
                                link={false}
                                icon="/icons/Github.svg"
                                value={project.github}
                                text="View on GitHub"
                                backgroundColor="primary"
                            />
                        </div>
                    </div>
                </Tabbed>
            </div>
        </div>,
        document.body
    )
}
