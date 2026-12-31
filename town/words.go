package town

// Things to draw, in every language the town speaks: English, Spanish, French,
// German, Portuguese. A guess in any of them counts, so people who share no
// language can still play. "|" separates words that are both right.
var words = [][5]string{
	{"cat", "gato", "chat", "Katze", "gato"}, {"dog", "perro", "chien", "Hund", "cachorro|cão"}, {"fish", "pez|pescado", "poisson", "Fisch", "peixe"}, {"bird", "pájaro|ave", "oiseau", "Vogel", "pássaro|ave"},
	{"snake", "serpiente|culebra", "serpent", "Schlange", "cobra|serpente"}, {"snail", "caracol", "escargot", "Schnecke", "caracol"}, {"spider", "araña", "araignée", "Spinne", "aranha"}, {"butterfly", "mariposa", "papillon", "Schmetterling", "borboleta"},
	{"elephant", "elefante", "éléphant", "Elefant", "elefante"}, {"giraffe", "jirafa", "girafe", "Giraffe", "girafa"}, {"rabbit", "conejo", "lapin", "Hase|Kaninchen", "coelho"}, {"penguin", "pingüino", "pingouin|manchot", "Pinguin", "pinguim"},
	{"whale", "ballena", "baleine", "Wal", "baleia"}, {"octopus", "pulpo", "pieuvre|poulpe", "Krake|Tintenfisch", "polvo"}, {"bee", "abeja", "abeille", "Biene", "abelha"}, {"turtle", "tortuga", "tortue", "Schildkröte", "tartaruga"},
	{"tree", "árbol", "arbre", "Baum", "árvore"}, {"flower", "flor", "fleur", "Blume", "flor"}, {"mushroom", "seta|hongo", "champignon", "Pilz", "cogumelo"}, {"cactus", "cactus", "cactus", "Kaktus", "cacto"},
	{"sun", "sol", "soleil", "Sonne", "sol"}, {"moon", "luna", "lune", "Mond", "lua"}, {"star", "estrella", "étoile", "Stern", "estrela"}, {"cloud", "nube", "nuage", "Wolke", "nuvem"},
	{"rainbow", "arcoíris", "arc-en-ciel", "Regenbogen", "arco-íris"}, {"lightning", "rayo|relámpago", "éclair|foudre", "Blitz", "raio|relâmpago"}, {"snowman", "muñeco de nieve", "bonhomme de neige", "Schneemann", "boneco de neve"}, {"mountain", "montaña", "montagne", "Berg", "montanha"},
	{"volcano", "volcán", "volcan", "Vulkan", "vulcão"}, {"island", "isla", "île", "Insel", "ilha"}, {"fire", "fuego", "feu", "Feuer", "fogo"}, {"wave", "ola", "vague", "Welle", "onda"},
	{"house", "casa", "maison", "Haus", "casa"}, {"castle", "castillo", "château", "Burg|Schloss", "castelo"}, {"bridge", "puente", "pont", "Brücke", "ponte"}, {"lighthouse", "faro", "phare", "Leuchtturm", "farol"},
	{"tent", "tienda|carpa", "tente", "Zelt", "barraca|tenda"}, {"door", "puerta", "porte", "Tür", "porta"}, {"window", "ventana", "fenêtre", "Fenster", "janela"}, {"ladder", "escalera", "échelle", "Leiter", "escada"},
	{"chair", "silla", "chaise", "Stuhl", "cadeira"}, {"bed", "cama", "lit", "Bett", "cama"}, {"lamp", "lámpara", "lampe", "Lampe", "lâmpada|luminária"}, {"key", "llave", "clé|clef", "Schlüssel", "chave"},
	{"clock", "reloj", "horloge", "Uhr", "relógio"}, {"book", "libro", "livre", "Buch", "livro"}, {"pencil", "lápiz", "crayon", "Bleistift|Stift", "lápis"}, {"scissors", "tijeras", "ciseaux", "Schere", "tesoura"},
	{"umbrella", "paraguas", "parapluie", "Regenschirm|Schirm", "guarda-chuva"}, {"glasses", "gafas|lentes|anteojos", "lunettes", "Brille", "óculos"}, {"hat", "sombrero|gorro", "chapeau", "Hut", "chapéu"}, {"shoe", "zapato", "chaussure", "Schuh", "sapato"},
	{"sock", "calcetín|media", "chaussette", "Socke", "meia"}, {"crown", "corona", "couronne", "Krone", "coroa"}, {"ring", "anillo", "bague|anneau", "Ring", "anel"}, {"balloon", "globo", "ballon", "Ballon|Luftballon", "balão"},
	{"guitar", "guitarra", "guitare", "Gitarre", "violão|guitarra"}, {"drum", "tambor", "tambour", "Trommel", "tambor"}, {"piano", "piano", "piano", "Klavier", "piano"}, {"ball", "pelota|balón", "balle|ballon", "Ball", "bola"},
	{"kite", "cometa|papalote|barrilete", "cerf-volant", "Drachen", "pipa|papagaio"}, {"robot", "robot", "robot", "Roboter", "robô"}, {"ghost", "fantasma", "fantôme", "Geist|Gespenst", "fantasma"}, {"dragon", "dragón", "dragon", "Drache", "dragão"},
	{"car", "coche|carro|auto", "voiture", "Auto", "carro"}, {"bicycle", "bicicleta|bici", "vélo|bicyclette", "Fahrrad", "bicicleta"}, {"train", "tren", "train", "Zug", "trem"}, {"boat", "barco|bote", "bateau", "Boot|Schiff", "barco"},
	{"plane", "avión", "avion", "Flugzeug", "avião"}, {"rocket", "cohete", "fusée", "Rakete", "foguete"}, {"anchor", "ancla", "ancre", "Anker", "âncora"}, {"wheel", "rueda", "roue", "Rad", "roda"},
	{"apple", "manzana", "pomme", "Apfel", "maçã"}, {"banana", "plátano|banana", "banane", "Banane", "banana"}, {"pizza", "pizza", "pizza", "Pizza", "pizza"}, {"cake", "pastel|tarta|torta", "gâteau", "Kuchen|Torte", "bolo"},
	{"egg", "huevo", "œuf", "Ei", "ovo"}, {"cheese", "queso", "fromage", "Käse", "queijo"}, {"ice cream", "helado", "glace", "Eis", "sorvete"}, {"carrot", "zanahoria", "carotte", "Karotte|Möhre", "cenoura"},
	{"cup", "taza", "tasse", "Tasse", "xícara|caneca"}, {"fork", "tenedor", "fourchette", "Gabel", "garfo"}, {"heart", "corazón", "cœur", "Herz", "coração"}, {"eye", "ojo", "œil", "Auge", "olho"},
	{"hand", "mano", "main", "Hand", "mão"}, {"tooth", "diente|muela", "dent", "Zahn", "dente"}, {"nose", "nariz", "nez", "Nase", "nariz"}, {"candle", "vela", "bougie", "Kerze", "vela"},
}
