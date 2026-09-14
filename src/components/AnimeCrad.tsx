interface AnimeCard {
  title: string;
  image_url: string;
  synopsis: string;
  score: string;
}

export function AnimeCard({ title, image_url, synopsis, score }: AnimeCard) {
  return (
    <div className="flex flex-col rounded-2xl overflow-hidden bg-[#1a1d2e] border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group">
  
      <div className="relative h-360px w-full overflow-hidden">
        <img
          src={image_url}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        
        <div className="absolute bottom-3 left-3 bg-cyan-950/80 backdrop-blur-md text-cyan-400 text-xs font-bold px-2.5 py-1 rounded-md border border-cyan-500/30">
          ★ {score}
        </div>
      </div>

      
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-white font-bold text-base line-clamp-1">{title}</h3>
        
        
        <p className="text-slate-400 text-xs line-clamp-3 leading-relaxed">
          {synopsis}
        </p>
      </div>
    </div>
  );
}