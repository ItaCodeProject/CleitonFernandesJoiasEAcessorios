const priceFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const numberFormatter = new Intl.NumberFormat("pt-BR");

/** 189.9 -> "R$ 189,90" */
export function formatPrice(value) {
  return priceFormatter.format(Number(value)).replace(/ /g, " ");
}

/** Preço guardado em centavos: 18990 -> "R$ 189,90" */
export function formatCents(cents) {
  return formatPrice(cents / 100);
}

/** 1248 -> "1.248" */
export function formatNumber(value) {
  return numberFormatter.format(value);
}

const TIME_ZONE = "America/Sao_Paulo";
const dateFormatter = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeZone: TIME_ZONE });
const timeFormatter = new Intl.DateTimeFormat("pt-BR", { timeStyle: "short", timeZone: TIME_ZONE });
const dayKeyFormatter = new Intl.DateTimeFormat("sv-SE", { dateStyle: "short", timeZone: TIME_ZONE });

/** "2026-12-22T13:40:00Z" -> "22/12/2026" */
export function formatDate(value) {
  return dateFormatter.format(new Date(value));
}

/** "2026-12-22T13:40:00Z" -> "22/12/2026 às 10:40" */
export function formatDateTime(value) {
  return `${formatDate(value)} às ${timeFormatter.format(new Date(value))}`;
}

/** Dia no horário de Brasília: "2026-12-22" */
export function dayKey(value) {
  return dayKeyFormatter.format(new Date(value));
}

/** "33900000001" -> "(33) 90000-0001" */
export function formatPhone(digits) {
  return String(digits ?? "").replace(/^(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
}

/** Texto sem acento e em minúsculas, para busca. */
export function normalizeText(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}
