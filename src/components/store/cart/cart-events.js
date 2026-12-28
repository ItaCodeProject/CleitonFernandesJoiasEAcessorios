// Evento para abrir o carrinho a partir de qualquer tela (ex.: "Adicionar ao carrinho").
export const CART_OPEN_EVENT = "cf-cart-open";

export function openCart() {
  window.dispatchEvent(new Event(CART_OPEN_EVENT));
}
