# Projeto Dia dos Namorados

## Arquitetura do Projeto
- **React + TypeScript + Vite:** Para performance e desenvolvimento rápido.
- **Tailwind CSS:** Para estilização responsiva e ágil sem sair dos componentes.
- **Framer Motion:** Para transições de componentes, animações de entrada e efeitos.
- **Lucide React:** Para ícones como coração, mensagens, código e relógio.
- **Howler.js (opcional via React ref):** O projeto está usando o `<audio>` nativo do browser que atende super bem para o player de música fixo, mas Howler está instalado caso precise avançar.
- **Date-Fns:** Para os cálculos exatos de Anos, Meses e Dias que vocês estão juntos.

## Estrutura de Pastas Implementada
```
src/
├── data/
│   └── content.ts         <-- AQUI ESTÃO TODOS OS DADOS QUE PRECISA SUBSTITUIR!
├── sections/              <-- Cada bloco visual do site está aqui.
│   ├── Splash.tsx
│   ├── Timeline.tsx
│   ├── Gallery.tsx
│   ├── Map.tsx
│   ├── Letters.tsx
│   ├── CodeOfLove.tsx
│   ├── TimeCapsule.tsx
│   ├── Quiz.tsx
│   └── FinalLetter.tsx
├── App.tsx                <-- Ponto de entrada unindo as seções
├── main.tsx
└── index.css              <-- Arquivo central de estilo com fontes da Google importadas
```

## O que você precisa fazer agora (Conteúdo)

Abra o arquivo `src/data/content.ts`. Lá encontram-se todas as informações, placeholders e arrays para a sua história.
Altere as seguintes coisas:

1. **Fotos:** Coloque suas fotos na pasta `public/`. Se você colocar uma imagem chamada `foto-1.jpg` dentro da pasta `public/`, no arquivo `content.ts` você vai substituir o placeholder por `"/foto-1.jpg"`.
2. **Vídeos:** Mesma dinâmica. Coloque os vídeos (tamanho pequeno, ex: `video.mp4`) na pasta `public` e chame de `"/video.mp4"`.
3. **Música Principal (Toca o tempo todo):** Eu configurei o player fixo para procurar um arquivo na pasta `public/` chamado `sure-thing.mp3`. Faça o download da música em MP3 e coloque na pasta `public` com esse nome exato.
4. **Seção "Nossas Músicas" (Playlist):** O arquivo `content.ts` agora possui uma seção de `playlist`. Para cada música listada lá, há uma propriedade `file: "/nome-da-musica.mp3"`. Baixe os MP3s que você quiser, coloque na pasta `public/` e atualize o nome do arquivo em `content.ts` para que elas toquem quando você clicar nelas!
5. **Mensagens Extras:** Adicione mais itens na "Linha do Tempo", altere as respostas do Quiz, edite os Motivos ou Promessas e ajuste as frases da seção final conforme desejar.

## Como Testar
No terminal do VS Code, execute:
```bash
npm run dev
```

Abra o navegador no endereço `http://localhost:5173` para ver como o projeto está ficando em tempo real!

## Como Fazer o Deploy (Colocar no Ar)
O deploy mais fácil para React + Vite é pela plataforma **Vercel**.

1. Crie uma conta na Vercel (vercel.com) com o GitHub.
2. Suba esse projeto em um repositório Privado no seu GitHub.
3. No painel da Vercel, clique em "Add New Project" e importe o seu repositório.
4. As configurações de Build Command (`npm run build`) e Output Directory (`dist`) devem ser detectadas automaticamente.
5. Clique em **Deploy**!
6. A Vercel te dará um link pronto que você poderá enviar para a Sâmia Natiely.
