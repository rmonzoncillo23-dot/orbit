import type { DrawProduct } from "@/data/draws";
import { supabase } from "@/lib/supabase";

type ProductRow = {
  id?: string;
  name?: string;
  title?: string;
  condition?: string;
  category?: string;
  image_url?: string;
  image?: string;
  photos?: string[];
};

type DrawRow = {
  id?: string;
  product_id?: string;
  status?: string;
  ticket_price?: number;
  ticket_price_clp?: number;
  price_per_ticket?: number;
  sold_tickets?: number;
  tickets_sold?: number;
  total_tickets?: number;
  ticket_quantity?: number;
  ends_at?: string;
  end_date?: string;
  created_at?: string;
  viewers?: number;
  last_ticket_seconds?: number;
  products?: ProductRow | ProductRow[];
};

const fallbackImage =
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatEndsIn(date?: string) {
  if (!date) {
    return "24h 00m";
  }

  const diffMs = new Date(date).getTime() - Date.now();
  const totalMinutes = Math.max(0, Math.floor(diffMs / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, "0")}h ${String(minutes).padStart(
    2,
    "0",
  )}m`;
}

function normalizeProduct(product?: ProductRow | ProductRow[]) {
  return Array.isArray(product) ? product[0] : product;
}

function normalizeCondition(value?: string): "Nuevo" | "Usado" {
  const normalized = value?.toLowerCase();
  return normalized === "usado" || normalized === "used" ? "Usado" : "Nuevo";
}

function mapDrawToProduct(draw: DrawRow): DrawProduct {
  const product = normalizeProduct(draw.products);
  const totalTickets = draw.total_tickets ?? draw.ticket_quantity ?? 100;
  const soldTickets = draw.sold_tickets ?? draw.tickets_sold ?? 0;
  const remainingTickets = Math.max(0, totalTickets - soldTickets);
  const progress = totalTickets > 0 ? soldTickets / totalTickets : 0;
  const ticketPrice =
    draw.ticket_price ?? draw.ticket_price_clp ?? draw.price_per_ticket ?? 1000;

  return {
    id: String(
      draw.id ?? `${draw.product_id ?? product?.id ?? "draw"}-${draw.created_at ?? "active"}`,
    ),
    name: product?.name ?? product?.title ?? "Producto destacado",
    condition: normalizeCondition(product?.condition),
    category: product?.category ?? "Destacado",
    ticketPrice: formatCurrency(ticketPrice),
    soldTickets,
    totalTickets,
    endsIn: formatEndsIn(draw.ends_at ?? draw.end_date),
    remainingTickets:
      remainingTickets <= 12 ? Math.max(1, remainingTickets) : remainingTickets,
    lastTicketSeconds: draw.last_ticket_seconds ?? 12,
    viewers: draw.viewers ?? Math.max(48, Math.round(90 + progress * 220)),
    urgency:
      remainingTickets <= 12
        ? "Ultimos tickets"
        : progress >= 0.65
          ? "Quedan pocos"
          : "En vivo",
    participation: progress >= 0.55 ? "Alta participacion" : "Participacion activa",
    image: product?.image_url ?? product?.image ?? product?.photos?.[0] ?? fallbackImage,
  };
}

export async function getDrawById(id: string): Promise<DrawProduct | null> {
  if (!supabase) {
    console.error("Missing Supabase environment variables.");
    return null;
  }

  const { data, error } = await supabase
    .from("draws")
    .select(
      `
        *,
        products (
          *
        )
      `,
    )
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error loading draw from Supabase:", error.message);
    return null;
  }

  return mapDrawToProduct(data as DrawRow);
}

export async function getActiveDraws(): Promise<DrawProduct[]> {
  if (!supabase) {
    console.error("Missing Supabase environment variables.");
    return [];
  }

  const { data, error } = await supabase
    .from("draws")
    .select(
      `
        *,
        products (
          *
        )
      `,
    )
    .eq("status", "active")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error loading active draws from Supabase:", error.message);
    return [];
  }

  return ((data ?? []) as DrawRow[]).map(mapDrawToProduct);
}
