import type { ReactNode } from "react"
import Dot from "../Dot"
import CustomText from "../Titles/CustomText"
import NowBadge from "./NowBadge"

interface TimelineItemProps {
    children: ReactNode
    timeRange: string
    isOngoing?: boolean
    isLast?: boolean
}

export default function TimelineItem({
    children,
    timeRange,
    isOngoing = false,
    isLast = false
}: TimelineItemProps) {
    return(
        <div className="group flex gap-4">
            <div className="flex flex-col items-center pt-1">
                <span className="flex items-center justify-center size-4">
                    {
                        isOngoing ? (
                            <Dot color="active" size={10} />
                        ) : (
                            <span
                                className="
                                    size-2.5
                                    rounded-full
                                    border-[1px]
                                    border-gray-300/40
                                    transition-all
                                    duration-300
                                    group-hover:bg-gray-300/50
                                    group-hover:shadow-[0_0_8px]
                                    group-hover:shadow-gray-300/40
                                "
                            />
                        )
                    }
                </span>
                <span
                    className={`
                        mt-2
                        w-px
                        flex-1
                        ${isLast ?
                            'bg-linear-to-b from-gray-300/20 to-transparent' :
                            'bg-gray-300/15'
                        }
                    `}
                />
            </div>

            <div className="flex-1 min-w-0 pb-8">
                <div
                    className="
                        flex
                        items-center
                        gap-3
                        mb-3
                        transition-transform
                        duration-300
                        ease-out
                        group-hover:translate-x-1
                    "
                >
                    <CustomText
                        title={timeRange}
                        size="sm"
                        textColor="secondary"
                    />
                    {
                        isOngoing && (
                            <NowBadge />
                        )
                    }
                </div>
                {children}
            </div>
        </div>
    )
}
