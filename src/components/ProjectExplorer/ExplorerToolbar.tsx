import { useTheme } from "../../context/ThemeContext"
import { viewOptions, type ViewOption } from "../../constants/tables"

interface ExplorerToolbarProps {
    query: string
    onQueryChange: (query: string) => void
    view: ViewOption
    onViewChange: (view: ViewOption) => void
}

export default function ExplorerToolbar({
    query,
    onQueryChange,
    view,
    onViewChange
}: ExplorerToolbarProps) {
    const { theme } = useTheme()

    return(
        <div
            className="
                flex
                md:flex-row
                flex-col
                md:items-center
                justify-between
                gap-3
            "
        >
            <label
                className={`
                    flex
                    items-center
                    gap-2
                    px-3
                    py-2
                    md:w-80
                    w-full
                    text-sm
                    rounded-lg
                    border-[1px]
                    border-gray-300/10
                    focus-within:border-gray-300/30
                    transition-colors
                    ${theme.colors.primary}
                `}
            >
                <span className={`shrink-0 ${theme.chat.cmd}`}>$ grep -i</span>
                <input
                    value={query}
                    onChange={(event) => onQueryChange(event.target.value)}
                    placeholder="name or tag"
                    spellCheck={false}
                    aria-label="Search projects"
                    className={`
                        w-full
                        bg-transparent
                        outline-none
                        placeholder:text-gray-300/25
                        ${theme.chat.caret}
                        ${theme.text.primary}
                    `}
                />
            </label>
            <div
                className={`
                    flex
                    gap-1
                    p-1
                    self-start
                    md:self-auto
                    rounded-lg
                    border-[1px]
                    border-gray-300/10
                    ${theme.colors.primary}
                `}
            >
                {
                    viewOptions.map((option) => (
                        <button
                            key={option}
                            type="button"
                            aria-pressed={view === option}
                            onClick={() => onViewChange(option)}
                            className={`
                                px-3
                                py-1
                                text-xs
                                rounded-md
                                hover:cursor-pointer
                                transition-colors
                                duration-150
                                ${view === option ?
                                    `bg-gray-300/15 ${theme.text.primary}` :
                                    `hover:bg-gray-300/10 ${theme.text.secondary}`
                                }
                            `}
                        >
                            {option}
                        </button>
                    ))
                }
            </div>
        </div>
    )
}
