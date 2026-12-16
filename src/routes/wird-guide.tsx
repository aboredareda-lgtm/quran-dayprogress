import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, ChartNoAxesColumnIncreasing, BookOpen, Hourglass, Leaf } from "lucide-react";

export const Route = createFileRoute("/wird-guide")({
  head: () => ({ meta: [
    { title: "شرح وردك اليوم — الوِرد اليومي" },
    { name: "description", content: "تعرّف على وظيفة وردك اليوم وشريط الإنجاز وتقدمك في المصحف والوقت المتبقي للختمة." },
    { property: "og:title", content: "شرح وردك اليوم — الوِرد اليومي" },
    { property: "og:description", content: "شرح مبسّط لمتابعة الورد اليومي دون أرقام." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: WirdGuide,
});

const explanations = [
  { title: "وردك اليوم", icon: Target, text: "يوضح مقدار قراءتك المسجّلة اليوم مقارنة بهدفك اليومي." },
  { title: "شريط الورد", icon: ChartNoAxesColumnIncreasing, text: "يوضح مدى إنجاز هدفك اليومي، ويمتلئ عند بلوغه أو تجاوزه." },
  { title: "تقدّمك في المصحف", icon: BookOpen, text: "يوضح مقدار ما وصلت إليه من القرآن في الختمة الحالية، حسب آخر موضع حفظته." },
  { title: "الوقت المتبقي للختمة", icon: Hourglass, text: "يقدّر المدة اللازمة لإكمال القرآن إذا واصلت القراءة وفق هدفك اليومي." },
];

function WirdGuide() {
  return <main className="pattern-cream min-h-dvh text-card-foreground" dir="rtl">
    <header className="safe-top sticky top-0 z-10 border-b border-gold/40 bg-background px-4 pb-3">
      <div className="mx-auto flex max-w-2xl items-center gap-4 pt-3">
        <Link to="/" className="inline-flex min-h-11 items-center rounded-full border border-gold/50 bg-primary px-5 text-sm font-bold text-primary-foreground">→ رجوع</Link>
        <span className="font-bold text-primary">الوِرد اليومي</span>
      </div>
    </header>
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
      <div className="rounded-3xl border border-gold bg-gradient-calm px-5 py-6 text-center text-primary-foreground shadow-sm">
        <Target aria-hidden="true" className="mx-auto mb-3 h-10 w-10 text-gold-soft" />
        <h1 className="font-display text-3xl font-bold text-gold-soft">شرح وردك اليوم</h1>
        <p className="mt-2 text-sm leading-7">خطوة بخطوة، تابع وردك واقترب من إتمام ختمتك</p>
      </div>
      {explanations.map(({ title, icon: Icon, text }) => <section key={title} className="rounded-3xl border border-gold/50 bg-card p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/50 bg-secondary text-primary"><Icon aria-hidden="true" className="h-6 w-6" /></span>
          <h2 className="text-lg font-bold text-primary">{title}</h2>
        </div>
        <p className="mt-3 text-base leading-8">{text}</p>
      </section>)}
      <aside className="rounded-3xl border border-gold/50 bg-secondary p-5 text-secondary-foreground">
        <h2 className="flex items-center gap-2 font-bold"><Leaf aria-hidden="true" className="h-5 w-5 text-primary" />تذكّر</h2>
        <p className="mt-2 text-sm leading-7">كل ذلك يعتمد على مواضع القراءة التي تحفظها، وليس على مدة فتح المصحف.</p>
      </aside>
    </div>
  </main>;
}