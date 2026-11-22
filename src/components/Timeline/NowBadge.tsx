import { useTheme } from "../../context/ThemeContext"

interface NowBadgeProps {
    label?: string
}

export default function NowBadge({
    label = "now"
}: NowBadgeProps) {
    const { theme } = useTheme()

    return(
        <span
            className={`
                px-2
                py-0.5
                rounded-full
                border-[1px]
                border-gray-300/20
                bg-gray-300/10
                text-xs
                ${theme.text.primary}
            `}
        >
            {label}
        </span>
    )
}
