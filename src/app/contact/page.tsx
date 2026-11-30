import type { Metadata } from "next";
import Card from "@/components/Card";
import { CameraIcon, MailIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact CareerStack by email at max@careerstack.us or on Instagram @career_stack.",
};

const channels = [
  {
    title: "Email",
    line: "Questions, feedback, or ideas for a project or dataset — email is the fastest way to reach CareerStack.",
    detail: "max@careerstack.us",
    href: "mailto:max@careerstack.us",
    action: "Write an email",
    icon: <MailIcon className="h-7 w-7" />,
    external: false,
  },
  {
    title: "Instagram",
    line: "Launch updates, the Founding 100 announcement, and behind-the-scenes build posts.",
    detail: "@career_stack",
    href: "https://www.instagram.com/career_stack/",
    action: "Open Instagram",
    icon: <CameraIcon className="h-7 w-7" />,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <p className="text-sm font-bold tracking-[0.18em] text-cs-blue uppercase">
        Contact
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-cs-navy">
        Talk to CareerStack
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cs-gray-dark/75">
        CareerStack is a small, student-built project — messages go straight
        to the founder, and every one gets read. Rutgers students and student
        organizations: partnership and pilot ideas are welcome by email.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {channels.map((channel) => (
          <Card key={channel.title} className="flex h-full flex-col p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cs-light text-cs-blue">
              {channel.icon}
            </span>
            <h2 className="mt-4 text-xl font-bold text-cs-navy">
              {channel.title}
            </h2>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-cs-gray-dark/70">
              {channel.line}
            </p>
            <p className="mt-4 font-semibold text-cs-navy">{channel.detail}</p>
            <a
              href={channel.href}
              {...(channel.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="mt-2 inline-flex font-semibold text-cs-blue transition-colors hover:text-cs-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-blue"
            >
              {channel.action} →
            </a>
          </Card>
        ))}
      </div>

      <p className="mt-8 text-sm leading-relaxed text-cs-gray-dark/60">
        There&rsquo;s no contact form on purpose: until accounts launch, email
        and Instagram are the real channels, and we&rsquo;d rather link you
        to those than show a form that goes nowhere.
      </p>
    </div>
  );
}
