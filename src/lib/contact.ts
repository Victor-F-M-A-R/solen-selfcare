export const WHATSAPP_NUMBER = '5511996548758';
export const WHATSAPP_MESSAGE =
  'Olá, gostaria de tirar algumas dúvidas a respeito da automação';

export function getWhatsAppUrl(
  phone: string = WHATSAPP_NUMBER,
  message: string = WHATSAPP_MESSAGE
): string {
  const encodedMessage = message ? encodeURIComponent(message) : '';
  return `https://wa.me/${phone.replace(/\D/g, '')}${
    encodedMessage ? `?text=${encodedMessage}` : ''
  }`;
}
