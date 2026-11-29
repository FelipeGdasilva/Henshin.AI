"use client";

import { useState } from "react";
import { buscarRecomendacoes } from "../services/henshinApi";
import { AnimeCard } from "../components/AnimeCrad";

export default function Henshin() {
  const [chatInput, setChatInput] = useState("");
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || loading) return;

    setLoading(true);

    try {
      const resultados = await buscarRecomendacoes(chatInput);
      setAnimes(resultados);
    } catch (error) {
      console.error("Erro no envio", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-linear-to-r from-[#000000] to-[#377ee0] text-[#EBEBEF] p-6">
      <h1 className="text-3xl font-bold mb-6 tracking-wide text-[#EBEBEF]">
        Henshin<span className="text-[#a112f3]">.AI</span>
      </h1>
      <p className="font-medium mb-6 tracking-wide text-[#EBEBEF]">
        Sua assistente pessoal para encontrar o anime perfeito
      </p>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg flex flex-col items-center"
      >
        <div className="w-full max-w-lg p-px rounded-lg bg-linear-to-r from-[#0c7ae7] to-[#d11ef5]">
          <textarea
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Descreva como você está se sentindo.."
            className="w-full h-32 bg-linear-to-r from-[#1f1f1f] to-[#4e5152] text-[#EBEBEF] placeholder-[#e6e6e9] outline-none resize-none block rounded-[7px] p-4"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-4 px-15 py-2 bg-[#0f0a0a] text-[#EBEBEF] font-semibold rounded-2xl cursor-pointer disabled:opacity-50"
        >
          {loading ? "Pensando..." : "Buscar"}
        </button>
      </form>

      {loading && (
        <p className="mt-8 text-slate-300 animate-pulse font-medium">
          analisando suas emoções e buscando os melhores animes...
        </p>
      )}

      {!loading && animes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 w-full max-w-5xl">
          {animes.map((anime: any, index: number) => (
            <AnimeCard key={index} {...anime} />
          ))}
        </div>
      )}
    </div>
  );
}
