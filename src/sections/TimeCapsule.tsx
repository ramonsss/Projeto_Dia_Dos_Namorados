import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Hourglass } from "lucide-react";
import {
  differenceInDays,
  differenceInYears,
  differenceInMonths,
} from "date-fns";
import { content } from "../data/content";

export default function TimeCapsule() {
  const [years, setYears] = useState(0);
  const [months, setMonths] = useState(0);
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const start = new Date(content.startDate);

    const interval = setInterval(() => {
      const now = new Date();

      const diff = now.getTime() - start.getTime();

      const y = differenceInYears(now, start);
      setYears(y);

      const m = differenceInMonths(now, start) % 12;
      setMonths(m);

      setDays(differenceInDays(now, start));

      const totalSeconds = Math.floor(diff / 1000);

      const currentHours = Math.floor(
        (totalSeconds % (60 * 60 * 24)) / (60 * 60),
      );

      const currentMinutes = Math.floor((totalSeconds % (60 * 60)) / 60);

      const currentSeconds = totalSeconds % 60;

      setHours(currentHours);
      setMinutes(currentMinutes);
      setSeconds(currentSeconds);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="section-time" className="py-24 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-16">
          <Hourglass className="w-12 h-12 mx-auto text-rose-300 mb-4 animate-pulse" />
          <h2 className="text-5xl font-serif text-center mb-4">
            Todo esse tempo...
          </h2>

          <p className="text-center text-slate-600 mb-16">
            Cada segundo ao seu lado valeu a pena ❤️
          </p>
          <p className="text-slate-600">Cada segundo ao seu lado conta.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mb-16"
        >
          <div className="bg-white rounded-[40px] shadow-xl border border-rose-100 p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 2px 2px, #f43f5e 1px, transparent 0)",
                  backgroundSize: "30px 30px",
                }}
              />
            </div>

            <div className="relative z-10">
              <div className="text-5xl mb-6">❤️</div>

              <h3 className="text-4xl md:text-5xl font-bold text-rose-500">
                {years} anos
              </h3>

              <p className="text-xl text-slate-600 mt-2">e {months} meses</p>

              <div className="w-24 h-[2px] bg-rose-200 mx-auto my-8" />

              <p className="text-6xl md:text-7xl font-bold text-slate-800">
                {days}
              </p>

              <p className="uppercase tracking-[0.3em] text-slate-500 mt-2">
                dias ao seu lado
              </p>

              <div className="w-24 h-[2px] bg-rose-200 mx-auto my-8" />

              <p className="text-2xl text-rose-500 font-semibold">∞ memórias</p>

              <p className="mt-8 text-slate-600 italic text-lg">
                E eu escolheria viver tudo novamente.
              </p>

              <div className="mt-10 bg-rose-50 rounded-2xl p-4 inline-block">
                <span className="text-rose-500 font-bold text-lg">
                  {hours.toString().padStart(2, "0")}h :{" "}
                  {minutes.toString().padStart(2, "0")}m :{" "}
                  {seconds.toString().padStart(2, "0")}s
                </span>

                <p className="text-xs text-slate-500 mt-1">
                  e aumentando a cada segundo ❤️
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-8 md:p-12 bg-gradient-to-br from-rose-400 to-rose-600 rounded-3xl text-white shadow-xl relative overflow-hidden"
        >
          <div
            className="absolute top-0 left-0 w-full h-full opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          ></div>
          <h3 className="text-2xl font-serif relative z-10 mb-4">
            Mensagem para o futuro
          </h3>
          <p className="font-light italic text-rose-50 relative z-10 text-lg md:text-xl">
            Quando abrirmos esta página daqui a alguns anos, quero que saiba que
            eu te amei ontem, te amo hoje, e vou te amar amanhã,
            independentemente de onde a vida nos leve.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function NumberBox({
  label,
  value,
  isHighlight = false,
}: {
  label: string;
  value: number;
  isHighlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl flex flex-col items-center justify-center p-6 border shadow-sm transition-all duration-300 hover:-translate-y-1 ${isHighlight ? "bg-rose-500 border-rose-600 text-white shadow-rose-200" : "bg-white border-rose-100 text-slate-800"}`}
    >
      <motion.span
        key={value}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`text-4xl md:text-5xl font-bold mb-1 ${isHighlight ? "text-white" : "text-rose-500"}`}
      >
        {value}
      </motion.span>
      <span
        className={`text-xs md:text-sm font-medium uppercase tracking-wider ${isHighlight ? "text-rose-100" : "text-slate-500"}`}
      >
        {label}
      </span>
    </div>
  );
}
