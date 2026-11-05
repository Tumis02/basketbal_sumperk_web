export type Sponsor = {
  name: string;
  logo: string;
  url?: string;
};

export const SPONSORS: Sponsor[] = [
   {
    name: "Olomoucký kraj",
    logo: "/sponzori/ol_kraj.png",
    url: "https://www.olkraj.cz/",
  },
  {
    name: "Město Šumperk",
    logo: "/logo_spknew.jpg",
    url: "https://www.sumperk.cz//",
  },
  {
    name: "Národní sportovní agentura",
    logo: "/sponzori/nsa.png",
    url: "https://nsa.gov.cz/",
  },
  {
    name: "MK Fruit",
    logo: "/mk_fruit.png",
    url: "https://www.mkfruit.cz/",
  },
  {
    name: "UVAX",
    logo: "/uvax.jpg",
    url: "https://uvax.cz/",
  }
  
];
