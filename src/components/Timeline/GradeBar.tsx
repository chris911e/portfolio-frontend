import { useTheme } from "../../context/ThemeContext"

interface GradeBarProps {
    grade: number
    completed: boolean
    maxGrade?: number
}

export default function GradeBar({
    grade,
    completed,
    maxGrade = 6
}: GradeBarProps) {
    const { theme } = useTheme()

    const percentage = Math.min((grade / maxGrade) * 100, 100)

    return(
        <div className="flex flex-col gap-2">
            <div className="flex justify-between items-baseline text-sm">
                <span className={theme.text.secondary}>
                    {completed ? "Final Grade" : "Current Grade"}
                </span>
                <span className={theme.text.primary}>
                    {grade.toFixed(1)}
                    <span className={theme.text.secondary}> / {maxGrade.toFixed(1)}</span>
                </span>
            </div>
            <div
                className="
                    h-1.5
                    w-full
                    rounded-full
                    overflow-hidden
                    bg-gray-300/10
                "
            >
                <div
                    className={`
                        h-full
                        rounded-full
                        bg-current
                        shadow-[0_0_8px]
                        shadow-current
                        ${theme.chat.cmd}
                    `}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    )
}
