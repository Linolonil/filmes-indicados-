"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useMemo } from "react";
import { Search, Filter, X, ArrowUpDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MovieCard } from "./movie-card";
import { MovieDetailsModal } from "./movie-details-modal";
// CORREÇÃO: Importando o tipo correto do arquivo de dados
import type { Movie } from "../src/data/movies";

interface MovieGalleryProps {
  movies: Movie[];
}

type SortOption = "rating_desc" | "year_desc" | "title_asc";

export function MovieGallery({ movies }: MovieGalleryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPerson, setSelectedPerson] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("rating_desc");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleOpenModal = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  const categories = useMemo(() => {
    return [...new Set(movies.map((movie) => movie.category))].sort();
  }, [movies]);

  const people = useMemo(() => {
    return [...new Set(movies.map((movie) => movie.suggestedBy))].sort();
  }, [movies]);

  const processedMovies = useMemo(() => {
    let filtered = movies.filter((movie) => {
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || movie.category === selectedCategory;
      const matchesPerson = selectedPerson === "all" || movie.suggestedBy === selectedPerson;
      return matchesSearch && matchesCategory && matchesPerson;
    });

    switch (sortBy) {
      case "year_desc":
        filtered.sort((a, b) => b.year - a.year);
        break;
      case "title_asc":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "rating_desc":
      default:
        filtered.sort((a, b) => b.rating - a.rating);
        break;
    }

    return filtered;
  }, [movies, searchTerm, selectedCategory, selectedPerson, sortBy]);

  const activeFilterCount = [searchTerm, selectedCategory, selectedPerson]
    .filter(value => value && value !== "all").length;

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedPerson("all");
    setSortBy("rating_desc");
  };

  return (
    <>
      <MovieDetailsModal
        movie={selectedMovie}
        isOpen={!!selectedMovie}
        onClose={handleCloseModal}
      />
      <div className="space-y-8">
        {/* Painel de Filtros e Ordenação */}
        <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 space-y-6 sticky top-4 z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-primary" />
              <h2 className="font-serif text-xl font-bold text-card-foreground">Filtros e Ordenação</h2>
            </div>
            {activeFilterCount > 0 && (
              <Badge variant="secondary">{activeFilterCount} filtro(s) ativo(s)</Badge>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative md:col-span-2 lg:col-span-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por título..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input border-border focus:ring-primary"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-input border-border"><SelectValue placeholder="Categoria" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Categorias</SelectItem>
                {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={selectedPerson} onValueChange={setSelectedPerson}>
              <SelectTrigger className="bg-input border-border"><SelectValue placeholder="Sugerido por" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Pessoas</SelectItem>
                {people.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="bg-input border-border">
                <ArrowUpDown className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating_desc">Melhor Avaliação</SelectItem>
                <SelectItem value="year_desc">Mais Recentes</SelectItem>
                <SelectItem value="title_asc">Ordem Alfabética (A-Z)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Mostrando {processedMovies.length} de {movies.length} filmes
            </span>
            <Button variant="outline" onClick={clearFilters} className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground">
              <X className="mr-2 h-4 w-4" /> Limpar Filtros
            </Button>
          </div>
        </div>

        {/* Galeria de Filmes */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6"
        >
          <AnimatePresence>
            {processedMovies.map((movie) => (
              <motion.div
                key={movie.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {/* CORREÇÃO: Passando a função onCardClick para o MovieCard */}
                <MovieCard movie={movie} onCardClick={handleOpenModal} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Mensagem de Nenhum Resultado */}
        {processedMovies.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4" role="img" aria-label="Emoji de claquete">🎬</div>
            <h3 className="font-serif text-2xl font-bold text-card-foreground mb-2">Nenhum Filme Encontrado</h3>
            <p className="text-muted-foreground mb-6">Tente ajustar seus filtros ou limpá-los para ver mais opções.</p>
            <Button onClick={clearFilters} className="bg-primary hover:bg-primary/90">
              <X className="mr-2 h-4 w-4" /> Limpar Filtros
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
