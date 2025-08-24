// src/components/movie-details-modal.tsx

"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Star, Calendar, User, Tag } from "lucide-react";
// CORREÇÃO: Ajuste do caminho de importação
import type { Movie } from "../src/data/movies"; 

interface MovieDetailsModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}

export function MovieDetailsModal({ movie, isOpen, onClose }: MovieDetailsModalProps) {
  if (!movie) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl p-0 border-border">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Coluna do Pôster */}
          <div className="relative aspect-[3/4] md:aspect-auto md:h-full rounded-t-lg md:rounded-l-lg md:rounded-t-none overflow-hidden">
            <Image
              src={movie.poster}
              alt={`Pôster de ${movie.title}`}
              fill
              className="object-cover"
            />
          </div>

          {/* Coluna de Detalhes */}
          <div className="p-6 md:p-8 col-span-2">
            <DialogHeader>
              <DialogTitle className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">
                {movie.title}
              </DialogTitle>
              {/* Usamos a sinopse que vem dos dados */}
              <DialogDescription className="text-muted-foreground text-base">
                {movie.synopsis}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2" title="Avaliação">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="font-bold text-lg">{movie.rating.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-2" title="Ano de Lançamento">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <span className="font-semibold">{movie.year}</span>
                </div>
              </div>
              <div className="flex items-center gap-2" title="Categoria">
                <Tag className="h-5 w-5 text-muted-foreground" />
                <Badge variant="secondary">{movie.category}</Badge>
              </div>
              <div className="flex items-center gap-2" title="Sugerido por">
                <User className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm">
                  Sugerido por <span className="font-bold text-primary">{movie.suggestedBy}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
