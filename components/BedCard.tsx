
import React from 'react';
import { Bed, BedStatus } from '../types';
import { STATUS_COLORS, ACUITY_COLORS } from '../constants';

interface BedCardProps {
  bed: Bed;
  onClick: (bed: Bed) => void;
}

const BedCard: React.FC<BedCardProps> = ({ bed, onClick }) => {
  const statusColor = STATUS_COLORS[bed.status];

  return (
    <div 
      onClick={() => onClick(bed)}
      className="bg-white rounded-lg border border-slate-200 p-4 hover:shadow-md transition-all cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-3">
        <span className="text-xs font-bold text-slate-400 tracking-wider">LEITO {bed.number}</span>
        <div className={`w-3 h-3 rounded-full ${statusColor} group-hover:scale-110 transition-transform shadow-sm`}></div>
      </div>
      
      <div className="space-y-1">
        <h4 className={`text-sm font-semibold ${bed.status === BedStatus.AVAILABLE ? 'text-emerald-600' : 'text-slate-800'}`}>
          {bed.status === BedStatus.AVAILABLE ? 'Vago' : bed.patientName || bed.status}
        </h4>
        {bed.patientName && (
          <p className={`text-xs ${ACUITY_COLORS[bed.acuity || 'N/A']}`}>
            {bed.acuity}
          </p>
        )}
        {bed.status === BedStatus.CLEANING && (
          <p className="text-[10px] text-amber-600 animate-pulse">Iniciado: {bed.lastCleaned?.split(' ')[1]}</p>
        )}
      </div>
      
      <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-[10px] font-medium text-slate-400">
        <span>{bed.sector}</span>
        {bed.admissionDate && <span>Admitido: {new Date(bed.admissionDate).toLocaleDateString()}</span>}
      </div>
    </div>
  );
};

export default BedCard;
