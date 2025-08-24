// src/app/page.tsx

import { MovieGallery } from "@/components/movie-gallery";
import { moviesData } from "@/src/data/movies";
import { Crown } from "lucide-react"; // Usaremos um ícone para reforçar a ideia de "elite"

// Seus dados de filmes (moviesData) permanecem os mesmos.
// Colei novamente para garantir que o exemplo seja completo.
const movies = moviesData;


export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans">
      <div className="container mx-auto px-4 py-8 md:py-12">
        
        {/* Cabeçalho Temático "Império" */}
        <header className="text-center mb-16 rounded-2xl bg-gradient-to-br from-card/80 via-card/50 to-transparent border border-border p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 text-primary/5 opacity-50">
             <Crown size={200} strokeWidth={1} />
          </div>
          
          <div className="flex justify-center items-center gap-3 mb-4">
            <Crown className="h-8 w-8 text-primary" />
          </div>

          <h1 className="font-serif text-5xl md:text-7xl font-black bg-gradient-to-r from-primary via-accent to-amber-400 bg-clip-text text-transparent mb-6">
            Cine Conquista Império 
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
            Uma curadoria de elite com as obras-primas sugeridas pelos membros mais exigentes da nossa comunidade.
          </p>
        </header>

        <MovieGallery movies={movies} />
      </div>
    </main>
  );
}
