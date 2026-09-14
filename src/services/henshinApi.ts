export async function buscarRecomendacoes(chatInput:string) {
    const response = await fetch("/api/henshin",{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({chatInput}),
    });
    const data = await response.json();

    if(!response.ok){
        throw new Error(data.error || "Erro ao buscar recomendações");
    }
    return data.animes || [];
}