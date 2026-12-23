const priceFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const numberFormatter = new Intl.NumberFormat("pt-BR");

/** 189.9 -> "R$ 189,90" */
export function formatPrice(value) {
  return priceFormatter.format(Number(value)).replace(/ /g, " ");
}

/** 1248 -> "1.248" */
export function formatNumber(value) {
  return numberFormatter.format(value);
}

/** Texto sem acento e em minúsculas, para busca. */
export function normalizeText(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}
