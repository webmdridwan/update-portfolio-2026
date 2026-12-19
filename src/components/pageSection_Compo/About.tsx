import Image from "next/image";
import {
  FiCode,
  FiMonitor,
  FiServer,
  FiLayers,
  FiZap,
  FiShield,
} from "react-icons/fi";

const About = () => {
  const expertise = [
    {
      icon: FiMonitor,
      title: "Frontend Development",
      description:
        "Responsive, accessible interfaces built with React, Next.js, TypeScript, and Tailwind CSS.",
    },
    {
      icon: FiServer,
      title: "Backend & Data Systems",
      description:
        "REST APIs, role-based authentication, relational database modeling with PostgreSQL & Prisma, and production-ready workflows.",
    },
  ];

  const principles = [
    {
      icon: FiCode,
      title: "Clean Code",
      description: "Readable, reusable, and maintainable code.",
    },
    {
      icon: FiLayers,
      title: "Scalable Architecture",
      description: "Modular systems designed to grow with product needs.",
    },
    {
      icon: FiShield,
      title: "Security First",
      description: "Safe data handling, validation, and authentication practices.",
    },
    {
      icon: FiZap,
      title: "Performance",
      description: "Fast load times, smooth interactions, and efficient queries.",
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16 md:px-10 lg:py-24">
        {/* Section Heading */}
        <div className="mb-6 space-y-3 sm:mb-7">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-primary" />

            <span className="text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">
              Get to know me
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            About Me<span className="text-primary">.</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid items-stretch gap-7 lg:grid-cols-5 lg:gap-12">
          {/* Left Side - About Information */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-3 lg:gap-6">
            {/* About Introduction */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl lg:text-2xl">
                Building end-to-end web solutions.
              </h3>

              {/* About Description */}
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:leading-7 lg:space-y-4 lg:text-base">
                <p>
                  I&apos;m a{" "}
                  <span className="font-medium text-foreground">
                    Full-Stack JavaScript Developer
                  </span>{" "}
                  focused on building reliable, scalable, and user-centric web
                  applications from UI to database.
                </p>

                <p>
                  Currently available immediately for full-stack roles, I enjoy
                  turning real-world product requirements into clean frontend
                  experiences, well-structured APIs, and maintainable codebases.
                </p>
              </div>
            </div>

            {/* Technical Expertise */}
            <div className="space-y-4 border-t border-border pt-5 sm:space-y-5 sm:pt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground sm:text-sm">
                What I Do
              </h4>

              {expertise.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 sm:gap-4"
                >
                  {/* Expertise Icon */}
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-0 border border-border bg-primary/5 text-primary sm:size-11">
                    <item.icon size={20} />
                  </div>

                  {/* Expertise Information */}
                  <div className="min-w-0 space-y-1">
                    <h5 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h5>

                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm sm:leading-6">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Developer Profile Image */}
          <div className="group relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card lg:col-span-2 lg:aspect-auto lg:min-h-[420px] lg:max-w-none">
            <Image
              src="/profile.png"
              alt="Developer profile"
              fill
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="object-cover object-top transition-[scale] duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Development Approach */}
        <div className="mt-10 space-y-5 border-t border-border pt-8 sm:mt-12 sm:space-y-6 sm:pt-10 lg:mt-16">
          {/* Approach Heading */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              My Development Approach
            </h3>

            <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
              The principles I follow when building applications.
            </p>
          </div>

          {/* Approach Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

            {principles.map((item) => (
              <div
                key={item.title}
                className="group space-y-3 rounded-0 border border-border bg-card/50 p-4 backdrop-blur-md transition-[background-color,border-color,translate] duration-300 ease-out hover:border-primary/30 hover:bg-hover hover:transition-all motion-safe:hover:-translate-y-1 sm:space-y-4 sm:p-5"
              >
                {/* Principle Icon */}
                <div className="flex size-10 items-center justify-center rounded-0 bg-primary/10 text-primary">
                  <item.icon size={20} />
                </div>

                {/* Principle Information */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h4>

                  <p className="text-xs leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

            
          </div>


        </div>
      </div>
    </section>
  );
};

export default About;