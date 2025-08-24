// src/components/movie-card.tsx

"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import type { Movie } from "@/src/data/movies";

// CORREÇÃO: A interface de props agora espera a função onCardClick
interface MovieCardProps {
  movie: Movie;
  onCardClick: (movie: Movie) => void;
}

export function MovieCard({ movie, onCardClick }: MovieCardProps) {
  return (
    // CORREÇÃO: Adicionando o evento de clique e atributos de acessibilidade
    <div
      className="group relative aspect-[3/4] w-full overflow-hidden rounded-xl shadow-lg cursor-pointer"
      onClick={() => onCardClick(movie)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onCardClick(movie)}
      role="button"
      tabIndex={0}
    >
      {/* O resto do JSX do card permanece o mesmo */}
      <Image
        src={movie.poster || "/placeholder.svg"}
        alt={`Cartaz do filme ${movie.title}`}
        fill
        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-0 p-3 md:p-4 flex flex-col justify-end">
        <h3 className="font-serif text-base md:text-lg font-bold text-white line-clamp-2 leading-tight">
          {movie.title}
        </h3>
        <p className="text-xs text-gray-300 mt-1">
          Sugerido por <span className="font-semibold text-white">{movie.suggestedBy}</span>
        </p>
      </div>
      <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1.5">
        <Star className="h-3.5 w-3.5 text-yellow-400 fill-current" />
        <span className="text-xs font-bold text-white">{movie.rating.toFixed(1)}</span>
      </div>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="font-semibold text-white border-2 border-white rounded-full px-4 py-2">Ver Detalhes</span>
      </div>
    </div>
  );
}
