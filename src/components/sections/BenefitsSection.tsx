const benefits = [
  {
    title: "התאמה אישית",
    text: "כל טיפול מותאם לצורך שלך – כאבים, סטרס או רגיעה.",
  },
  {
    title: "אווירה רגועה",
    text: "מקום שקט, מוזיקה רכה, ריח נעים.",
  },
  {
    title: "ידיים מקצועיות",
    text: "הכשרה מקצועית וניסיון בתחום.",
  },
];

const BenefitsSection = () => (
  <section className="py-20 md:py-28">
    <div className="mx-auto max-w-4xl px-5">
      <h2 className="text-3xl font-semibold text-warm-brown md:text-4xl">
        למה אצלי?
      </h2>
      <p className="mt-4 max-w-lg text-lg text-warm-muted">
        כי לכל אחת מגיע רגע לעצור, לנשום, ולתת לגוף לנוח.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
        {benefits.map((b, i) => (
          <div key={i} className="rounded-2xl bg-cream-100/60 p-6">
            <div className="text-lg font-medium text-warm-brown">{b.title}</div>
            <p className="mt-2 text-warm-muted leading-relaxed">{b.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
