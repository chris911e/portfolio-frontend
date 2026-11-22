import Divider from "../components/Divider";
import Accordion from "../components/Accordion/Accordion";
import { experience } from "../constants/locales/experience";
import List from "../components/Accordion/List";
import Tabbed from "../components/Tabbed/Tabbed";
import Mac from "../components/Tabbed/Mac";
import TimelineItem from "../components/Timeline/TimelineItem";
import GradeBar from "../components/Timeline/GradeBar";
import PrimaryTitle from "../components/Titles/PrimaryTitle";
import { useTheme } from "../context/ThemeContext";

export default function Experience() {
    const { theme } = useTheme()

    // ToDo: German
    const englishExperience = experience.en
    const delayStep = 120
    const dividerOrder = englishExperience.career.length + 1
    const educationTitleOrder = dividerOrder + 1
    const footerOrder = educationTitleOrder + englishExperience.education.length + 1

    const ongoingCount = [...englishExperience.career, ...englishExperience.education]
        .filter((item) => item.ongoing).length

    return(
        <Mac link="/">
            <div className="w-full">
                <div>
                    <div
                        className="stagger-in"
                        style={{ animationDelay: "0ms" }}
                    >
                        <PrimaryTitle title="Career" />
                    </div>
                    {
                        englishExperience.career.map((item, index) => (
                            <div
                                key={item.id}
                                className="stagger-in"
                                style={{
                                    animationDelay: `${(index + 1) * delayStep}ms`
                                }}
                            >
                                <TimelineItem
                                    timeRange={item.timeRange}
                                    isOngoing={item.ongoing}
                                    isLast={index === englishExperience.career.length - 1}
                                >
                                    <Accordion
                                        logo={item.logo}
                                        title={item.title}
                                        shortTitle={item.shortTitle}
                                        underTitle={item.underTitle}
                                        description={item.shortDescription}
                                    >
                                        <List list={item.detailedDescription.teams}/>
                                    </Accordion>
                                </TimelineItem>
                            </div>
                        ))
                    }
                </div>
                <div
                    className="stagger-in"
                    style={{ animationDelay: `${dividerOrder * delayStep}ms` }}
                >
                    <Divider className="mb-8" />
                </div>
                <div>
                    <div
                        className="stagger-in"
                        style={{ animationDelay: `${educationTitleOrder * delayStep}ms` }}
                    >
                        <PrimaryTitle title="Education" />
                    </div>
                    {
                        englishExperience.education.map((item, index) => (
                            <div
                                key={item.id}
                                className="stagger-in"
                                style={{
                                    animationDelay: `${(educationTitleOrder + index + 1) * delayStep}ms`
                                }}
                            >
                                <TimelineItem
                                    timeRange={item.timeRange}
                                    isOngoing={item.ongoing}
                                    isLast={index === englishExperience.education.length - 1}
                                >
                                    <Accordion
                                        logo={item.logo}
                                        title={item.title}
                                        shortTitle={item.shortTitle}
                                        underTitle={item.underTitle}
                                        description={item.shortDescription}
                                    >
                                        <Tabbed
                                            padding={3}
                                            margin={3}
                                            rounded="xl"
                                            backgroundColor="secondary"
                                        >
                                            <GradeBar
                                                grade={item.detailedDescription.grade}
                                                completed={item.detailedDescription.completed}
                                            />
                                        </Tabbed>
                                        <List list={item.detailedDescription.info} />
                                    </Accordion>
                                </TimelineItem>
                            </div>
                        ))
                    }
                </div>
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
                    style={{ animationDelay: `${footerOrder * delayStep}ms` }}
                >
                    <span>
                        {englishExperience.career.length} roles · {englishExperience.education.length} schools · {ongoingCount} ongoing
                    </span>
                    <span className="hidden md:inline">click an entry to expand</span>
                </div>
            </div>
        </Mac>
    )
}
