import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  MessageCircle,
  ShieldAlert,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD } from '../data/mockData';
import { Order } from '../types';
import { buildWhatsAppOrderText, formatFCFA } from '../utils/format';

const TIME_SLOTS = [
  'Matin (09h – 12h)',
  'Après-midi (13h – 17h)',
  'Soirée (17h – 20h)',
];

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    customer,
    addresses,
    campaigns,
    appliedPromoCode,
    createOrder,
    navigate,
    showToast,
  } = useStore();

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];
  const tomorrowIso = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  }, []);

  const [customerName, setCustomerName] = useState(customer.fullName);
  const [phone, setPhone] = useState(customer.phone);
  const [zoneId, setZoneId] = useState(defaultAddr?.zoneId || DELIVERY_ZONES[0].id);
  const [address, setAddress] = useState(defaultAddr?.address || '');
  const [deliveryDate, setDeliveryDate] = useState(tomorrowIso);
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [recipientName, setRecipientName] = useState(
    defaultAddr?.recipientName || ''
  );
  const [instructions, setInstructions] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [whatsappMessage, setWhatsappMessage] = useState<string | null>(null);

  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === zoneId) || DELIVERY_ZONES[0];

  const activeCampaign = campaigns.find(
    (c) => c.code === appliedPromoCode && c.active
  );
  const discount = activeCampaign
    ? Math.round((cartSubtotal * activeCampaign.discountPercent) / 100)
    : 0;
  const deliveryFee =
    cartSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : selectedZone.fee;
  const total = Math.max(0, cartSubtotal - discount + deliveryFee);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Veuillez saisir votre nom complet.';
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (cleanPhone.length < 8) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide (ex. +229 01 97 ...).';
    }
    if (!address.trim() || address.trim().length < 6) {
      nextErrors.address = 'Veuillez préciser le quartier et l’adresse de livraison.';
    }
    if (!deliveryDate) {
      nextErrors.deliveryDate = 'Veuillez choisir une date de livraison.';
    }
    if (recipientName.trim().length < 2) {
      nextErrors.recipientName = 'Veuillez indiquer le nom du destinataire.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmitOrder = (channel: 'Démonstration Web' | 'WhatsApp') => {
    if (!validate()) {
      showToast('Veuillez corriger les champs indiqués dans le formulaire.', 'error');
      return;
    }

    const deliveryDetails = {
      customerName: customerName.trim(),
      phone: phone.trim(),
      zoneId: selectedZone.id,
      zoneLabel: selectedZone.label,
      address: address.trim(),
      deliveryDate,
      preferredTime,
      recipientName: recipientName.trim(),
      instructions: instructions.trim() || undefined,
    };

    const previewItems = [...cart];
    const order = createOrder({
      delivery: deliveryDetails,
      channel,
      discount,
    });

    if (channel === 'WhatsApp') {
      const msg = buildWhatsAppOrderText({
        orderNumber: order.orderNumber,
        items: previewItems,
        subtotal: order.subtotal,
        deliveryFee: order.deliveryFee,
        discount: order.discount,
        total: order.total,
        delivery: deliveryDetails,
      });
      setWhatsappMessage(msg);
    }

    setConfirmedOrder(order);
    showToast(`Demande ${order.orderNumber} enregistrée (démonstration).`);
  };

  const copyWhatsAppText = async () => {
    if (!whatsappMessage) return;
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      showToast('Récapitulatif WhatsApp copié dans le presse-papiers.');
    } catch {
      showToast('Copie manuelle disponible dans le cadre ci-dessus.', 'info');
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="bg-white border border-[#34483D]/15 rounded-md p-6 sm:p-10 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#A8B99A]/25 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6 text-[#34483D]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68]">
                Enregistrement de démonstration
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#542A3A] mt-1">
                Demande de commande {confirmedOrder.orderNumber} créée
              </h1>
              <p className="text-sm text-[#34483D]/80 mt-2 leading-relaxed">
                Cette boutique fonctionne en mode démonstration : aucune transaction bancaire réelle n’a été débitée et aucune expédition réelle n’a été déclenchée. Vous pouvez suivre cette demande dans votre Espace Client et dans l’Espace Administration.
              </p>
            </div>
          </div>

          {/* WhatsApp Message Box if chosen */}
          {whatsappMessage && (
            <div className="bg-[#FFF8F1] border border-[#34483D]/15 rounded-md p-5 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]">
                  Message WhatsApp prêt à envoyer
                </p>
                <button
                  type="button"
                  onClick={copyWhatsAppText}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C83E68] hover:underline cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copier le texte</span>
                </button>
              </div>
              <pre className="text-xs text-[#34483D] whitespace-pre-wrap font-sans bg-white p-4 rounded border border-[#34483D]/10">
                {whatsappMessage}
              </pre>
            </div>
          )}

          {/* Summary Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#34483D]/10 text-sm">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60">
                Coordonnées de livraison
              </p>
              <p className="font-semibold text-[#542A3A]">
                Pour : {confirmedOrder.delivery.recipientName}
              </p>
              <p className="text-[#34483D]/80">{confirmedOrder.delivery.address}</p>
              <p className="text-[#34483D]/80">{confirmedOrder.delivery.zoneLabel}</p>
              <p className="text-[#34483D]/80">
                {confirmedOrder.delivery.deliveryDate} · {confirmedOrder.delivery.preferredTime}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60">
                Montant estimé
              </p>
              {confirmedOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between text-xs text-[#34483D]">
                  <span>
                    {item.quantity} × {item.name} ({item.size})
                  </span>
                  <span className="tabular-nums font-medium">
                    {formatFCFA(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="pt-2 border-t border-[#34483D]/10 flex justify-between font-bold text-[#542A3A]">
                <span>Total (démonstration)</span>
                <span className="tabular-nums">{formatFCFA(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/compte?tab=orders')}
              className="px-6 py-3 bg-[#34483D] hover:bg-[#542A3A] text-white text-sm font-semibold rounded-md cursor-pointer"
            >
              Suivre dans Mon Compte
            </button>
            <button
              type="button"
              onClick={() => navigate('/bouquets')}
              className="px-6 py-3 border border-[#34483D]/25 text-[#34483D] hover:bg-[#FFF8F1] text-sm font-semibold rounded-md cursor-pointer"
            >
              Retourner à la boutique
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#542A3A]">
          Aucun article à commander
        </h1>
        <p className="text-sm text-[#34483D]/75 mt-2 mb-6">
          Ajoutez d’abord un bouquet à votre panier pour planifier votre livraison.
        </p>
        <button
          type="button"
          onClick={() => navigate('/bouquets')}
          className="px-6 py-3 bg-[#C83E68] text-white text-sm font-semibold rounded-md cursor-pointer"
        >
          Voir nos bouquets
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="border-b border-[#34483D]/12 pb-6 mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68] mb-1.5">
          Expérience Livraison &amp; Validation
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#542A3A]">
          Planifier la livraison FLORÉA
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Form Left */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quick Address Fill */}
          {addresses.length > 0 && (
            <div className="bg-white border border-[#34483D]/10 rounded-md p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/65 mb-3">
                Adresses enregistrées
              </p>
              <div className="flex flex-wrap gap-2">
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      setZoneId(addr.zoneId);
                      setAddress(addr.address);
                      setRecipientName(addr.recipientName);
                      setPhone(addr.phone);
                      showToast(`Adresse « ${addr.label} » appliquée.`, 'info');
                    }}
                    className="px-3.5 py-2 text-xs font-semibold bg-[#FFF8F1] hover:border-[#C83E68] border border-[#34483D]/15 rounded-md text-[#34483D] cursor-pointer"
                  >
                    {addr.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white border border-[#34483D]/10 rounded-md p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
              01. Vos coordonnées
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="chk-name"
                  className="block text-xs font-semibold text-[#34483D] mb-1.5"
                >
                  Nom complet *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm focus:outline-none focus:border-[#C83E68]"
                />
                {errors.customerName && (
                  <p className="text-xs text-[#C83E68] mt-1">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="chk-phone"
                  className="block text-xs font-semibold text-[#34483D] mb-1.5"
                >
                  Téléphone (Bénin / WhatsApp) *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+229 01 97 ..."
                  className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm tabular-nums focus:outline-none focus:border-[#C83E68]"
                />
                {errors.phone && (
                  <p className="text-xs text-[#C83E68] mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-[#34483D]/10 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                02. Détails de la livraison
              </h2>

              <div>
                <label
                  htmlFor="chk-recipient"
                  className="block text-xs font-semibold text-[#34483D] mb-1.5"
                >
                  Nom du destinataire *
                </label>
                <input
                  id="chk-recipient"
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Personne qui recevra les fleurs"
                  className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm focus:outline-none focus:border-[#C83E68]"
                />
                {errors.recipientName && (
                  <p className="text-xs text-[#C83E68] mt-1">{errors.recipientName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="chk-zone"
                  className="block text-xs font-semibold text-[#34483D] mb-1.5"
                >
                  Zone géographique *
                </label>
                <select
                  id="chk-zone"
                  value={zoneId}
                  onChange={(e) => setZoneId(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm focus:outline-none focus:border-[#C83E68]"
                >
                  {DELIVERY_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.label} — {formatFCFA(z.fee)} ({z.eta})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="chk-address"
                  className="block text-xs font-semibold text-[#34483D] mb-1.5"
                >
                  Quartier, rue &amp; repères précis *
                </label>
                <input
                  id="chk-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ex. Haie Vive, Rue des Cocotiers, face..."
                  className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm focus:outline-none focus:border-[#C83E68]"
                />
                {errors.address && (
                  <p className="text-xs text-[#C83E68] mt-1">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="chk-date"
                    className="block text-xs font-semibold text-[#34483D] mb-1.5"
                  >
                    Date souhaitée *
                  </label>
                  <input
                    id="chk-date"
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm tabular-nums focus:outline-none focus:border-[#C83E68]"
                  />
                  {errors.deliveryDate && (
                    <p className="text-xs text-[#C83E68] mt-1">{errors.deliveryDate}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="chk-slot"
                    className="block text-xs font-semibold text-[#34483D] mb-1.5"
                  >
                    Créneau horaire préféré
                  </label>
                  <select
                    id="chk-slot"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm focus:outline-none focus:border-[#C83E68]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="chk-inst"
                  className="block text-xs font-semibold text-[#34483D] mb-1.5"
                >
                  Instructions spéciales pour le livreur
                </label>
                <textarea
                  id="chk-inst"
                  rows={2}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Effet surprise souhaité, code portail, numéro secondaire..."
                  className="w-full px-3.5 py-2.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm focus:outline-none focus:border-[#C83E68]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Summary & Submission Right */}
        <aside className="lg:col-span-5 bg-white border border-[#34483D]/15 rounded-md p-6 sm:p-7 space-y-5 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
            Récapitulatif de commande
          </h2>

          <div className="divide-y divide-[#34483D]/10 max-h-64 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.id} className="py-3 flex justify-between gap-3 text-sm">
                <div>
                  <p className="font-semibold text-[#542A3A]">
                    {item.quantity} × {item.name}
                  </p>
                  <p className="text-xs text-[#34483D]/70">{item.size}</p>
                </div>
                <span className="font-semibold text-[#34483D] tabular-nums shrink-0">
                  {formatFCFA(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#34483D]/10 space-y-2 text-sm">
            <div className="flex justify-between text-[#34483D]/80">
              <span>Sous-total</span>
              <span className="tabular-nums font-semibold">
                {formatFCFA(cartSubtotal)}
              </span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#C83E68]">
                <span>Remise ({activeCampaign?.code})</span>
                <span className="tabular-nums font-semibold">
                  -{formatFCFA(discount)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-[#34483D]/80">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#A8B99A]" />
                <span>Livraison ({selectedZone.eta})</span>
              </span>
              <span className="tabular-nums font-semibold">
                {deliveryFee === 0 ? 'Offerte' : formatFCFA(deliveryFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#34483D]/15 flex items-baseline justify-between">
              <span className="font-semibold text-[#542A3A]">Total estimé</span>
              <span className="font-serif text-2xl font-bold text-[#542A3A] tabular-nums">
                {formatFCFA(total)}
              </span>
            </div>
          </div>

          <div className="bg-[#FFF8F1] border border-[#34483D]/10 rounded p-3.5 flex items-start gap-2.5 text-xs text-[#34483D]/80">
            <ShieldAlert className="w-4 h-4 text-[#C83E68] shrink-0 mt-0.5" />
            <span>
              Mode démonstration : la validation enregistre votre demande localement sans prélèvement bancaire ni paiement réel.
            </span>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleSubmitOrder('Démonstration Web')}
              className="w-full h-12 px-5 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
            >
              Enregistrer ma demande (Démonstration)
            </button>

            <button
              type="button"
              onClick={() => handleSubmitOrder('WhatsApp')}
              className="w-full h-12 px-5 bg-[#34483D] hover:bg-[#542A3A] text-white text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Préparer la commande via WhatsApp</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
