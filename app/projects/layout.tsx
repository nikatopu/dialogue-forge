import type { Metadata } from "next";

// The projects dashboard and project editor are app surfaces for signed-in
// or local work, not pages worth indexing (same call as /editor).
export const metadata: Metadata = {
  title: "Projects",
  robots: { index: false, follow: true },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
