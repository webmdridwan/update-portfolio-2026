import { FiTerminal, FiZap } from "react-icons/fi";

const DeveloperTerminal = () => {
  const code = [
    "const developer = {",
    "  role: 'Full-Stack',",
    "  status: 'Open to Full-Stack Roles',",
    "  availability: 'Immediate',",
    "  stack: [",
    "    'React', 'Next.js',",
    "    'TypeScript', 'Node.js'",
    "  ],",
    "  database: 'PostgreSQL',",
    "  orm: 'Prisma'",
    "};",
  ];

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-xl pt-5 sm:pt-6">
      {/* Code Editor Window */}
      <div className="overflow-hidden rounded-md border border-border/70 bg-card/50 shadow-lg backdrop-blur-md transition-shadow duration-300 sm:shadow-xl">
        {/* Editor Header */}
        <div className="flex items-center gap-1 border-b border-border/60 px-3 py-3 sm:gap-2 sm:px-4">
          <span className="size-2.5 rounded-full bg-red-400 sm:size-3" />
          <span className="size-2.5 rounded-full bg-yellow-400 sm:size-3" />
          <span className="size-2.5 rounded-full bg-green-400 sm:size-3" />
          <span className="ml-2 text-[11px] text-muted-foreground sm:text-xs">
            developer.ts
          </span>
        </div>

        {/* Editor Content */}
        <div className="overflow-x-auto px-3 py-3 pb-8 text-[10px] sm:px-5 sm:py-5 sm:pb-10 sm:text-sm sm:leading-7">
          {code.map((line, index) => (
            <div key={index} className="flex gap-1 text-8 sm:gap-5">
              {/* Line Number */}
              <span className="w-5 shrink-0 select-none text-right text-muted-foreground/50">
                {index + 1}
              </span>

              {/* Code Line */}
              <pre className="font-mono text-emerald-500">
                {line}
              </pre>
            </div>
          ))}
        </div>
      </div>

      {/* Availability Status Badge */}
      <div className="absolute right-2 top-1 z-10 flex items-center gap-1.5 rounded-md border border-border/70 bg-card/70 px-2.5 py-1.5 text-[10px] shadow-md backdrop-blur-xl sm:right-0 sm:top-2 sm:gap-2 sm:rounded-0 sm:px-3 sm:py-2 sm:text-xs">
        <FiZap className="text-emerald-500" />
        <span>Full-Stack Ready</span>
      </div>

      {/* Floating Glass Terminal */}
      <div className="relative z-10 -mt-5 -ml-3 w-48 rounded-md border border-border/70 bg-card/60 shadow-xl backdrop-blur-xl sm:ml-0 sm:w-56 lg:-ml-5">
        {/* Terminal Header */}
        <div className="flex items-center gap-1.5 border-b border-border/50 px-3 py-1.5 text-[10px] text-muted-foreground">
          <FiTerminal />
          <span>bash</span>
        </div>

        {/* Terminal Content */}
        <div className="space-y-1 rounded-md px-3 py-2 text-[11px]">
          <p className="flex items-center gap-2">
            <span className="size-1.5 shrink-0 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />
            $ pnpm dev
          </p>

          <p className="text-emerald-500">✓ ready in 1.2s</p>

          <p className="text-muted-foreground">
            → localhost:3000
          </p>
        </div>

      </div>
    </div>
  );
};

export default DeveloperTerminal;