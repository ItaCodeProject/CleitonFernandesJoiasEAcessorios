// Contatos da loja exibidos no site.

// TODO: preencher com o número do vendedor (DDI + DDD + número, só dígitos).
// Enquanto estiver vazio, o WhatsApp abre pedindo para escolher o contato.
const WHATSAPP_NUMBER = "";

export const INSTAGRAM_HANDLE = "@cleitonfernandesjoias";
export const INSTAGRAM_URL = "https://www.instagram.com/cleitonfernandesjoias";
export const CITY = "Itanhomi · MG";

export function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
