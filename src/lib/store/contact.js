// Contatos da loja exibidos no site.
// O número do WhatsApp vem da variável de ambiente WHATSAPP_NUMBER (veja src/lib/store/whatsapp.js).

export const INSTAGRAM_HANDLE =
  "@cleitoncarlosfernandesjoias";
export const INSTAGRAM_URL =
  "https://www.instagram.com/cleitoncarlosfernandesjoias";
export const CITY = "Itanhomi · MG";

/**
 * Link do WhatsApp com a mensagem pronta.
 * Sem número, o WhatsApp abre pedindo para escolher o contato.
 */
export function getWhatsAppUrl(
  message,
  number
) {
  return `https://wa.me/${number ?? ""}?text=${encodeURIComponent(message)}`;
}
