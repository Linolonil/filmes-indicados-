// src/data/movies.ts

export interface Movie {
    id: number;
    title: string;
    poster: string;
    suggestedBy: string;
    category: string;
    year: number;
    rating: number;
    synopsis: string; // Novo campo!
}

export const moviesData: Movie[] = [
    // --- Indicações de Phelipe Silva ---
    { id: 9, title: "Terra em Transe", poster: "/9.jpg", suggestedBy: "Phelipe Silva", category: "Drama", year: 1967, rating: 7.8, synopsis: "Um jornalista e poeta idealista hesita entre apoiar um político de direita, um de esquerda populista ou a si mesmo na fictícia nação de Eldorado." },
    { id: 10, title: "Cabra Marcado para Morrer", poster: "/10.webp", suggestedBy: "Phelipe Silva", category: "Documentário", year: 1984, rating: 8.5, synopsis: "Vinte anos após as filmagens sobre a vida de um líder camponês terem sido interrompidas pelo golpe militar, o diretor retoma o projeto, procurando os participantes." },
    { id: 11, title: "Stalker", poster: "/11.jpg", suggestedBy: "Phelipe Silva", category: "Ficção Científica", year: 1979, rating: 8.1, synopsis: "Um guia, conhecido como 'Stalker', leva dois clientes a uma área misteriosa e proibida chamada 'A Zona', onde se diz que um quarto concede desejos." },
    { id: 12, title: "O Dragão da Maldade Contra o Santo Guerreiro", poster: "/12.jpg", suggestedBy: "Phelipe Silva", category: "Drama", year: 1969, rating: 7.8, synopsis: "Um cangaceiro chamado Antônio das Mortes é contratado para matar um novo líder messiânico, mas começa a questionar sua missão ao confrontar a miséria do povo." },
    { id: 13, title: "Rashomon", poster: "/13.jpg", suggestedBy: "Phelipe Silva", category: "Crime", year: 1950, rating: 8.2, synopsis: "O estupro de uma noiva e o assassinato de seu marido samurai são contados de quatro perspectivas diferentes: do bandido, da noiva, do fantasma do samurai e de um lenhador." },
    { id: 14, title: "Bonga, o Vagabundo", poster: "/14.jpg", suggestedBy: "Phelipe Silva", category: "Comédia", year: 1971, rating: 6.9, synopsis: "Um pobre e bondoso vagabundo se apaixona por uma moça rica, mas precisa enfrentar a desaprovação da família dela e as armadilhas de um rival." },
    { id: 15, title: "Um Adorável Trapalhão", poster: "/15.jpg", suggestedBy: "Phelipe Silva", category: "Comédia", year: 1967, rating: 7.1, synopsis: "Um homem ingênuo do interior chega à cidade grande e se envolve em uma série de confusões enquanto tenta ajudar uma jovem em apuros." },

    // --- Indicações de Lino Jorge ---
    { id: 16, title: "Pink Flamingos", poster: "/16.webp", suggestedBy: "Lino Jorge", category: "Comédia", year: 1972, rating: 6.1, synopsis: "A drag queen Divine e sua família competem pelo título de 'pessoa mais imunda do mundo' contra um casal rival, em uma celebração do mau gosto." },
    { id: 18, title: "Pieles", poster: "/18.jpg", suggestedBy: "Lino Jorge", category: "Drama", year: 2017, rating: 6.3, synopsis: "As histórias de várias pessoas com deformidades físicas se cruzam, explorando como a sociedade lida com a diferença e a busca pela aceitação." },
    { id: 19, title: "Salò, ou os 120 Dias de Sodoma", poster: "/19.jpg", suggestedBy: "Lino Jorge", category: "Drama", year: 1975, rating: 5.8, synopsis: "Na Itália fascista, quatro libertinos sequestram um grupo de jovens e os submetem a 120 dias de tortura sádica, violência e humilhação." },
    { id: 20, title: "Tusk", poster: "/20.jpg", suggestedBy: "Lino Jorge", category: "Terror", year: 2014, rating: 5.3, synopsis: "Um podcaster viaja ao Canadá para uma entrevista e acaba se tornando prisioneiro de um homem excêntrico que deseja transformá-lo em uma morsa." },
    { id: 21, title: "A Noite dos Coelhos", poster: "/21.webp", suggestedBy: "Lino Jorge", category: "Terror", year: 1972, rating: 6.2, synopsis: "Coelhos gigantes mutantes aterrorizam uma pequena cidade do Arizona, e um pequeno grupo de moradores precisa lutar para sobreviver ao ataque." },
    { id: 22, title: "Premutos: O Anjo Caído", poster: "/22.jpg", suggestedBy: "Lino Jorge", category: "Terror", year: 1997, rating: 5.4, synopsis: "Um homem é possuído pelo espírito de Premutos, um anjo caído, e se transforma em um monstro que ressuscita os mortos para criar um exército de zumbis." },
    { id: 23, title: "Ratman", poster: "/23.jpg", suggestedBy: "Lino Jorge", category: "Terror", year: 1988, rating: 3.8, synopsis: "Uma modelo e sua irmã viajam para uma ilha caribenha e se deparam com uma criatura geneticamente modificada, um híbrido de rato e macaco, que começa a caçá-las." },

    // --- Indicações de Ronan ---
    { id: 24, title: "Apocalypse Now", poster: "/24.jpg", suggestedBy: "Ronan", category: "Guerra", year: 1979, rating: 8.4, synopsis: "Durante a Guerra do Vietnã, um capitão do Exército recebe a missão de encontrar e assassinar um coronel renegado que se autoproclamou um deus na selva." },
    { id: 25, title: "O Poderoso Chefão", poster: "/the-godfather-classic-movie-poster.png", suggestedBy: "Ronan", category: "Crime", year: 1972, rating: 9.2, synopsis: "O patriarca de uma dinastia do crime organizado decide transferir o controle de seu império clandestino para seu filho relutante." },
    { id: 26, title: "Cidadão Kane", poster: "/26.jpg", suggestedBy: "Ronan", category: "Drama", year: 1941, rating: 8.3, synopsis: "Após a morte de um magnata da imprensa, um grupo de jornalistas tenta desvendar o significado de sua última palavra, 'Rosebud', investigando sua vida complexa." },
    { id: 27, title: "Alien, o Oitavo Passageiro", poster: "/27.jpg", suggestedBy: "Ronan", category: "Ficção Científica", year: 1979, rating: 8.5, synopsis: "A tripulação de uma nave espacial comercial é aterrorizada por uma forma de vida alienígena mortal que eles inadvertidamente trouxeram a bordo." },
    { id: 28, title: "Star Wars: Uma Nova Esperança", poster: "/28.jpg", suggestedBy: "Ronan", category: "Ficção Científica", year: 1977, rating: 8.6, synopsis: "Luke Skywalker se une a um cavaleiro Jedi, um piloto arrogante, um Wookiee e dois droides para salvar a galáxia do Império e resgatar a Princesa Leia." },
    { id: 29, title: "12 Macacos", poster: "/29.jpg", suggestedBy: "Ronan", category: "Ficção Científica", year: 1995, rating: 8.0, synopsis: "Em um futuro pós-apocalíptico, um prisioneiro é enviado de volta no tempo para descobrir a origem de um vírus que dizimou a humanidade." },
    { id: 30, title: "O Predestinado", poster: "/30.webp", suggestedBy: "Ronan", category: "Ficção Científica", year: 2014, rating: 7.4, synopsis: "Um agente temporal embarca em sua última missão para capturar um criminoso que o iludiu por toda a vida, em uma trama cheia de paradoxos e reviravoltas." },
    { id: 31, title: "A.I. - Inteligência Artificial", poster: "/31.webp", suggestedBy: "Ronan", category: "Ficção Científica", year: 2001, rating: 7.2, synopsis: "Um menino robô altamente avançado, capaz de amar, embarca em uma jornada para se tornar 'real' e reconquistar o amor de sua mãe humana." },
    { id: 32, title: "Madrugada dos Mortos", poster: "/32.webp", suggestedBy: "Ronan", category: "Terror", year: 2004, rating: 7.3, synopsis: "Um grupo de sobreviventes de uma praga que transforma pessoas em zumbis carnívoros se refugia em um shopping center para lutar por suas vidas." },
    { id: 33, title: "Invasão Zumbi", poster: "/33.jpg", suggestedBy: "Ronan", category: "Ação", year: 2016, rating: 7.6, synopsis: "Enquanto um surto de zumbis se espalha pela Coreia do Sul, passageiros lutam pela sobrevivência dentro de um trem-bala que viaja de Seul para Busan." },
    { id: 34, title: "Extermínio", poster: "/34.jpg", suggestedBy: "Ronan", category: "Terror", year: 2002, rating: 7.5, synopsis: "Quatro semanas após um vírus misterioso e incurável se espalhar pelo Reino Unido, um punhado de sobreviventes tenta encontrar um santuário." },
    { id: 35, title: "O Exorcista", poster: "/35.jpg", suggestedBy: "Ronan", category: "Terror", year: 1973, rating: 8.1, synopsis: "Quando uma jovem é possuída por uma entidade demoníaca misteriosa, sua mãe busca a ajuda de dois padres para salvá-la." },
    { id: 36, title: "Brinquedo Assassino", poster: "/36.webp", suggestedBy: "Ronan", category: "Terror", year: 1988, rating: 6.6, synopsis: "Uma mãe solteira presenteia seu filho com um boneco popular que acaba sendo possuído pela alma de um serial killer." },
    { id: 37, title: "Show de Vizinha", poster: "/37.jpg", suggestedBy: "Ronan", category: "Comédia", year: 2004, rating: 6.7, synopsis: "Um estudante exemplar se apaixona por sua nova vizinha, mas sua vida vira de cabeça para baixo quando ele descobre que ela é uma estrela de filmes adultos." },
    { id: 38, title: "Vanilla Sky", poster: "/38.jpg", suggestedBy: "Ronan", category: "Ficção Científica", year: 2001, rating: 6.9, synopsis: "A vida de um editor de Nova York, bonito e rico, é virada de cabeça para baixo após um acidente de carro com uma amante, levando-o a uma jornada surreal." },
];
