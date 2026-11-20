import type { Metadata } from "next";
import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = {
  title: "お問い合わせ | Hiroyuki Ogino",
  description: "荻野弘之へのお問い合わせ。準備中です。",
};

export default function ContactPage() {
  return <PagePlaceholder title="お問い合わせ" />;
}
