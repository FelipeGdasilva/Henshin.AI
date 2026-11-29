# 🦸‍♂️ Henshin.AI - Inteligência Adaptativa para Animes

O **Henshin.AI** é uma aplicação **Fullstack moderna** projetada para transformar o humor, sentimentos e intenções do usuário em recomendações altamente precisas de animes.

O nome "Henshin" (Transformação) reflete a evolução técnica do projeto: o que começou como uma automação simples via n8n evoluiu para um ecossistema completo construído em **Next.js (App Router)**, **TypeScript**, **Gemini 2.5 Flash** e **Kitsu API**.

---

## 🔄 A Evolução da Arquitetura: n8n ➔ Node.js ➔ Next.js 15

O projeto passou por três grandes fases de maturidade e engenharia de software:

1. **Protótipo (n8n):** Automação de fluxo low-code para validação de conceito de recomendação via IA. _(O workflow original em JSON está salvo em `/docs/henshin-workflow.json`)_.
2. **Back-end Legado:** Servidor Node.js com Express e integração com Jikan API.
3. **Versão Atual (Next.js 15 & Fullstack App Router):** Aplicação em React, TypeScript e Tailwind CSS com API Routes nativas para processamento assíncrono e de alta performance.

### 🖼️ Comparação Visual (Antes vs. Depois)

|                      Versão Anterior (AnimeBot)                      |                   Versão Atual (Henshin.AI)                   |
| :------------------------------------------------------------------: | :-----------------------------------------------------------: |
| ![Versão Anterior](/public/screenshots/henshin.ai-versão-antiga.gif) |    ![Versão Atual](/public/screenshots/henshin.ai-new.gif)    |
|           **Foco:** Automação via n8n e interface básica.            | **Foco:** Fullstack em Next.js 15, Gemini 2.5 e Resiliência.  |
|             **Visual:** Cores sólidas e layout simples.              | **Visual:** Glassmorphism, Bordas Neon e Tipografia Dinâmica. |

---

## 📊 Comparativo Técnico

| Métrica / Recurso      | Versão Anterior                        | Versão Atual (Henshin.AI)                     |
| :--------------------- | :------------------------------------- | :-------------------------------------------- |
| **Framework Base**     | Vanilla JS + Express                   | **Next.js 15 (App Router)**                   |
| **Linguagem**          | JavaScript (ES6)                       | **TypeScript (Tipagem Estática)**             |
| **Motor de IA**        | Chamada genérica                       | **Google GenAI SDK (`gemini-2.5-flash`)**     |
| **Busca de Metadados** | Jikan API (Sequencial / Limite severo) | **Kitsu API (Paralela via `Promise.all`)**    |
| **Estilização**        | CSS puro                               | **Tailwind CSS + Glassmorphism + Borda Neon** |

---

## 🌟 Engenharia de Software e Desafios Resolvidos

- **Orquestração Assíncrona com `Promise.all`:** Para evitar filas sequenciais lentas na busca de capas e sinopses, o sistema consome a Kitsu API disparando requisições paralelas simultâneas, reduzindo o tempo de resposta da rota em mais de 60%.
- **Programação Defensiva e Resiliência:** Tratamento completo de requisições com _headers_ de segurança (`User-Agent`) e estratégias de _fallback_ para garantir que a aplicação nunca entregue uma tela de erro 500 ou quebre o layout em caso de oscilações na API externa.
- **Service Layer Desacoplado:** Organização das chamadas HTTP na camada de serviços (`/src/services/henshinApi.ts`), mantendo os componentes de interface focados exclusivamente em renderização e estado.
- **UI/UX Imersiva:** Interface minimalista em modo escuro com bordas com gradiente linear, transições suaves e estados de carregamento claros.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS & Lucide Icons
- **Inteligência Artificial:** SDK Oficial do Google GenAI (`@google/genai`) rodando o modelo `gemini-2.5-flash`
- **Consumo de Metadados:** Kitsu API RESTful
- **Histórico & Documentação:** Workflow do n8n armazenado em JSON na pasta `/docs`

---

## 📂 Estrutura do Projeto

````text
henshin.ai/
├── docs/
│   └── henshin-workflow.json    # Workflow original exportado do n8n
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── henshin/
│   │   │       └── route.ts     # Rota de API (Gemini + Kitsu API + Promise.all)
│   │   ├── globals.css          # Estilos globais e utilitários Tailwind
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AnimeCard.tsx        # Componente de exibição do anime
│   │   └── Henshin.tsx          # Componente principal de busca e chat
│   └── services/
│       └── henshinApi.ts        # Camada de integração com a API Route
├── public/
├── package.json
└── README.md
---

```

## 👨‍💻 Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/FelipeGdasilva/Henshin.AI.git
   cd Henshin.AI
````

2. **Instale as dependências :**

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**

   Crie um arquivo .env.local na raiz do projeto e insira sua chave da API:

   ```env
   GOOGLE_API_KEY=sua_chave_aqui
   ```

4. **Inicie o servidor do back-end:**

   ```bash
   npm run dev
   ```

5. **Acesse a aplicação:**
   <<<<<<< HEAD

   Abra no seu navegador

```bash
http://localhost:3000
```

👨‍💻 Autor
Desenvolvido por Felipe — Desenvolvedor Fullstack, praticante de boxe, cosplayer e entusiasta de animes e jogos.
=======

Abra http://localhost:3000 no seu navegador.

👨‍💻 Autor
Desenvolvido por Felipe — Desenvolvedor Fullstack, praticante de boxe, cosplayer e entusiasta de animes e jogos.

> > > > > > > 10135f2 (perf: paraleliza busca de metadados na rota com Promise.all)
