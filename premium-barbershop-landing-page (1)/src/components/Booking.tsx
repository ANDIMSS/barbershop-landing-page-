import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { HOURS, SERVICES, WHATSAPP } from "../data";
import { EASE, Reveal } from "./ui";
import { cn } from "../utils/cn";

const TIMES = ["09:00", "10:30", "12:00", "14:00", "16:30", "18:00", "19:30"];

const inputCls =
  "w-full rounded-2xl border border-white/12 bg-pine-850/80 px-4.5 py-3.5 text-[15px] text-porcelain placeholder:text-porcelain/35 transition-all duration-300 focus:border-gold-400/70 focus:bg-pine-850 focus:outline-none focus:ring-2 focus:ring-gold-500/25";

export default function Booking() {
  const [time, setTime] = useState(TIMES[4]);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="agendar" className="relative overflow-hidden py-24 lg:py-32">
      {/* fundo ambiente */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(56% 46% at 50% 0%, rgba(201,162,92,0.18), transparent 70%), radial-gradient(40% 36% at 6% 96%, rgba(40,73,58,0.4), transparent 70%), radial-gradient(34% 30% at 96% 88%, rgba(192,111,60,0.14), transparent 70%)",
        }}
      />
      {/* faixa de poste decorativa */}
      <div
        className="pole absolute inset-y-0 left-5 hidden w-2.5 opacity-70 lg:block xl:left-14"
        aria-hidden="true"
      />
      <div
        className="pole absolute inset-y-0 right-5 hidden w-2.5 opacity-70 lg:block xl:right-14"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-400">
              Agende em menos de um minuto
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance text-porcelain sm:text-5xl lg:text-6xl">
              Sua cadeira está{" "}
              <em className="text-gold-grad not-italic">esperando por você</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-porcelain/65">
              Preencha abaixo e confirmamos pelo WhatsApp em até 5 minutos. Sem cadastro, sem
              aplicativo, sem complicação.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Formulário */}
          <Reveal className="lg:col-span-7">
            <div className="glass relative rounded-[2rem] p-7 shadow-[0_50px_100px_-50px_rgba(0,0,0,0.9)] sm:p-9">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="ok"
                    className="flex min-h-[430px] flex-col items-center justify-center py-10 text-center"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    role="status"
                  >
                    <motion.span
                      className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-gold-300 via-gold-500 to-gold-600 shadow-[0_20px_50px_-12px_rgba(201,162,92,0.8)]"
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
                    >
                      <CheckCircle2 className="h-9 w-9 text-pine-950" aria-hidden="true" />
                    </motion.span>
                    <h3 className="mt-7 font-display text-3xl font-semibold text-porcelain">
                      Pedido recebido!
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-porcelain/65">
                      Em instantes você recebe a confirmação pelo WhatsApp. Se preferir adiantar,
                      é só chamar a gente agora mesmo.
                    </p>
                    <a
                      href="https://wa.me/5511988112216"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-sheen mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 px-7 py-4 text-sm font-bold text-pine-950 transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      Falar agora no WhatsApp
                    </a>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    noValidate={false}
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="bk-nome" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-porcelain/60">
                          Seu nome
                        </label>
                        <input id="bk-nome" name="nome" required placeholder="Como te chamamos?" className={inputCls} />
                      </div>
                      <div>
                        <label htmlFor="bk-zap" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-porcelain/60">
                          WhatsApp
                        </label>
                        <input id="bk-zap" name="whatsapp" type="tel" required placeholder="(11) 9…" className={inputCls} />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="bk-servico" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-porcelain/60">
                          Serviço
                        </label>
                        <select id="bk-servico" name="servico" required defaultValue="" className={inputCls}>
                          <option value="" disabled>
                            Escolha o serviço
                          </option>
                          {SERVICES.map((s) => (
                            <option key={s.name} value={s.name}>
                              {s.name} — {s.price}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="bk-data" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-porcelain/60">
                          Data
                        </label>
                        <input id="bk-data" name="data" type="date" required className={cn(inputCls, "[color-scheme:dark]")} />
                      </div>
                      <div>
                        <label htmlFor="bk-nome-cadeira" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-porcelain/60">
                          Barbeiro preferido <span className="normal-case tracking-normal text-porcelain/40">(opcional)</span>
                        </label>
                        <input id="bk-nome-cadeira" name="barbeiro" placeholder="Deixe em branco para o próximo livre" className={inputCls} />
                      </div>
                    </div>

                    <fieldset className="mt-6">
                      <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-porcelain/60">
                        Horário de hoje
                      </legend>
                      <div className="flex flex-wrap gap-2.5">
                        {TIMES.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTime(t)}
                            aria-pressed={time === t}
                            className={cn(
                              "rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300",
                              time === t
                                ? "border-gold-400 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 text-pine-950 shadow-[0_10px_26px_-10px_rgba(201,162,92,0.9)]"
                                : "border-white/12 text-porcelain/70 hover:border-gold-400/50 hover:text-gold-200"
                            )}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <button
                      type="submit"
                      className="btn-sheen mt-8 w-full rounded-full bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600 px-7 py-4.5 text-base font-bold text-pine-950 shadow-[0_20px_50px_-14px_rgba(201,162,92,0.8)] transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      Confirmar agendamento — {time}
                    </button>
                    <p className="mt-4 text-center text-xs text-porcelain/45">
                      Ao confirmar, você concorda em receber a confirmação pelo WhatsApp. Sem spam,
                      prometido.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Informações da unidade */}
          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="flex h-full flex-col gap-5">
              <div className="glass rounded-[2rem] p-7">
                <h3 className="flex items-center gap-3 font-display text-2xl font-semibold text-porcelain">
                  <MapPin className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  Unidade Moema
                </h3>
                <p className="mt-3 leading-relaxed text-porcelain/70">
                  Rua Gaivota, 1216 — Moema
                  <br />
                  São Paulo/SP · a 5 min do metrô Moema
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm text-porcelain/60">
                  <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  {WHATSAPP} · clube@devclub.com.br
                </p>
              </div>

              <div className="glass rounded-[2rem] p-7">
                <h3 className="flex items-center gap-3 font-display text-2xl font-semibold text-porcelain">
                  <Clock className="h-5 w-5 text-gold-400" aria-hidden="true" />
                  Horários
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {HOURS.map((h) => (
                    <li key={h.d} className="flex items-baseline gap-3 text-sm">
                      <span className="text-porcelain/60">{h.d}</span>
                      <span className="leader" aria-hidden="true" />
                      <span className="font-semibold text-porcelain">{h.h}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Recepção respondendo agora
                </p>
              </div>

              <div className="glass flex flex-1 flex-col justify-center rounded-[2rem] p-7">
                <CalendarCheck className="h-6 w-6 text-gold-400" aria-hidden="true" />
                <p className="mt-3 font-display text-xl font-semibold text-porcelain">
                  Remarcação gratuita até 2h antes
                </p>
                <p className="mt-2 text-sm leading-relaxed text-porcelain/60">
                  Imprevistos acontecem. Remarque em um toque pelo WhatsApp, sem multa e sem
                  constrangimento.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
