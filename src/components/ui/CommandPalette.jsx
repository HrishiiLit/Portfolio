"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import {
  Search,
  ArrowRight,
  Code2,
  FolderGit2,
  Trophy,
  User,
  Mail,
  Copy,
  ExternalLink,
  Sparkles,
  Check,
  Cpu,
  FileText,
} from "lucide-react";
import { profile } from "@/data/profile";

const commands = [
  {
    category: "Navigation",
    id: "nav-resume",
    label: "Open Resume (PDF)",
    description: "Opens resume.pdf in a new tab",
    icon: FileText,
    action: () => {
      window.open(profile.resume || "/assets/resume.pdf", "_blank", "noopener,noreferrer");
    },
  },
  {
    category: "Navigation",
    id: "nav-about",
    label: "About Me",
    description: "Background, education, and development philosophy",
    icon: User,
    action: () => {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    },
  },
  {
    category: "Navigation",
    id: "nav-skills",
    label: "Technical Skills",
    description: "Languages, frontend, backend systems, and contest tools",
    icon: Cpu,
    action: () => {
      document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
    },
  },
  {
    category: "Navigation",
    id: "nav-projects",
    label: "Projects",
    description: "Browse tools, systems, and case studies",
    icon: FolderGit2,
    action: () => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    },
  },
  {
    category: "Navigation",
    id: "nav-achievements",
    label: "ICPC & Achievements",
    description: "ICPC Asia Regional Qualifier and contest accomplishments",
    icon: Trophy,
    action: () => {
      document.getElementById("achievements")?.scrollIntoView({ behavior: "smooth" });
    },
  },
  {
    category: "Navigation",
    id: "nav-leadership",
    label: "Leadership",
    description: "President of Code Club on campus",
    icon: Sparkles,
    action: () => {
      document.getElementById("leadership")?.scrollIntoView({ behavior: "smooth" });
    },
  },
  {
    category: "Navigation",
    id: "nav-cp",
    label: "Competitive Programming",
    description: "Contest practice and verified profiles",
    icon: Code2,
    action: () => {
      document.getElementById("cp")?.scrollIntoView({ behavior: "smooth" });
    },
  },
  {
    category: "Navigation",
    id: "nav-contact",
    label: "Contact",
    description: "Get in touch via GitHub or LinkedIn",
    icon: Mail,
    action: () => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    },
  },
  {
    category: "External Profiles",
    id: "ext-github",
    label: "View GitHub Profile",
    description: "github.com/HrishiiLit — repos, forks & contributions",
    icon: Code2,
    action: () => {
      window.open(profile.github, "_blank", "noopener,noreferrer");
    },
  },
  {
    category: "External Profiles",
    id: "ext-codeforces",
    label: "Verify Codeforces Handle",
    description: "codeforces.com/profile/HrishiiLit (Contest C++)",
    icon: ExternalLink,
    action: () => {
      window.open(profile.codeforces, "_blank", "noopener,noreferrer");
    },
  },
  {
    category: "External Profiles",
    id: "ext-leetcode",
    label: "View LeetCode Profile",
    description: "leetcode.com/u/edwinjarvis2005/ (edwinjarvis2005)",
    icon: ExternalLink,
    action: () => {
      window.open(profile.leetcode, "_blank", "noopener,noreferrer");
    },
  },
  {
    category: "External Profiles",
    id: "ext-x",
    label: "Follow on X (Twitter)",
    description: "x.com/JarVis_5002 (@JarVis_5002)",
    icon: ExternalLink,
    action: () => {
      window.open(profile.x, "_blank", "noopener,noreferrer");
    },
  },
  {
    category: "External Profiles",
    id: "ext-linkedin",
    label: "Open LinkedIn Profile",
    description: "Connect with Hrishikesh Patil",
    icon: ExternalLink,
    action: () => {
      window.open(profile.linkedin, "_blank", "noopener,noreferrer");
    },
  },
  {
    category: "Quick Actions",
    id: "act-email",
    label: "Send Email (Gmail)",
    description: "Compose in Gmail: hrishikeshpatil5002@gmail.com",
    icon: Mail,
    action: () => {
      window.open(
        profile.gmail ||
          `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`,
        "_blank",
        "noopener,noreferrer"
      );
    },
  },
  {
    category: "Quick Actions",
    id: "act-copy-email",
    label: "Copy Email Address",
    description: "hrishikeshpatil5002@gmail.com",
    icon: Copy,
    action: () => {
      if (typeof window !== "undefined") {
        navigator.clipboard.writeText(profile.email);
      }
    },
  },
  {
    category: "Quick Actions",
    id: "act-copy",
    label: "Copy Portfolio URL",
    description: "Copy direct link to clipboard",
    icon: Copy,
    action: () => {
      if (typeof window !== "undefined") {
        navigator.clipboard.writeText(window.location.origin);
      }
    },
  },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const handleOpen = () => {
    setQuery("");
    setSelectedIndex(0);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
  };

  // Listen for Cmd+K / Ctrl+K and custom trigger events
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          handleClose();
        } else {
          handleOpen();
        }
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        handleClose();
      }
    };

    const handleCustomTrigger = () => handleOpen();

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomTrigger);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomTrigger);
    };
  }, [open]);

  // Focus input on open and lock body scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
    return undefined;
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((cmd) => {
      const text = `${cmd.label} ${cmd.description} ${cmd.category}`.toLowerCase();
      return text.includes(q);
    });
  }, [query]);

  const handleSelect = (cmd) => {
    cmd.action();
    if (cmd.id === "act-copy") {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
    handleClose();
  };

  const handleListKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      handleSelect(filtered[selectedIndex]);
    }
  };

  return (
    <>
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[70] flex items-center gap-2 rounded border border-accent/40 bg-ink-panel px-4 py-2.5 font-mono text-xs text-accent-strong shadow-2xl backdrop-blur-md"
        >
          <Check className="h-4 w-4 text-accent" />
          <span>Portfolio URL copied to clipboard</span>
        </div>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24"
        >
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-200"
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-md border border-hairline-strong bg-ink-panel shadow-[0_16px_70px_rgba(0,0,0,0.6)] animate-in fade-in zoom-in-95 duration-150 ease-out">
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-hairline-ink px-4 py-3.5">
              <Search className="h-4 w-4 text-muted-ink" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleListKeyDown}
                placeholder="Type a command or search sections..."
                className="flex-1 bg-transparent font-sans text-sm text-on-ink placeholder:text-muted-ink/60 focus:outline-none"
              />
              <kbd className="hidden rounded border border-hairline-ink bg-surface px-1.5 py-0.5 font-mono text-[0.62rem] text-muted-ink sm:inline-block">
                ESC to close
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-[380px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="p-6 text-center font-mono text-xs text-muted-ink">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((cmd, index) => {
                  const isSelected = index === selectedIndex;
                  const Icon = cmd.icon;

                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => handleSelect(cmd)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex w-full items-center justify-between rounded px-3 py-2.5 text-left transition-colors duration-100 ${
                        isSelected
                          ? "bg-accent/15 text-accent-strong"
                          : "text-muted-ink hover:text-on-ink"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? "text-accent" : "text-muted-ink"
                          }`}
                        />
                        <div>
                          <p
                            className={`text-sm font-medium ${
                              isSelected ? "text-on-ink" : "text-on-ink/90"
                            }`}
                          >
                            {cmd.label}
                          </p>
                          <p className="font-mono text-[0.68rem] text-muted-ink">
                            {cmd.description}
                          </p>
                        </div>
                      </div>
                      {isSelected && (
                        <ArrowRight className="h-3.5 w-3.5 text-accent animate-pulse" />
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer shortcuts hint */}
            <div className="flex items-center justify-between border-t border-hairline-ink bg-surface/40 px-4 py-2 font-mono text-[0.66rem] text-muted-ink">
              <span>
                Navigate <kbd className="text-accent-ink">↑</kbd> <kbd className="text-accent-ink">↓</kbd>
              </span>
              <span>
                Select <kbd className="text-accent-ink">↵</kbd>
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
