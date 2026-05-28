export type DrawProduct = {
  id: string;
  name: string;
  condition: "Nuevo" | "Usado";
  category: string;
  ticketPrice: string;
  soldTickets: number;
  totalTickets: number;
  endsIn: string;
  remainingTickets: number;
  lastTicketSeconds: number;
  viewers: number;
  urgency: "En vivo" | "Ultimos tickets" | "Quedan pocos";
  participation: "Alta participacion" | "Participacion activa";
  image: string;
};

export const draws: DrawProduct[] = [
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    condition: "Nuevo",
    category: "Tecnologia",
    ticketPrice: "$1.000",
    soldTickets: 842,
    totalTickets: 1000,
    endsIn: "02h 18m",
    remainingTickets: 8,
    lastTicketSeconds: 12,
    viewers: 248,
    urgency: "Quedan pocos",
    participation: "Alta participacion",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "playstation-5",
    name: "PlayStation 5",
    condition: "Nuevo",
    category: "Gaming",
    ticketPrice: "$1.500",
    soldTickets: 624,
    totalTickets: 900,
    endsIn: "05h 42m",
    remainingTickets: 12,
    lastTicketSeconds: 18,
    viewers: 312,
    urgency: "Ultimos tickets",
    participation: "Alta participacion",
    image:
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "zapatillas-nike",
    name: "Zapatillas Nike",
    condition: "Nuevo",
    category: "Moda",
    ticketPrice: "$1.000",
    soldTickets: 318,
    totalTickets: 650,
    endsIn: "09h 10m",
    remainingTickets: 34,
    lastTicketSeconds: 25,
    viewers: 96,
    urgency: "En vivo",
    participation: "Participacion activa",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "bicicleta-mtb-usada",
    name: "Bicicleta MTB usada",
    condition: "Usado",
    category: "Outdoor",
    ticketPrice: "$1.000",
    soldTickets: 201,
    totalTickets: 480,
    endsIn: "12h 25m",
    remainingTickets: 41,
    lastTicketSeconds: 37,
    viewers: 74,
    urgency: "En vivo",
    participation: "Participacion activa",
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "notebook-gamer-usado",
    name: "Notebook gamer usado",
    condition: "Usado",
    category: "Computacion",
    ticketPrice: "$2.000",
    soldTickets: 733,
    totalTickets: 1100,
    endsIn: "18h 03m",
    remainingTickets: 19,
    lastTicketSeconds: 16,
    viewers: 186,
    urgency: "Quedan pocos",
    participation: "Alta participacion",
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "smart-tv-nuevo",
    name: "Smart TV nuevo",
    condition: "Nuevo",
    category: "Hogar",
    ticketPrice: "$1.500",
    soldTickets: 456,
    totalTickets: 720,
    endsIn: "21h 56m",
    remainingTickets: 27,
    lastTicketSeconds: 31,
    viewers: 141,
    urgency: "En vivo",
    participation: "Participacion activa",
    image:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1200&q=85",
  },
];

export const liveActivities = [
  "Rodrigo compro ticket #84",
  "Ticket confirmado para PlayStation 5",
  "Quedan 12 tickets para PS5",
  "Camila gano un iPhone",
  "Nuevo sorteo publicado",
  "Matias compro ticket #217",
  "248 personas viendo el iPhone 15 Pro",
  "Alta participacion en Notebook gamer",
  "Valentina compro ticket #108",
];

export const winners = [
  {
    name: "Camila R.",
    prize: "iPhone 14 Pro",
    city: "Santiago",
    ticket: "#0482",
  },
  {
    name: "Matias V.",
    prize: "PlayStation 5",
    city: "Valparaiso",
    ticket: "#0916",
  },
  {
    name: "Sofia M.",
    prize: "Smart TV 55",
    city: "Concepcion",
    ticket: "#0264",
  },
];
