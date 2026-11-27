import { CartItem, DeliveryDetails } from '../types';

export function formatFCFA(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = new Intl.NumberFormat('fr-FR').format(rounded);
  return `${formatted} FCFA`;
}

export function formatDateFr(isoOrDate: string): string {
  const date = new Date(isoOrDate);
  if (Number.isNaN(date.getTime())) {
    return isoOrDate;
  }
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function buildWhatsAppOrderText(params: {
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  delivery: DeliveryDetails;
}): string {
  const lines: string[] = [
    `Bonjour FLORÉA,`,
    `Je souhaite soumettre cette demande de commande (Démonstration ${params.orderNumber}) :`,
    ``,
    `ARTICLES :`,
  ];

  params.items.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. ${item.name} (${item.size}) x${item.quantity} — ${formatFCFA(item.unitPrice * item.quantity)}`
    );
    if (item.customDetails) {
      const stems = item.customDetails.flowers
        .map((f) => `${f.quantity} ${f.name}`)
        .join(', ');
      lines.push(
        `   Composition : ${stems} · Papier : ${item.customDetails.wrapping} · Ruban : ${item.customDetails.ribbon}`
      );
    }
    if (item.message) {
      lines.push(`   Mot : "${item.message}"`);
    }
  });

  lines.push(``);
  lines.push(`Sous-total : ${formatFCFA(params.subtotal)}`);
  lines.push(
    `Livraison (${params.delivery.zoneLabel}) : ${
      params.deliveryFee === 0 ? 'Offerte' : formatFCFA(params.deliveryFee)
    }`
  );
  if (params.discount > 0) {
    lines.push(`Remise promotionnelle : -${formatFCFA(params.discount)}`);
  }
  lines.push(`TOTAL ESTIMÉ : ${formatFCFA(params.total)}`);
  lines.push(``);
  lines.push(`LIVRAISON :`);
  lines.push(`Client : ${params.delivery.customerName} (${params.delivery.phone})`);
  lines.push(`Destinataire : ${params.delivery.recipientName}`);
  lines.push(`Adresse : ${params.delivery.address}`);
  lines.push(`Date souhaitée : ${params.delivery.deliveryDate} (${params.delivery.preferredTime})`);
  if (params.delivery.instructions) {
    lines.push(`Instructions : ${params.delivery.instructions}`);
  }

  return lines.join('\n');
}
