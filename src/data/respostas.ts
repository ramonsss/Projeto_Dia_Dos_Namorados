/**
 * Módulo para salvar e gerenciar as respostas de texto do Quiz.
 * As respostas são salvas no localStorage E podem ser baixadas como arquivo .json
 */

export interface RespostaTexto {
  perguntaId: number;
  pergunta: string;
  resposta: string;
  dataHora: string;
}

const STORAGE_KEY = "quiz-respostas-texto";

/** Retorna todas as respostas salvas */
export function getRespostas(): RespostaTexto[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** Salva uma nova resposta (substitui se já existir resposta para a mesma pergunta) */
export function salvarResposta(
  perguntaId: number,
  pergunta: string,
  resposta: string,
): void {
  const respostas = getRespostas();
  const existente = respostas.findIndex((r) => r.perguntaId === perguntaId);

  const novaResposta: RespostaTexto = {
    perguntaId,
    pergunta,
    resposta,
    dataHora: new Date().toLocaleString("pt-BR"),
  };

  if (existente >= 0) {
    respostas[existente] = novaResposta;
  } else {
    respostas.push(novaResposta);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(respostas));
}

/** Gera e baixa um arquivo JSON com todas as respostas */
export function baixarRespostas(): void {
  const respostas = getRespostas();
  if (respostas.length === 0) return;

  const conteudo = JSON.stringify(respostas, null, 2);
  const blob = new Blob([conteudo], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "respostas-quiz-amor.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** Gera e baixa um arquivo TXT bonito com todas as respostas */
export function baixarRespostasTxt(): void {
  const respostas = getRespostas();
  if (respostas.length === 0) return;

  let texto = "💕 Respostas do Quiz do Casal 💕\n";
  texto += "═".repeat(40) + "\n\n";

  respostas.forEach((r, i) => {
    texto += `❤️ Pergunta ${i + 1}: ${r.pergunta}\n`;
    texto += `📝 Resposta: ${r.resposta}\n`;
    texto += `📅 Respondido em: ${r.dataHora}\n`;
    texto += "─".repeat(40) + "\n\n";
  });

  const blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "respostas-quiz-amor.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
