import React from 'react';
import { CheckCircle2, Clock, PlayCircle, Wrench, XCircle } from 'lucide-react';
import { AvailabilityStatus, BookingStatus } from '../../types';

export const AvailabilityIndicator: React.FC<{ status: AvailabilityStatus }> = ({ status }) => {
  if (status === 'Disponible (démo)') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }
  if (status === 'Réservé (démo)') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
        <Clock className="w-3.5 h-3.5 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8993A2]">
      <Wrench className="w-3.5 h-3.5 shrink-0" />
      <span>{status}</span>
    </span>
  );
};

export const BookingStatusLabel: React.FC<{ status: BookingStatus }> = ({ status }) => {
  const styles: Record<BookingStatus, { text: string; icon: React.ReactNode }> = {
    'En attente': {
      text: 'text-amber-700 bg-amber-50 border-amber-200',
      icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
    },
    Confirmée: {
      text: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
    'En cours': {
      text: 'text-[#101C2C] bg-[#101C2C]/5 border-[#101C2C]/15',
      icon: <PlayCircle className="w-3.5 h-3.5 shrink-0" />,
    },
    Terminée: {
      text: 'text-[#202733] bg-[#F5F6F8] border-[#202733]/15',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
    Refusée: {
      text: 'text-rose-700 bg-rose-50 border-rose-200',
      icon: <XCircle className="w-3.5 h-3.5 shrink-0" />,
    },
  };

  const current = styles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium whitespace-nowrap ${current.text}`}
    >
      {current.icon}
      <span>{status}</span>
    </span>
  );
};
