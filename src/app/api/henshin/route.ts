import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

async function analisarIntencaoEAlvos(chatInput: string) {
  const prompt = `Você é um especialista em animes... O usuário disse: "${chatInput}". Sugira exatamente 3 animes reais que combinem com o estado emocional dele. Devolva APENAS os nomes dos animes separados por vírgula, sem numeração, sem aspas e sem pontos finais. Exemplo: Naruto, Bleach, One Piece`;

  const result = await genAI.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  const responseText = result.text || "";

  const nomesDosAnimes = responseText
    .split(",")
    .map((nome: string) => nome.replace(/["']/g, "").trim());
  console.log(`◽ A Hina escolheu os animes: ${nomesDosAnimes.join(", ")}`);

  return {
    tipo: "recomendacao_emocional",
    animes: nomesDosAnimes.filter(Boolean),
  };
}

async function buscarMetadadosKitsu(nome: string) {
  try {
    const url = `https://kitsu.io/api/edge/anime?filter[text]=${encodeURIComponent(nome)}&page[limit]=1`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "HenshinAI/1.0 (Next.js Application)",
        Accept: "application/vnd.api+json",
      },
    });

    if (!response.ok) throw new Error(`Status ${response.status}`);

    const data = await response.json();

    if (data.data && data.data.length > 0) {
      const item = data.data[0].attributes;
      return {
        title: item.canonicalTitle || item.titles?.en || nome,
        image_url:
          item.posterImage?.medium ||
          item.posterImage?.small ||
          "https://placehold.co/400x600/1e293b/ffffff?text=Sem+Imagem",
        synopsis: item.synopsis || "Sinopse não disponível no momento.",
        score: item.averageRating
          ? (parseFloat(item.averageRating) / 10).toFixed(1)
          : "N/A",
      };
    }
    return null;
  } catch (error) {
    console.error(`Erro ao buscar o anime "${nome}":`, error);
    return null;
  }
}

export async function POST(request: Request) {
  

  try {
    const { chatInput } = await request.json();

    const resultadoIA = await analisarIntencaoEAlvos(chatInput);
    const nomes = resultadoIA.animes;
    
    const promessas = nomes.map((nome: string) => buscarMetadadosKitsu(nome));
    const brutosPar = await Promise.all(promessas);
    const resultadosPar = brutosPar.filter(Boolean);
  
    return NextResponse.json({ animes: resultadosPar });
  } catch (error) {
    console.error("Erro no motor:", error);
    return NextResponse.json(
      { error: "Erro ao processar as recomendações." },
      { status: 500 },
    );
  }
}
