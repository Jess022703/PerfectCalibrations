// Internal design-system reference — not part of the public site navigation.
// Keep this page's content in sync with docs/design-system.md.
import type { Metadata } from "next";
import StyleGuideContent from "./StyleGuideContent";

export const metadata: Metadata = {
  title: "Design System | Perfect Calibrations Inc.",
  robots: { index: false, follow: false },
};

export default function StyleGuidePage() {
  return <StyleGuideContent />;
}
