import React from 'react';
import { ArrowRight, Fuel, Heart, Settings2, Users } from 'lucide-react';
import { useAutoloc } from '../../context/AutolocContext';
import { Vehicle } from '../../types';
import { formatFCFA } from '../../utils/format';
import { AvailabilityIndicator } from '../ui/StatusBadge';
import { VehicleImage } from '../ui/VehicleImage';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  const { navigate, isFavorite, toggleFavorite } = useAutoloc();
  const fav = isFavorite(vehicle.id);

  return (
    <article className="group bg-white rounded-xl border border-[#202733]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#101C2C]/5">
      {/* Media slot */}
      <div className="relative aspect-[4/3] bg-[#F5F6F8] overflow-hidden">
        <a
          href={`/vehicule/${vehicle.slug}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/vehicule/${vehicle.slug}`);
          }}
          className="block w-full h-full focus-visible:outline-none"
        >
          <VehicleImage
            src={vehicle.images[0]}
            alt={`${vehicle.brand} ${vehicle.model} — ${vehicle.category}`}
            fallbackLabel={vehicle.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        <button
          type="button"
          onClick={() => toggleFavorite(vehicle.id)}
          aria-label={
            fav ? `Retirer ${vehicle.name} des favoris` : `Ajouter ${vehicle.name} aux favoris`
          }
          aria-pressed={fav}
          className={`absolute top-3 right-3 w-10 h-10 rounded-lg flex items-center justify-center border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7043] ${
            fav
              ? 'bg-[#101C2C] text-[#FF7043] border-[#101C2C]'
              : 'bg-white/95 text-[#202733] border-[#202733]/10 hover:bg-white hover:text-[#FF7043]'
          }`}
        >
          <Heart className="w-4 h-4" fill={fav ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Unboxed metadata line (Zero-pill discipline) */}
        <p className="text-xs font-medium text-[#8993A2] flex items-center gap-1.5">
          <span>{vehicle.category}</span>
          <span aria-hidden="true">·</span>
          <span>{vehicle.year}</span>
        </p>

        {/* Brand & model */}
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-[#101C2C] truncate">
            <a
              href={`/vehicule/${vehicle.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/vehicule/${vehicle.slug}`);
              }}
              className="hover:text-[#FF7043] transition-colors"
            >
              {vehicle.brand} {vehicle.model}
            </a>
          </h3>
        </div>

        {/* Clean technical specs row */}
        <div className="mt-3 pt-3 border-t border-[#202733]/8 grid grid-cols-3 gap-2 text-xs text-[#202733]/80">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Settings2 className="w-3.5 h-3.5 text-[#8993A2] shrink-0" />
            <span className="truncate">{vehicle.transmission}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 truncate">
            <Fuel className="w-3.5 h-3.5 text-[#8993A2] shrink-0" />
            <span className="truncate">{vehicle.fuel}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 truncate">
            <Users className="w-3.5 h-3.5 text-[#8993A2] shrink-0" />
            <span className="tabular-nums">{vehicle.seats} places</span>
          </span>
        </div>

        {/* Demo availability */}
        <div className="mt-3">
          <AvailabilityIndicator status={vehicle.availabilityStatus} />
        </div>

        {/* Price & Action footer */}
        <div className="mt-auto pt-4 mt-4 border-t border-[#202733]/8 flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-lg font-extrabold text-[#101C2C] tabular-nums leading-tight">
              {formatFCFA(vehicle.dailyPrice)}
            </p>
            <p className="text-[11px] text-[#8993A2]">par jour (tarif démo)</p>
          </div>

          <button
            type="button"
            onClick={() => navigate(`/vehicule/${vehicle.slug}`)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#101C2C] hover:bg-[#FF7043] text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7043]"
          >
            <span>Voir les détails</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
