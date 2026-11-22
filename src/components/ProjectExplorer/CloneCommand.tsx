import { useState } from "react"
import { useTheme } from "../../context/ThemeContext"

interface CloneCommandProps {
    repository: string
    resetDelay?: number
}

export default function CloneCommand({
    repository,
    resetDelay = 1500
}: CloneCommandProps) {
    const { theme } = useTheme()
    const [copied, setCopied] = useState(false)

    const command = `git clone ${repository}.git`

    const handleCopy = async () => {
        await navigator.clipboard.writeText(command)
        setCopied(true)
        setTimeout(() => setCopied(false), resetDelay)
    }

    return(
        <div
            className={`
                flex
                items-center
                justify-between
                gap-3
                p-3
                text-sm
                rounded-lg
                border-[1px]
                border-gray-300/10
                ${theme.colors.primary}
            `}
        >
            <code className="truncate select-text">
                <span className={theme.chat.cmd}>$ </span>
                {command}
            </code>
            <button
                type="button"
                aria-label="Copy clone command"
                onClick={handleCopy}
                className="shrink-0 hover:cursor-pointer hover:scale-110 duration-150"
            >
                {
                    copied ? (
                        <span className={`text-xs ${theme.chat.cmd}`}>copied</span>
                    ) : (
                        <img
                            src="/icons/copy.svg"
                            alt=""
                            height={18}
                            width={18}
                        />
                    )
                }
            </button>
        </div>
    )
}
