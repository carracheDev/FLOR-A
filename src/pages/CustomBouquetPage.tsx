import React, { useMemo, useState } from 'react';
import { Check, Minus, Plus, RotateCcw, ShoppingBag } from 'lucide-react';
import { FloralImage } from '../components/ui/FloralImage';
import { useStore } from '../context/StoreContext';
import {
  ATELIER_IMAGE,
  CUSTOM_FLOWERS,
  CUSTOM_RIBBONS,
  CUSTOM_WRAPPINGS,
} from '../data/mockData';
import { formatFCFA } from '../utils/format';

type CustomSizeKey = 'Essentiel' | 'Signature' | 'Majestueux';

const SIZE_CONFIG: {
  key: CustomSizeKey;
  label: string;
  multiplier: number;
  baseFee: number;
  guide: string;
}[] = [
  {
    key: 'Essentiel',
    label: 'Essentiel',
    multiplier: 1,
    baseFee: 3000,
    guide: 'Format délicat idéal dès 7 à 12 tiges',
  },
  {
    key: 'Signature',
    label: 'Signature',
    multiplier: 1,
    baseFee: 5000,
    guide: 'Volume équilibré avec feuillage dense',
  },
  {
    key: 'Majestueux',
    label: 'Majestueux',
    multiplier: 1,
    baseFee: 8500,
    guide: 'Grand bouquet d’apparat et coffret hydratant',
  },
];

export const CustomBouquetPage: React.FC = () => {
  const { addToCart, showToast } = useStore();

  const [stemCounts, setStemCounts] = useState<Record<string, number>>({
    'cf-rose-framboise': 5,
    'cf-pivoine': 3,
    'cf-eucalyptus': 3,
  });
  const [sizeKey, setSizeKey] = useState<CustomSizeKey>('Signature');
  const [wrappingId, setWrappingId] = useState<string>(CUSTOM_WRAPPINGS[0].id);
  const [ribbonId, setRibbonId] = useState<string>(CUSTOM_RIBBONS[0].id);
  const [message, setMessage] = useState('');

  const updateStem = (id: string, delta: number) => {
    setStemCounts((prev) => {
      const nextVal = Math.max(0, Math.min(30, (prev[id] || 0) + delta));
      const updated = { ...prev, [id]: nextVal };
      if (nextVal === 0) delete updated[id];
      return updated;
    });
  };

  const selectedFlowers = useMemo(() => {
    return CUSTOM_FLOWERS.filter((f) => (stemCounts[f.id] || 0) > 0).map((f) => ({
      ...f,
      quantity: stemCounts[f.id] || 0,
    }));
  }, [stemCounts]);

  const totalStems = useMemo(
    () => selectedFlowers.reduce((s, f) => s + f.quantity, 0),
    [selectedFlowers]
  );

  const selectedWrapping =
    CUSTOM_WRAPPINGS.find((w) => w.id === wrappingId) || CUSTOM_WRAPPINGS[0];
  const selectedRibbon =
    CUSTOM_RIBBONS.find((r) => r.id === ribbonId) || CUSTOM_RIBBONS[0];
  const selectedSize =
    SIZE_CONFIG.find((s) => s.key === sizeKey) || SIZE_CONFIG[1];

  const stemsSubtotal = useMemo(
    () => selectedFlowers.reduce((sum, f) => sum + f.pricePerStem * f.quantity, 0),
    [selectedFlowers]
  );

  const estimatedTotal = useMemo(() => {
    if (totalStems === 0) return 0;
    return stemsSubtotal + selectedWrapping.price + selectedSize.baseFee;
  }, [stemsSubtotal, selectedWrapping.price, selectedSize.baseFee, totalStems]);

  const handleReset = () => {
    setStemCounts({
      'cf-rose-framboise': 5,
      'cf-pivoine': 3,
      'cf-eucalyptus': 3,
    });
    setSizeKey('Signature');
    setWrappingId(CUSTOM_WRAPPINGS[0].id);
    setRibbonId(CUSTOM_RIBBONS[0].id);
    setMessage('');
  };

  const handleAddCustomToCart = () => {
    if (totalStems < 3) {
      showToast('Veuillez sélectionner au moins 3 tiges pour composer votre bouquet.', 'error');
      return;
    }

    addToCart({
      productId: `custom-${Date.now()}`,
      name: 'Bouquet Sur Mesure FLORÉA',
      slug: 'sur-mesure',
      image: ATELIER_IMAGE,
      size: `${selectedSize.label} (${totalStems} tiges)`,
      unitPrice: estimatedTotal,
      quantity: 1,
      message: message.trim() || undefined,
      customDetails: {
        flowers: selectedFlowers.map((f) => ({ name: f.name, quantity: f.quantity })),
        wrapping: selectedWrapping.name,
        ribbon: selectedRibbon.name,
      },
    });
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="border-b border-[#34483D]/12 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68] mb-2">
            Atelier de Création FLORÉA
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#542A3A]">
            Composer mon bouquet sur mesure
          </h1>
          <p className="text-sm sm:text-base text-[#34483D]/80 mt-2 max-w-2xl">
            Sélectionnez vos variétés à la tige, le format d’assemblage, le papier d’emballage et le ruban. Le tarif estimé en FCFA s’actualise en temps réel.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#34483D]/70 hover:text-[#C83E68] cursor-pointer self-start md:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Réinitialiser la composition</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Builder Steps */}
        <div className="lg:col-span-7 space-y-10">
          {/* Step 1: Flower Selection */}
          <section className="bg-white border border-[#34483D]/10 rounded-md p-5 sm:p-7">
            <div className="flex items-baseline justify-between gap-4 mb-5">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#542A3A]">
                  01. Choisir vos fleurs &amp; feuillages
                </h2>
                <p className="text-xs text-[#34483D]/70 mt-1">
                  Minimum recommandé : 3 tiges pour un équilibre floral harmonieux.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#C83E68] tabular-nums whitespace-nowrap">
                {totalStems} tige{totalStems > 1 ? 's' : ''}
              </span>
            </div>

            <div className="divide-y divide-[#34483D]/10">
              {CUSTOM_FLOWERS.map((flower) => {
                const qty = stemCounts[flower.id] || 0;
                return (
                  <div
                    key={flower.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className="w-7 h-7 rounded-full border border-[#34483D]/20 shrink-0"
                        style={{ backgroundColor: flower.colorHex }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#542A3A] truncate">
                          {flower.name}
                        </p>
                        <p className="text-xs text-[#34483D]/65 truncate">
                          {flower.note} ·{' '}
                          <span className="font-semibold text-[#34483D] tabular-nums">
                            {formatFCFA(flower.pricePerStem)} / tige
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center border border-[#34483D]/15 rounded-md bg-[#FFF8F1] shrink-0">
                      <button
                        type="button"
                        onClick={() => updateStem(flower.id, -1)}
                        aria-label={`Retirer une tige de ${flower.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold tabular-nums text-[#542A3A]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateStem(flower.id, 1)}
                        aria-label={`Ajouter une tige de ${flower.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Step 2: Bouquet Size */}
          <section className="bg-white border border-[#34483D]/10 rounded-md p-5 sm:p-7">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#542A3A] mb-4">
              02. Format &amp; confection atelier
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SIZE_CONFIG.map((sz) => {
                const active = sizeKey === sz.key;
                return (
                  <button
                    key={sz.key}
                    type="button"
                    onClick={() => setSizeKey(sz.key)}
                    className={`p-4 rounded-md border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#C83E68] bg-[#C83E68]/5'
                        : 'border-[#34483D]/15 bg-[#FFF8F1]/50 hover:border-[#34483D]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-sm font-semibold ${
                          active ? 'text-[#C83E68]' : 'text-[#542A3A]'
                        }`}
                      >
                        {sz.label}
                      </span>
                      {active && <Check className="w-4 h-4 text-[#C83E68]" />}
                    </div>
                    <p className="text-xs text-[#34483D]/70 mt-1">{sz.guide}</p>
                    <p className="text-xs font-semibold text-[#34483D] tabular-nums mt-2">
                      +{formatFCFA(sz.baseFee)}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 3: Wrapping Style */}
          <section className="bg-white border border-[#34483D]/10 rounded-md p-5 sm:p-7">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#542A3A] mb-4">
              03. Papier &amp; habillage
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CUSTOM_WRAPPINGS.map((wrap) => {
                const active = wrappingId === wrap.id;
                return (
                  <button
                    key={wrap.id}
                    type="button"
                    onClick={() => setWrappingId(wrap.id)}
                    className={`p-4 rounded-md border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'border-[#C83E68] bg-[#C83E68]/5'
                        : 'border-[#34483D]/15 bg-[#FFF8F1]/50 hover:border-[#34483D]/40'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded border border-[#34483D]/20 shrink-0 mt-0.5"
                      style={{ backgroundColor: wrap.swatchHex }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#542A3A]">{wrap.name}</p>
                      <p className="text-xs text-[#34483D]/70 mt-0.5">{wrap.description}</p>
                      <p className="text-xs font-semibold text-[#34483D] tabular-nums mt-1.5">
                        +{formatFCFA(wrap.price)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 4: Ribbon & Personal Message */}
          <section className="bg-white border border-[#34483D]/10 rounded-md p-5 sm:p-7 space-y-6">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#542A3A] mb-4">
                04. Couleur du ruban &amp; mot personnel
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {CUSTOM_RIBBONS.map((rib) => {
                  const active = ribbonId === rib.id;
                  return (
                    <button
                      key={rib.id}
                      type="button"
                      onClick={() => setRibbonId(rib.id)}
                      className={`px-3.5 py-2 rounded-md border inline-flex items-center gap-2 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C83E68] bg-[#C83E68]/5 text-[#C83E68]'
                          : 'border-[#34483D]/15 bg-[#FFF8F1]/50 text-[#34483D]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#34483D]/20"
                        style={{ backgroundColor: rib.colorHex }}
                      />
                      <span>{rib.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="custom-msg"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60 mb-2"
              >
                Message sur carte coton (offert)
              </label>
              <textarea
                id="custom-msg"
                rows={3}
                maxLength={240}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Écrivez votre dédicace personnelle..."
                className="w-full px-3.5 py-2.5 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md text-sm text-[#34483D] focus:outline-none focus:border-[#C83E68]"
              />
            </div>
          </section>
        </div>

        {/* Right Live Preview Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#34483D]/15 rounded-md overflow-hidden">
          <div className="relative">
            <FloralImage
              src={ATELIER_IMAGE}
              alt="Aperçu de votre création florale sur mesure FLORÉA"
              aspectClass="aspect-[16/10]"
            />
            <div className="px-6 py-4 bg-[#34483D] text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#A8B99A] font-semibold">
                  Aperçu de votre création
                </p>
                <p className="font-serif text-lg font-semibold">
                  Bouquet {selectedSize.label} · {totalStems} tiges
                </p>
              </div>
              <div className="flex items-center -space-x-1.5">
                {selectedFlowers.slice(0, 5).map((fl) => (
                  <span
                    key={fl.id}
                    title={fl.name}
                    className="w-6 h-6 rounded-full border-2 border-[#34483D]"
                    style={{ backgroundColor: fl.colorHex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {selectedFlowers.length === 0 ? (
              <p className="text-sm text-[#34483D]/70 py-4 text-center">
                Ajoutez des tiges à gauche pour visualiser le détail de votre bouquet.
              </p>
            ) : (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60">
                  Détail de la sélection
                </p>
                <ul className="space-y-1.5 text-sm">
                  {selectedFlowers.map((fl) => (
                    <li
                      key={fl.id}
                      className="flex items-center justify-between text-[#34483D]"
                    >
                      <span>
                        {fl.quantity} × {fl.name}
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatFCFA(fl.pricePerStem * fl.quantity)}
                      </span>
                    </li>
                  ))}
                  <li className="flex items-center justify-between text-[#34483D]/80 pt-2 border-t border-[#34483D]/10">
                    <span>Habillage : {selectedWrapping.name}</span>
                    <span className="tabular-nums">{formatFCFA(selectedWrapping.price)}</span>
                  </li>
                  <li className="flex items-center justify-between text-[#34483D]/80">
                    <span>Confection format {selectedSize.label}</span>
                    <span className="tabular-nums">{formatFCFA(selectedSize.baseFee)}</span>
                  </li>
                  <li className="flex items-center justify-between text-[#34483D]/80">
                    <span className="inline-flex items-center gap-2">
                      Ruban : {selectedRibbon.name}
                      <span
                        className="w-3 h-3 rounded-full border border-[#34483D]/25 inline-block"
                        style={{ backgroundColor: selectedRibbon.colorHex }}
                      />
                    </span>
                    <span className="text-xs text-[#A8B99A] font-semibold">Inclus</span>
                  </li>
                </ul>
              </div>
            )}

            {message.trim() && (
              <div className="p-3.5 bg-[#FFF8F1] border border-[#34483D]/10 rounded text-xs italic text-[#542A3A]">
                « {message.trim()} »
              </div>
            )}

            <div className="pt-4 border-t border-[#34483D]/15 flex items-baseline justify-between">
              <span className="text-sm font-semibold text-[#34483D]">
                Total estimé
              </span>
              <span className="font-serif text-2xl font-bold text-[#542A3A] tabular-nums">
                {formatFCFA(estimatedTotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddCustomToCart}
              className="w-full h-12 px-6 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Ajouter ma création au panier</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
