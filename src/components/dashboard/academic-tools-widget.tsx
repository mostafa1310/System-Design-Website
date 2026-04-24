"use client";

import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const tools = [
  {
    name: "Microsoft Word",
    description: "Documents & Reports",
    icon: "W",
    color: "from-blue-600 to-blue-500",
    url: "https://www.office.com/launch/word",
  },
  {
    name: "Microsoft Excel",
    description: "Spreadsheets & Data",
    icon: "X",
    color: "from-green-600 to-green-500",
    url: "https://www.office.com/launch/excel",
  },
  {
    name: "Microsoft PowerPoint",
    description: "Presentations",
    icon: "P",
    color: "from-orange-600 to-orange-500",
    url: "https://www.office.com/launch/powerpoint",
  },
  {
    name: "Microsoft Teams",
    description: "Communication & Meetings",
    icon: "T",
    color: "from-purple-600 to-purple-500",
    url: "https://teams.microsoft.com",
  },
  {
    name: "University Library",
    description: "Research & Resources",
    icon: "L",
    color: "from-amber-600 to-amber-500",
    url: "#",
  },
  {
    name: "Student Email",
    description: "Outlook Web App",
    icon: "M",
    color: "from-cyan-600 to-cyan-500",
    url: "https://outlook.office.com",
  },
];

export default function AcademicToolsWidget() {
  return (
    <div className="rounded-2xl border border-card-border bg-card p-6 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-badge-yellow">
          <span className="text-sm font-bold text-warning">365</span>
        </div>
        <h3 className="text-sm font-semibold text-foreground">
          Academic Tools
        </h3>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {tools.map((tool) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2 rounded-xl border border-card-border bg-background/50 p-4 text-center transition-all duration-200 hover:border-primary/20 hover:bg-card-hover hover:shadow-md hover:-translate-y-0.5"
          >
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br text-white text-sm font-bold shadow-lg transition-transform duration-200 group-hover:scale-110",
                tool.color
              )}
            >
              {tool.icon}
            </div>
            <div>
              <p className="text-xs font-medium text-foreground">{tool.name}</p>
              <p className="text-[10px] text-muted-foreground">
                {tool.description}
              </p>
            </div>
            <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </a>
        ))}
      </div>
    </div>
  );
}
