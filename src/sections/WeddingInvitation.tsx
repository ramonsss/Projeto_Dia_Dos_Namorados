import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Heart, Calendar, MapPin, Sparkles } from "lucide-react";

export default function WeddingInvitation() {
  const [accepted, setAccepted] = useState(false);

  // Data para amanhã às 19h
  const targetDate = new Date("2026-06-12T19:00:00");

  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        setTimeLeft("Chegou a hora ❤️");
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft(days > 0 ? `${days} dias ${hours}h ${minutes}m ${seconds}s` : `${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="section-wedding" className="min-h-screen py-20 px-6 bg-gradient-to-b from-pink-100 to-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-lg text-pink-500 uppercase tracking-widest">
            Convite Especial
          </p>

          <h3 className="text-5xl font-bold mt-4 text-pink-600">{timeLeft}</h3>

          <p className="mt-3 text-xl">para o nosso encontro ❤️</p>
        </div>

        {/* Cabeçalho */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <Heart className="mx-auto text-red-500 mb-4" size={50} />

          <h2 className="text-5xl font-bold mb-6">Convite Oficial</h2>

          <p className="text-xl leading-relaxed">
            Após 4 anos e 9 meses...
            <br />
            incontáveis risadas,
            <br />
            milhares de mensagens,
            <br />
            alguns desafios superados,
            <br />e a conquista da nossa casinha...
          </p>

          <p className="mt-8 text-2xl font-semibold">
            Tenho a honra de convidar
            <br />
            <span className="text-pink-600">Sâmia Natiely</span>
            <br />
            para um evento extremamente importante.
          </p>
        </motion.div>

        {/* Informações */}
        <motion.div
          className="mt-24 bg-white rounded-3xl p-8 shadow-xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h3 className="text-3xl font-bold text-center mb-8">
            Informações do Evento
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <Calendar className="mx-auto mb-3" />
              <p className="font-bold">Data</p>
              <p>Amanhã, 12/06/2026 às 19h</p>
            </div>

            <div className="text-center">
              <MapPin className="mx-auto mb-3" />
              <p className="font-bold">Local</p>
              <p>Sideral</p>
            </div>

            <div className="text-center">
              <Sparkles className="mx-auto mb-3" />
              <p className="font-bold">Traje</p>
              <p>Estar linda (já cumprido)</p>
            </div>
          </div>
        </motion.div>

        {/* Plot Twist */}
        <motion.div
          className="mt-28 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h3 className="text-4xl font-bold">Talvez você esteja pensando...</h3>

          <p className="text-2xl mt-8">
            "Meu Deus Ramon... ele vai me pedir em casamento?"
          </p>

          <p className="text-4xl text-pink-600 font-bold mt-12">
            Talvez ainda seja cedo para isso...
          </p>

          <p className="mt-10 text-xl max-w-3xl mx-auto leading-relaxed">
            Mas se existe alguém que eu imagino ao meu lado quando penso no
            futuro...
            <br />
            <br />é você.
          </p>

          <p className="mt-12 text-2xl">Então por enquanto...</p>

          <p className="text-5xl font-bold text-pink-600 mt-4">
            aceita tomar um Guaraná comigo amanhã? 🥤❤️
          </p>
        </motion.div>

        {/* Convite Principal */}
        <motion.div
          className="mt-20 bg-pink-500 text-white rounded-[40px] p-10 shadow-2xl"
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
        >
          <h2 className="text-center text-5xl font-bold mb-8">
            🥤 CONVITE OFICIAL 🥤
          </h2>

          <p className="text-center text-2xl leading-relaxed">
            Você está oficialmente convidada para tomar um Guaraná comigo.
          </p>

          <div className="mt-10 grid md:grid-cols-2 gap-4 text-lg">
            <div>✅ Risadas</div>
            <div>✅ Abraços</div>
            <div>✅ Beijos</div>
            <div>✅ Fotos</div>
            <div>✅ Fofocas</div>
            <div>✅ Sonhos para o futuro</div>
            <div>✅ Planejamento da nossa vida</div>
            <div>✅ Muito amor</div>
          </div>
        </motion.div>

        {/* Assinatura */}
        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <p className="text-xl">Atenciosamente,</p>

          <p className="mt-4 text-3xl font-bold">Seu futuro marido</p>

          <p className="mt-2 text-pink-600 text-2xl">Ramon Silva de Souza</p>
        </motion.div>

        {/* Botão no final do convite */}
        <div className="text-center mt-16 mb-24">
          <button
            onClick={() => setAccepted(true)}
            className="bg-pink-600 hover:bg-pink-700 text-white px-10 py-5 rounded-full text-xl font-bold transition shadow-xl"
          >
            Confirmar Presença no Melhor Encontro da Minha Vida ❤️
          </button>
        </div>

        {/* Divisória para o restante */}
        <div className="pt-24 border-t border-pink-200 mt-12">

          <motion.div
            className="max-w-4xl mx-auto text-center pb-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <h2 className="text-4xl font-bold mb-8 text-pink-600">
              Uma Última Coisa...
            </h2>

            <p className="text-xl leading-relaxed">
              Sâmia,
              <br />
              <br />
              Eu não sei exatamente o que o futuro reserva.
              <br />
              <br />
              Mas sei que quero descobrir cada pedacinho dele ao teu lado.
              <br />
              <br />
              Quero comemorar nossas vitórias.
              <br />
              Te abraçar nos dias difíceis.
              <br />
              Construir memórias.
              <br />
              Construir nossa casa.
              <br />
              Construir nossa vida.
              <br />
              <br />
              E enquanto o casamento oficial não chega...
              <br />
              <br />
              que tal começarmos com um Guaraná amanhã? ❤️
            </p>
          </motion.div>

          <motion.div
            className="text-center pb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <h2 className="text-4xl font-bold mb-8 text-pink-600">
              Nossa Casinha ❤️
            </h2>

            <p className="text-xl max-w-3xl mx-auto leading-relaxed text-slate-700">
              Enquanto esse site estava sendo criado... outro sonho também estava
              sendo construído.
              <br />
              <br />
              Tijolo por tijolo.
              <br />
              Sonho por sonho.
              <br />
              <br />
              Nossa casa ainda está em obra.
              <br />
              Mas nosso futuro já começou.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[1, 2, 3].map((num) => (
                <div key={num} className="relative rounded-3xl shadow-xl border-4 border-white aspect-square bg-pink-100 overflow-hidden flex flex-col items-center justify-center">
                  <span className="text-pink-400 font-medium z-0 mb-2">Foto da obra {num}</span>
                  <span className="text-pink-400/80 text-sm z-0">(/obra{num}.jpg)</span>
                  <img 
                    src={`/obra${num}.jpg`} 
                    alt={`Obra ${num}`} 
                    className="absolute inset-0 w-full h-full object-cover z-10" 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }} 
                  />
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Modal */}
        {accepted && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-3xl p-8 max-w-lg text-center shadow-2xl border-4 border-pink-200">
              <h3 className="text-4xl font-bold mb-6 text-pink-600">🎉 Parabéns!</h3>

              <p className="text-lg leading-relaxed text-slate-700">
                Você acaba de confirmar sua presença no encontro que eu estava
                esperando a semana inteira ❤️
              </p>

              <div className="mt-6 text-left space-y-3 bg-pink-50 p-4 rounded-xl border border-pink-100">
                <p className="text-slate-700">👗 <strong>Traje:</strong> Estar linda (o que você já é)</p>

                <p className="text-slate-700">😊 <strong>Valor de entrada:</strong> Um sorriso</p>

                <p className="text-slate-700">❤️ <strong>Presença:</strong> Obrigatória</p>
              </div>

              <p className="mt-8 text-pink-600 font-bold text-xl">
                Te vejo amanhã, meu amor 🥤❤️
              </p>

              <button
                onClick={() => setAccepted(false)}
                className="mt-8 bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full font-bold transition shadow-md"
              >
                Fechar
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
