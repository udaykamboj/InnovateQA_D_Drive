import { cn } from "@/lib/utils";
import {
  IconUsers,
  IconBulb,
  IconRocket,
  IconBrain,
  IconCode,
  IconNetwork,
  IconTestPipe,
  IconTrophy,
} from "@tabler/icons-react";

const features = [
  {
    title: "Community & Connection",
    description:
      "We bring together QA professionals, engineering leaders, and innovators to share knowledge, build networks, and support one another in advancing the discipline of quality.",
    icon: <IconUsers />,
  },
  {
    title: "Learning & Growth",
    description:
      "Through conferences, workshops, and meetups, we provide hands-on learning opportunities focused on modern testing practices, AI in QA, and practical strategies to elevate your skills and career.",
    icon: <IconBulb />,
  },
  {
    title: "Shaping the Future of Quality",
    description:
      "We help teams and leaders embrace transformation—integrating AI, automation, and lean testing approaches to build high-confidence release pipelines.",
    icon: <IconRocket />,
  },
  {
    title: "AI-Powered Testing",
    description:
      "Discover how artificial intelligence is revolutionizing test automation, defect prediction, and quality analytics to accelerate your delivery pipeline.",
    icon: <IconBrain />,
  },
  {
    title: "Engineering Excellence",
    description:
      "Learn from practitioners who build quality into every stage of the development process, from code reviews to production monitoring.",
    icon: <IconCode />,
  },
  {
    title: "Industry Networking",
    description:
      "Connect with peers from leading tech companies, share experiences, and build relationships that advance your career.",
    icon: <IconNetwork />,
  },
  {
    title: "Hands-On Workshops",
    description:
      "Participate in practical sessions where you'll learn new tools, techniques, and frameworks you can apply immediately.",
    icon: <IconTestPipe />,
  },
  {
    title: "Career Advancement",
    description:
      "Gain insights from industry leaders on how to grow your career, lead teams, and make an impact in quality engineering.",
    icon: <IconTrophy />,
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto max-w-container px-8">
        <div className="mb-8 flex items-end justify-between md:mb-14 lg:mb-16">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">What We Do</h2>
            <p className="max-w-lg text-muted-foreground">Engineering-focused content for quality professionals</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Feature key={feature.title} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature border-border",
        (index === 0 || index === 4) && "lg:border-l border-border",
        index < 4 && "lg:border-b border-border"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-primary">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-muted group-hover/feature:bg-primary transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-foreground">
          {title}
        </span>
      </div>
      <p className="text-sm text-muted-foreground max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};
