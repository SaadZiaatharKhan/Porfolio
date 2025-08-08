import { CometCard } from "@/components/ui/comet-card";
import { Timeline, Text } from "@mantine/core";
import {
  IconGitBranch,
  IconGitPullRequest,
  IconGitCommit,
  IconMessageDots,
  IconTrophy,
  IconBriefcase,
  IconCode,
  IconCalendarClock,
} from "@tabler/icons-react";

export function Achievements() {
  return (
    <CometCard>
      <button
        type="button"
        className="my-10 flex md:w-[640px] w-full cursor-pointer flex-col items-stretch rounded-[16px] border-0 bg-[#FFFF00] p-2 md:my-20 md:p-4"
        aria-label="View invite F7RA"
        style={{
          transformStyle: "preserve-3d",
          transform: "none",
          opacity: 1,
        }}
      >
        <div className="mx-2">
          <Timeline active={3} bulletSize={24} lineWidth={2}>
            <Timeline.Item
              bullet={<IconTrophy size={12} />}
              title="Finalist in 7x Hackathons"
            >
              <Text c="dimmed" size="sm" >
                Finalist in 7 major hackathons; winner in several college-level
                events
              </Text>
              <Text size="xs" mt={4}>
                2 hours ago
              </Text>
            </Timeline.Item>

            <Timeline.Item
              bullet={<IconBriefcase size={12} />}
              title="Grew Startups and Freelanced"
            >
              <Text c="dimmed" size="sm">
                Assisted startups in scaling while delivering freelance projects
                across domains
              </Text>
              <Text size="xs" mt={4}>
                52 minutes ago
              </Text>
            </Timeline.Item>

            <Timeline.Item
              title="Competed in Coding Contests"
              bullet={<IconCode size={12} />}
              lineVariant="dashed"
            >
              <Text c="dimmed" size="sm">
                Engaged in diverse coding challenges, showcasing problem-solving
                skills and adaptability
              </Text>
              <Text size="xs" mt={4}>
                34 minutes ago
              </Text>
            </Timeline.Item>

            <Timeline.Item
              title="Attended Tech Meetups and Events"
              bullet={<IconCalendarClock size={12} />}
            >
              <Text c="dimmed" size="sm">
                <Text variant="link" component="span" inherit>
                  Participated in industry meetups and expert-led tech sessions.
                </Text>
              </Text>
              <Text size="xs" mt={4}>
                12 minutes ago
              </Text>
            </Timeline.Item>
          </Timeline>
        </div>
      </button>
    </CometCard>
  );
}
