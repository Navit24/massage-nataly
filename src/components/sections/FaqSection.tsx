import { useState } from "react";

const faqs = [
  {
    q: "איפה הטיפולים מתקיימים?",
    a: "בקליניקה פרטית בצופים. יש חניה נוחה.",
  },
  {
    q: "כמה זמן נמשך טיפול?",
    a: "בדרך כלל 60 או 90 דקות, לפי הצורך והעדפה.",
  },
  {
    q: "צריך להביא משהו?",
    a: "לא. כל הציוד והמצעים מסופקים.",
  },
  {
    q: "אפשר לבטל?",
    a: "כן. בבקשה להודיע עד 24 שעות מראש.",
  },
];

const FaqSection = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-cream-200/40 py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-5">
        <h2 className="text-3xl font-semibold text-warm-brown md:text-4xl">
          שאלות נפוצות
        </h2>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="overflow-hidden rounded-2xl bg-cream-50">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-right font-medium text-warm-brown transition hover:bg-cream-100/50"
              >
                {f.q}
                <span
                  className={`text-warm-muted transition ${open === i ? "rotate-180" : ""}`}
                >
                  ▼
                </span>
              </button>
              {open === i && (
                <div className="border-t border-cream-200 px-6 py-4 text-warm-muted">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
