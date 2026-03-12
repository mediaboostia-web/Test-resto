import { CartItem } from '../store/useCartStore';

export const WHATSAPP_NUMBER = '+24162451522';

export interface OrderDetails {
  nom: string;
  telephone: string;
  adresse: string;
  quartier: string;
  instructions: string;
}

export const formatWhatsAppOrder = (items: CartItem[], details: OrderDetails, total: number) => {
  let message = `Bonjour Resto Gabon,\n\nJe souhaite commander :\n\n`;
  
  items.forEach(item => {
    message += `- ${item.quantity}x ${item.title} (${(item.price * item.quantity).toLocaleString('fr-FR')} FCFA)\n`;
  });
  
  message += `\n*Total : ${total.toLocaleString('fr-FR')} FCFA*\n\n`;
  message += `*Informations de livraison :*\n`;
  message += `Nom : ${details.nom}\n`;
  message += `Téléphone : ${details.telephone}\n`;
  message += `Quartier : ${details.quartier}\n`;
  message += `Adresse : ${details.adresse}\n`;
  
  if (details.instructions) {
    message += `Instructions : ${details.instructions}\n`;
  }
  
  message += `\nMéthode de paiement : Paiement à la livraison (Espèces)`;

  return encodeURIComponent(message);
};

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${message}`;
};
