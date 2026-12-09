export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  email?: string;
  yearsActive: number;
  languages: string[];
};

export const authors: Author[] = [
  {
    slug: "flare-hostess-csapata",
    name: "Flare Hostess szerkesztői csapat",
    role: "Hostess szakértők és rendezvényszervezők",
    bio: "A Flare Hostess szerkesztői csapata tapasztalt rendezvényszervezőkből, hostess koordinátorokból és marketing szakemberekből áll. Tagjai több száz budapesti eseményen dolgoztak ,  kiállításoktól kongresszusokon át VIP gálákig. A cikkeinket a gyakorlati tapasztalatokra, a legújabb iparági trendekre és a valós ügyféligényekre alapozzuk.",
    expertise: [
      "Hostess szolgáltatás és rendezvényszervezés",
      "VIP protokoll és vendégkezelés",
      "Kiállítás- és konferencia-koordináció",
      "Márkapromóció és aktivációs marketing",
      "Budapesti rendezvényhelyszínek",
      "Többnyelvű eseménykommunikáció"
    ],
    email: "hello@flarehostess.hu",
    yearsActive: 5,
    languages: ["Magyar", "Angol", "Német"]
  }
];

export function getAuthorBySlug(slug: string): Author | undefined {
  return authors.find((a) => a.slug === slug);
}
