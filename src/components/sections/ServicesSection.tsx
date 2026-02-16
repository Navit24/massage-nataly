const services = [
  {
    name: "עיסוי שוודי",
    desc: "רגוע ומרגיע, מתאים להפחתת סטרס ולזרימה.",
  },
  {
    name: "עיסוי רקמות עמוק",
    desc: "לכאבים כרוניים, מתחים ושרירים תפוסים.",
  },
  {
    name: "עיסוי ספורטאים",
    desc: "לפני ואחרי אימון, התאוששות ושיפור תנועתיות.",
  },
  {
    name: "עיסוי משולב",
    desc: "שילוב טכניקות בהתאם לצורך שלך.",
  },
];

const ServicesSection = () => (
  <section className="bg-cream-200/40 py-20 md:py-28">
    <div className="mx-auto max-w-4xl px-5">
      <h2 className="text-3xl font-semibold text-warm-brown md:text-4xl">
        סוגי טיפול
      </h2>
      <p className="mt-4 max-w-lg text-lg text-warm-muted">
        כל הטיפולים במשך 60–90 דקות, בהתאמה אישית.
      </p>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {services.map((s, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 rounded-2xl bg-cream-50 p-6"
          >
            <div className="font-medium text-warm-brown">{s.name}</div>
            <p className="text-sm text-warm-muted leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
