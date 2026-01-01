import { PrismaClient, CardCategory } from "@prisma/client";

const prisma = new PrismaClient();

// ============================================
// CARTES TIMES UP PRÉ-DÉFINIES
// Plus de 100 cartes variées et amusantes
// ============================================

const predefinedCards: Array<{
  text: string;
  category: CardCategory;
  difficulty: number;
}> = [
  // ============================================
  // CÉLÉBRITÉS (CELEBRITY)
  // ============================================
  { text: "Beyoncé", category: "CELEBRITY", difficulty: 1 },
  { text: "Elon Musk", category: "CELEBRITY", difficulty: 1 },
  { text: "Taylor Swift", category: "CELEBRITY", difficulty: 1 },
  { text: "Cristiano Ronaldo", category: "CELEBRITY", difficulty: 1 },
  { text: "Kim Kardashian", category: "CELEBRITY", difficulty: 1 },
  { text: "Barack Obama", category: "CELEBRITY", difficulty: 1 },
  { text: "Rihanna", category: "CELEBRITY", difficulty: 1 },
  { text: "David Beckham", category: "CELEBRITY", difficulty: 1 },
  { text: "Oprah Winfrey", category: "CELEBRITY", difficulty: 2 },
  { text: "Bill Gates", category: "CELEBRITY", difficulty: 2 },
  { text: "Emmanuel Macron", category: "CELEBRITY", difficulty: 2 },
  { text: "Jeff Bezos", category: "CELEBRITY", difficulty: 2 },
  { text: "Shakira", category: "CELEBRITY", difficulty: 1 },
  { text: "Drake", category: "CELEBRITY", difficulty: 1 },
  { text: "Kanye West", category: "CELEBRITY", difficulty: 1 },
  { text: "Ariana Grande", category: "CELEBRITY", difficulty: 1 },
  { text: "Justin Bieber", category: "CELEBRITY", difficulty: 1 },
  { text: "Lady Gaga", category: "CELEBRITY", difficulty: 1 },
  { text: "Ed Sheeran", category: "CELEBRITY", difficulty: 1 },
  { text: "Dua Lipa", category: "CELEBRITY", difficulty: 1 },

  // ============================================
  // PERSONNAGES FICTIFS (FICTIONAL)
  // ============================================
  { text: "Harry Potter", category: "FICTIONAL", difficulty: 1 },
  { text: "Dark Vador", category: "FICTIONAL", difficulty: 1 },
  { text: "Pikachu", category: "FICTIONAL", difficulty: 1 },
  { text: "Spider-Man", category: "FICTIONAL", difficulty: 1 },
  { text: "Mickey Mouse", category: "FICTIONAL", difficulty: 1 },
  { text: "Shrek", category: "FICTIONAL", difficulty: 1 },
  { text: "Elsa (La Reine des Neiges)", category: "FICTIONAL", difficulty: 1 },
  { text: "Batman", category: "FICTIONAL", difficulty: 1 },
  { text: "Super Mario", category: "FICTIONAL", difficulty: 1 },
  { text: "Gandalf", category: "FICTIONAL", difficulty: 2 },
  { text: "Hermione Granger", category: "FICTIONAL", difficulty: 1 },
  { text: "Iron Man", category: "FICTIONAL", difficulty: 1 },
  { text: "Bugs Bunny", category: "FICTIONAL", difficulty: 2 },
  { text: "Sonic le Hérisson", category: "FICTIONAL", difficulty: 1 },
  { text: "Cendrillon", category: "FICTIONAL", difficulty: 1 },
  { text: "Homer Simpson", category: "FICTIONAL", difficulty: 1 },
  { text: "Joker", category: "FICTIONAL", difficulty: 1 },
  { text: "Thanos", category: "FICTIONAL", difficulty: 2 },
  { text: "Yoda", category: "FICTIONAL", difficulty: 1 },
  { text: "Gollum", category: "FICTIONAL", difficulty: 2 },
  { text: "Buzz l'Éclair", category: "FICTIONAL", difficulty: 1 },
  { text: "Dora l'exploratrice", category: "FICTIONAL", difficulty: 1 },
  { text: "Bob l'Éponge", category: "FICTIONAL", difficulty: 1 },
  { text: "Winnie l'Ourson", category: "FICTIONAL", difficulty: 1 },
  { text: "Astérix", category: "FICTIONAL", difficulty: 2 },
  { text: "Tintin", category: "FICTIONAL", difficulty: 2 },

  // ============================================
  // PERSONNAGES HISTORIQUES (HISTORICAL)
  // ============================================
  { text: "Napoléon Bonaparte", category: "HISTORICAL", difficulty: 1 },
  { text: "Cléopâtre", category: "HISTORICAL", difficulty: 1 },
  { text: "Albert Einstein", category: "HISTORICAL", difficulty: 1 },
  { text: "Léonard de Vinci", category: "HISTORICAL", difficulty: 2 },
  { text: "Marie Curie", category: "HISTORICAL", difficulty: 2 },
  { text: "Jules César", category: "HISTORICAL", difficulty: 2 },
  { text: "Jeanne d'Arc", category: "HISTORICAL", difficulty: 2 },
  { text: "Martin Luther King", category: "HISTORICAL", difficulty: 2 },
  { text: "Abraham Lincoln", category: "HISTORICAL", difficulty: 2 },
  { text: "Mahatma Gandhi", category: "HISTORICAL", difficulty: 2 },
  { text: "Charles de Gaulle", category: "HISTORICAL", difficulty: 2 },
  { text: "Marie-Antoinette", category: "HISTORICAL", difficulty: 2 },
  { text: "Louis XIV", category: "HISTORICAL", difficulty: 2 },
  { text: "Mozart", category: "HISTORICAL", difficulty: 2 },
  { text: "Vincent Van Gogh", category: "HISTORICAL", difficulty: 2 },
  { text: "Pablo Picasso", category: "HISTORICAL", difficulty: 2 },
  { text: "William Shakespeare", category: "HISTORICAL", difficulty: 2 },
  { text: "Christophe Colomb", category: "HISTORICAL", difficulty: 2 },
  { text: "Charlemagne", category: "HISTORICAL", difficulty: 3 },
  { text: "Alexandre le Grand", category: "HISTORICAL", difficulty: 3 },

  // ============================================
  // SPORTIFS (SPORTS)
  // ============================================
  { text: "Lionel Messi", category: "SPORTS", difficulty: 1 },
  { text: "Kylian Mbappé", category: "SPORTS", difficulty: 1 },
  { text: "Zinédine Zidane", category: "SPORTS", difficulty: 1 },
  { text: "LeBron James", category: "SPORTS", difficulty: 1 },
  { text: "Serena Williams", category: "SPORTS", difficulty: 1 },
  { text: "Roger Federer", category: "SPORTS", difficulty: 1 },
  { text: "Usain Bolt", category: "SPORTS", difficulty: 1 },
  { text: "Michael Jordan", category: "SPORTS", difficulty: 1 },
  { text: "Rafael Nadal", category: "SPORTS", difficulty: 1 },
  { text: "Neymar", category: "SPORTS", difficulty: 1 },
  { text: "Mike Tyson", category: "SPORTS", difficulty: 2 },
  { text: "Lewis Hamilton", category: "SPORTS", difficulty: 2 },
  { text: "Tony Parker", category: "SPORTS", difficulty: 2 },
  { text: "Antoine Griezmann", category: "SPORTS", difficulty: 1 },
  { text: "Karim Benzema", category: "SPORTS", difficulty: 1 },

  // ============================================
  // MUSICIENS/ARTISTES (MUSIC)
  // ============================================
  { text: "Michael Jackson", category: "MUSIC", difficulty: 1 },
  { text: "Elvis Presley", category: "MUSIC", difficulty: 1 },
  { text: "Madonna", category: "MUSIC", difficulty: 1 },
  { text: "Eminem", category: "MUSIC", difficulty: 1 },
  { text: "Céline Dion", category: "MUSIC", difficulty: 1 },
  { text: "Bruno Mars", category: "MUSIC", difficulty: 1 },
  { text: "Freddie Mercury", category: "MUSIC", difficulty: 2 },
  { text: "Bob Marley", category: "MUSIC", difficulty: 1 },
  { text: "Adele", category: "MUSIC", difficulty: 1 },
  { text: "The Weeknd", category: "MUSIC", difficulty: 1 },
  { text: "Post Malone", category: "MUSIC", difficulty: 2 },
  { text: "Billie Eilish", category: "MUSIC", difficulty: 1 },
  { text: "David Bowie", category: "MUSIC", difficulty: 2 },
  { text: "Prince", category: "MUSIC", difficulty: 2 },
  { text: "Johnny Hallyday", category: "MUSIC", difficulty: 2 },

  // ============================================
  // ACTEURS/FILMS (MOVIE)
  // ============================================
  { text: "Leonardo DiCaprio", category: "MOVIE", difficulty: 1 },
  { text: "Brad Pitt", category: "MOVIE", difficulty: 1 },
  { text: "Angelina Jolie", category: "MOVIE", difficulty: 1 },
  { text: "Tom Cruise", category: "MOVIE", difficulty: 1 },
  { text: "Meryl Streep", category: "MOVIE", difficulty: 2 },
  { text: "Johnny Depp", category: "MOVIE", difficulty: 1 },
  { text: "Scarlett Johansson", category: "MOVIE", difficulty: 1 },
  { text: "Robert Downey Jr.", category: "MOVIE", difficulty: 1 },
  { text: "Dwayne Johnson (The Rock)", category: "MOVIE", difficulty: 1 },
  { text: "Will Smith", category: "MOVIE", difficulty: 1 },
  { text: "Jennifer Lawrence", category: "MOVIE", difficulty: 1 },
  { text: "Tom Hanks", category: "MOVIE", difficulty: 1 },
  { text: "Julia Roberts", category: "MOVIE", difficulty: 2 },
  { text: "Jean Dujardin", category: "MOVIE", difficulty: 2 },
  { text: "Omar Sy", category: "MOVIE", difficulty: 1 },
  { text: "Marion Cotillard", category: "MOVIE", difficulty: 2 },
  { text: "Gérard Depardieu", category: "MOVIE", difficulty: 2 },
  { text: "Timothée Chalamet", category: "MOVIE", difficulty: 1 },
  { text: "Zendaya", category: "MOVIE", difficulty: 1 },
  { text: "Chris Hemsworth", category: "MOVIE", difficulty: 1 },

  // ============================================
  // DIVERS (MISC)
  // ============================================
  { text: "Le Père Noël", category: "MISC", difficulty: 1 },
  { text: "Mère Teresa", category: "MISC", difficulty: 2 },
  { text: "Le Dalaï-Lama", category: "MISC", difficulty: 2 },
  { text: "Le Pape François", category: "MISC", difficulty: 2 },
  { text: "Stephen Hawking", category: "MISC", difficulty: 2 },
  { text: "Greta Thunberg", category: "MISC", difficulty: 1 },
  { text: "Mark Zuckerberg", category: "MISC", difficulty: 2 },
  { text: "Steve Jobs", category: "MISC", difficulty: 2 },
  { text: "Banksy", category: "MISC", difficulty: 3 },
  { text: "Coco Chanel", category: "MISC", difficulty: 2 },
];

async function main() {
  console.log("🌱 Début du seeding de la base de données...");

  // Supprimer les anciennes données
  console.log("🗑️  Suppression des anciennes cartes pré-définies...");
  await prisma.predefinedCard.deleteMany();

  // Insérer les nouvelles cartes
  console.log(`📝 Insertion de ${predefinedCards.length} cartes pré-définies...`);
  
  const createdCards = await prisma.predefinedCard.createMany({
    data: predefinedCards,
    skipDuplicates: true,
  });

  console.log(`✅ ${createdCards.count} cartes créées avec succès!`);

  // Statistiques par catégorie
  const stats = await prisma.predefinedCard.groupBy({
    by: ["category"],
    _count: { category: true },
  });

  console.log("\n📊 Répartition par catégorie:");
  stats.forEach((stat) => {
    console.log(`   - ${stat.category}: ${stat._count.category} cartes`);
  });

  // Statistiques par difficulté
  const difficultyStats = await prisma.predefinedCard.groupBy({
    by: ["difficulty"],
    _count: { difficulty: true },
  });

  console.log("\n📈 Répartition par difficulté:");
  difficultyStats.forEach((stat) => {
    const label = stat.difficulty === 1 ? "Facile" : stat.difficulty === 2 ? "Moyen" : "Difficile";
    console.log(`   - ${label}: ${stat._count.difficulty} cartes`);
  });

  console.log("\n🎉 Seeding terminé avec succès!");
}

main()
  .catch((e) => {
    console.error("❌ Erreur lors du seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
