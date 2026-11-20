import type { Metadata } from "next";
import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = {
  title: "About | Hiroyuki Ogino",
  description: "UIエンジニア 荻野弘之の自己紹介。準備中です。",
};

export default function AboutPage() {
  return <PagePlaceholder title="About" />;
}
