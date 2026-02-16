const HeroSection = () => {
  const scrollToLead = () => {
    document.getElementById("lead")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative">
      <div className="mx-auto max-w-4xl px-5 pt-24 pb-20 md:pt-32 md:pb-28">
        <h1 className="text-4xl font-semibold leading-tight text-warm-brown md:text-5xl md:leading-tight">
          שעה אחת
          <br />
          רק בשבילך
        </h1>

        <p className="mt-6 max-w-md text-lg leading-relaxed text-warm-muted">
          עיסוי מקצועי באווירה רגועה. מקום שקט, ידיים מקצועיות. השאירי פרטים
          ואחזור אלייך.
        </p>

        <button
          onClick={scrollToLead}
          className="mt-8 rounded-full bg-warm-accent px-7 py-3 text-base font-medium text-white transition hover:bg-warm-accentHover"
        >
          בואי נתאם
        </button>

        {/* תמונה/placeholder – אופציונלי */}
        <div className="mt-16 aspect-[16/10] max-w-2xl overflow-hidden rounded-2xl bg-cream-300/50" />
      </div>
    </section>
  );
};

export default HeroSection;
