import { createFileRoute, Link } from "@tanstack/react-router";
import guide from "@/assets/followup-guide.jpeg.asset.json";

export const Route = createFileRoute("/followup-guide")({
  head: () => ({ meta: [
    { title: "شرح متابعتك — الوِرد اليومي" },
    { name: "description", content: "صورة توضح حساب أيام المتابعة ومرات التسجيل والختمات في تطبيق الوِرد اليومي." },
    { property: "og:title", content: "شرح متابعتك — الوِرد اليومي" },
    { property: "og:description", content: "تعرّف على طريقة حساب متابعتك ووردك اليومي." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: FollowupGuide,
});

function FollowupGuide() {
  return <main className="pattern-cream min-h-dvh text-card-foreground" dir="rtl">
    <header className="safe-top sticky top-0 z-10 border-b border-gold/40 bg-background px-4 pb-3">
      <div className="mx-auto flex max-w-3xl items-center gap-4 pt-3">
        <Link to="/" className="inline-flex min-h-11 items-center rounded-full border border-gold/50 bg-primary px-5 text-sm font-bold text-primary-foreground">→ رجوع</Link>
        <h1 className="text-lg font-bold text-primary">شرح متابعتك</h1>
      </div>
    </header>
    <div className="mx-auto max-w-3xl pb-[calc(env(safe-area-inset-bottom)+1rem)]">
      <img src={guide.url} alt="شرح حساب أيام المتابعة ومرات التسجيل والختمات وورد اليوم" width={1200} height={1600} fetchPriority="high" className="block h-auto w-full" />
    </div>
  </main>;
}