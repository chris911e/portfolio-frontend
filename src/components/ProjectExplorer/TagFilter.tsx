import { useTheme } from "../../context/ThemeContext"

interface TagFilterProps {
    tags: readonly string[]
    activeTag: string | null
    onTagChange: (tag: string | null) => void
}

export default function TagFilter({
    tags,
    activeTag,
    onTagChange
}: TagFilterProps) {
    const { theme } = useTheme()

    const tagOptions = [null, ...tags]

    return(
        <div className="flex flex-wrap gap-2">
            {
                tagOptions.map((tag) => {
                    const isActive = tag === activeTag

                    return(
                        <button
                            key={tag ?? "all"}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => onTagChange(isActive ? null : tag)}
                            className={`
                                px-3
                                py-1
                                text-xs
                                rounded-full
                                border-[1px]
                                hover:cursor-pointer
                                transition-colors
                                duration-150
                                ${isActive ?
                                    `border-gray-300/30 bg-gray-300/15 ${theme.text.primary}` :
                                    `border-gray-300/10 hover:border-gray-300/20 ${theme.colors.primary} ${theme.text.secondary}`
                                }
                            `}
                        >
                            {tag ? `#${tag.toLowerCase()}` : "all"}
                        </button>
                    )
                })
            }
        </div>
    )
}
