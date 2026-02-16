import { useMemo, useState } from "react";

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const initial: FormState = {
  fullName: "",
  phone: "",
  email: "",
  service: "עיסוי שוודי",
  message: "",
};

const isIsraeliPhone = (value: string) => {
  const v = value.replace(/[^\d+]/g, "");
  return /^(\+972|0)([23489]|5[0-9]|7[2-9])\d{7}$/.test(v);
};

const LeadSection = () => {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorText, setErrorText] = useState<string>("");

  const canSubmit = useMemo(() => {
    if (!form.fullName.trim()) return false;
    if (!isIsraeliPhone(form.phone)) return false;
    return true;
  }, [form.fullName, form.phone]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!canSubmit) {
      setStatus("error");
      setErrorText("נא למלא שם מלא + מספר טלפון תקין.");
      return;
    }

    setStatus("loading");

  try {
    const endpoint = import.meta.env.VITE_LEADS_ENDPOINT as string | undefined;

    if (!endpoint) {
      setStatus("error");
      setErrorText("הטופס לא הוגדר. נא להתקשר ישירות.");
      return;
    }

    const body = {
      _subject: "ליד חדש – נטלי ברדה",
      name: form.fullName,
      email: form.email || "לא צוין",
      phone: form.phone,
      service: form.service,
      message: form.message || "—",
    };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) throw new Error("Bad response");

    setStatus("success");
    setForm(initial);
  } catch {
    setStatus("error");
    setErrorText("לא הצלחתי לשלוח כרגע. נסי שוב או התקשרי אליי.");
  }
  };

  return (
    <section id="lead" className="bg-cream-200/50 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 md:grid-cols-2 md:items-start md:gap-16">
          <div>
            <h2 className="text-3xl font-semibold text-warm-brown md:text-4xl">
              בואי נתאם
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-warm-muted">
              השאירי פרטים ואחזור אלייך. מענה בדרך כלל באותו יום.
            </p>

            <div className="mt-10 rounded-2xl bg-cream-100/80 p-6 text-warm-muted">
              <div className="font-medium text-warm-brown">מה קורה אחרי?</div>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                <li>שיחה קצרה להבנת הצורך</li>
                <li>המלצה על סוג טיפול ומשך</li>
                <li>תיאום שעה נוחה</li>
              </ul>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-2xl bg-cream-50 p-6 shadow-[0_4px_24px_rgba(74,63,53,0.06)] md:p-8"
          >
            <div className="grid gap-5">
              <label className="grid gap-1.5 text-sm">
                <span className="font-medium text-warm-brown">שם מלא *</span>
                <input
                  className="rounded-xl border border-cream-300 bg-white px-4 py-3 text-warm-brown outline-none transition placeholder:text-warm-muted/70 focus:border-warm-accent"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, fullName: e.target.value }))
                  }
                  autoComplete="name"
                />
              </label>

              <label className="grid gap-1.5 text-sm">
                <span className="font-medium text-warm-brown">טלפון *</span>
                <input
                  className="rounded-xl border border-cream-300 bg-white px-4 py-3 text-warm-brown outline-none transition placeholder:text-warm-muted/70 focus:border-warm-accent"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, phone: e.target.value }))
                  }
                  inputMode="tel"
                  autoComplete="tel"
                />
                <span className="text-xs text-warm-muted">
                  לשימוש לתיאום בלבד
                </span>
              </label>

              <label className="grid gap-1.5 text-sm">
                <span className="font-medium text-warm-brown">
                  מייל * 
                </span>
                <input
                  className="rounded-xl border border-cream-300 bg-white px-4 py-3 text-warm-brown outline-none transition placeholder:text-warm-muted/70 focus:border-warm-accent"
                  value={form.email}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, email: e.target.value }))
                  }
                  inputMode="email"
                  autoComplete="email"
                />
              </label>

              <label className="grid gap-1.5 text-sm">
                <span className="font-medium text-warm-brown">סוג טיפול</span>
                <select
                  className="rounded-xl border border-cream-300 bg-white px-4 py-3 text-warm-brown outline-none transition focus:border-warm-accent"
                  value={form.service}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, service: e.target.value }))
                  }
                >
                  <option>עיסוי שוודי</option>
                  <option>עיסוי רקמות עמוק</option>
                  <option>עיסוי ספורטאים</option>
                  <option>עיסוי משולב</option>
                </select>
              </label>

              <label className="grid gap-1.5 text-sm">
                <span className="font-medium text-warm-brown">
                  מה חשוב שאדע?
                </span>
                <textarea
                  className="min-h-24 rounded-xl border border-cream-300 bg-white px-4 py-3 text-warm-brown outline-none transition placeholder:text-warm-muted/70 focus:border-warm-accent"
                  value={form.message}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder="איפה כואב, כמה זמן, מה המטרה מהטיפול…"
                />
              </label>

              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-2 rounded-full bg-warm-accent px-6 py-3 text-base font-medium text-white transition hover:bg-warm-accentHover disabled:opacity-60"
              >
                {status === "loading" ? "שולחת..." : "שליחת פרטים"}
              </button>

              {status === "success" && (
                <div className="rounded-xl bg-emerald-50/80 p-4 text-sm text-emerald-800">
                  הפרטים נשלחו בהצלחה. תודה!
                </div>
              )}

              {status === "error" && (
                <div className="rounded-xl border border-warm-accent/30 bg-warm-accent/5 p-4 text-sm text-warm-accent">
                  {errorText}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LeadSection;
