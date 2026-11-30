import Image from "next/image";
import {
  FiCode,
  FiMonitor,
  FiServer,
  FiDatabase,
  FiLayers,
  FiZap,
  FiShield,
  FiCloud,
} from "react-icons/fi";

const About = () => {
  const expertise = [
    {
    icon: FiMonitor,
    title: "Frontend Development",
    description:
      "Responsive and user-friendly interfaces with React, Next.js and Tailwind CSS.",
  },
  {
    icon: FiServer,
    title: "Backend Development",
    description:
      "REST APIs, authentication, databases and learning deployment workflows.",
  },
  ];

  const principles = [
    {
      icon: FiCode,
      title: "Clean Code",
      description: "Readable, reusable and maintainable code.",
    },
    {
      icon: FiLayers,
      title: "Scalable Architecture",
      description: "Structured applications built for future growth.",
    },
    {
      icon: FiShield,
      title: "Security First",
      description: "Secure authentication and development practices.",
    },
    {
      icon: FiZap,
      title: "Performance",
      description: "Fast, responsive and efficient user experiences.",
    },
    
  ];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 md:px-10 lg:py-24">
        {/* Section Heading */}
        <div className="mb-7 space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-primary" />

            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Get to know me
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            About Me<span className="text-primary">.</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid items-stretch gap-8 lg:grid-cols-5 lg:gap-12">
          {/* Left Side - About Information */}
          <div className="flex flex-col space-y-4 lg:col-span-3">

            <h3 className="text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
              Turning ideas into solutions.
            </h3>

            {/* About Description */}
            <div className="space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">
              <p>
                I&apos;m a Full-Stack JavaScript Developer focused on building
                modern, scalable and user-friendly web applications.
              </p>

              <p>
                I enjoy working across the entire development process, from
                designing responsive frontend interfaces to developing backend
                APIs, authentication systems and database solutions.
              </p>

              <p>
                My goal is not only to make applications work, but also to
                understand how they work, solve real problems and build software
                that is easy to maintain and improve.
              </p>
            </div>

            {/* Technical Expertise */}
            <div className="space-y-5 border-t border-border pt-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                What I Do
              </h4>

              {expertise.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-primary/5 text-primary">
                    <item.icon size={20} />
                  </div>

                  <div className="space-y-1">
                    <h5 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h5>

                    <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
          </div>

          {/* Right Side - Developer Profile Image */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card lg:col-span-2 lg:aspect-auto lg:max-w-none">
            <Image
              src="/images/about.jpg"
              alt="Developer profile"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Development Approach */}
        <div className="mt-12 space-y-6 border-t border-border pt-10 lg:mt-16">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">
              My Development Approach
            </h3>

            <p className="text-sm leading-6 text-muted-foreground">
              The principles I follow when building applications.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => (
              <div
                key={item.title}
                className="space-y-4 rounded-xl border border-border bg-card/50 p-5 backdrop-blur-md transition-colors hover:bg-hover"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon size={20} />
                </div>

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
