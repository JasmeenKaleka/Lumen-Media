"use client";

import dynamic from "next/dynamic";

const EmbeddedStudio = dynamic(
  () => import("@/components/studio/embedded-studio").then((module) => module.EmbeddedStudio),
  { ssr: false }
);

export function StudioLoader() {
  return <EmbeddedStudio />;
}
