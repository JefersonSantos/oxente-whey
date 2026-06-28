export type Flavor = {
  id: string;
  name: string;
  tagline: string;
  color: string;
  deep: string;
  accent: string;
  fruit: string;
  can: string;
  notes: string;
};

export const flavors: Flavor[] = [
  {
    id: "umbu",
    name: "Umbu",
    tagline: "Acidez limpa. Energia do sertao.",
    color: "#8BAA3F",
    deep: "#1E3A29",
    accent: "#F4E7D0",
    fruit: "/assets/transparent/fruits/umbu.png",
    can: "/assets/transparent/cans/umbu.png",
    notes: "Fresco, verde, nordestino"
  },
  {
    id: "caja",
    name: "Caja",
    tagline: "Sol dourado em alta performance.",
    color: "#E58B1E",
    deep: "#5D3A1A",
    accent: "#FFF1D2",
    fruit: "/assets/transparent/fruits/caja.png",
    can: "/assets/transparent/cans/caja.png",
    notes: "Tropical, vibrante, intenso"
  },
  {
    id: "acerola",
    name: "Acerola",
    tagline: "Explosao vermelha. Rotina no ataque.",
    color: "#C93131",
    deep: "#321512",
    accent: "#FFE1D9",
    fruit: "/assets/transparent/fruits/acerola.png",
    can: "/assets/transparent/cans/acerola.png",
    notes: "Agil, citrico, vivo"
  },
  {
    id: "siriguela",
    name: "Siriguela",
    tagline: "Doce nordestino com final premium.",
    color: "#D86A28",
    deep: "#4A2418",
    accent: "#FFE3BD",
    fruit: "/assets/transparent/fruits/siriguela.png",
    can: "/assets/transparent/cans/siriguela.png",
    notes: "Suave, solar, aromatico"
  },
  {
    id: "graviola",
    name: "Graviola",
    tagline: "Cremosa, leve e naturalmente potente.",
    color: "#B9D66B",
    deep: "#183C30",
    accent: "#F8FFE5",
    fruit: "/assets/transparent/fruits/graviola.png",
    can: "/assets/transparent/cans/graviola.png",
    notes: "Cremoso, leve, tropical"
  },
  {
    id: "cacau",
    name: "Cacau",
    tagline: "Forca densa. Cacau brasileiro.",
    color: "#5D3A1A",
    deep: "#170E09",
    accent: "#F4E7D0",
    fruit: "/assets/transparent/fruits/cacau.png",
    can: "/assets/transparent/cans/cacau.png",
    notes: "Profundo, mineral, forte"
  }
];

export const benefits = [
  "20g Whey",
  "BCAA",
  "Zero Acucar",
  "Baixo em Calorias",
  "Vitaminas",
  "Energia Natural"
];

