import React from 'react';
import { Shield, MapPin, Crosshair, X, Calendar } from 'lucide-react';
import type { FortificationLine } from '../data/historicalFortifications';
import { STEPS } from '../data/historySteps';
import { renderRichHistoricalText } from '../utils/formatHistoricalText';

interface FortificationPanelProps {
  fortification: FortificationLine | null;
  currentStep: number;
  onClose: () => void;
  onZoomTo: (coords: [number, number], zoom?: number) => void;
  onSelectStep: (step: number) => void;
}

const TYPE_META: Record<FortificationLine['type'], { label: string; accent: string }> = {
  heavy: { label: 'Fortificazione Permanente / Fronte Strategico', accent: 'text-[#e8c979] border-[#c9a557]/50 bg-[#c9a557]/10' },
  medium: { label: 'Linea Difensiva Intermedia', accent: 'text-[#6ea8d6] border-[#5f87c0]/50 bg-[#5f87c0]/10' },
  field: { label: 'Fronte Operativo / Campale', accent: 'text-[#e06c66] border-[#d9534f]/50 bg-[#d9534f]/10' },
};

export const FortificationPanel: React.FC<FortificationPanelProps> = ({
  fortification,
  currentStep,
  onClose,
  onZoomTo,
  onSelectStep,
}) => {
  if (!fortification) return null;

  const meta = TYPE_META[fortification.type];
  const sortedSteps = [...fortification.activeSteps].sort((a, b) => a - b);
  const firstStep = sortedSteps[0];
  const lastStep = sortedSteps[sortedSteps.length - 1];
  const isActiveNow = fortification.activeSteps.includes(currentStep);
  const midCoord = fortification.coordinates[Math.floor(fortification.coordinates.length / 2)];

  return (
    <aside
      aria-label="Dossier linea difensiva"
      className="fixed left-3.5 top-20 z-30 w-[330px] sm:w-[360px] max-h-[calc(100vh-305px)] tactical-panel flex flex-col shadow-2xl overflow-hidden animate-in fade-in slide-in-from-left-3 duration-150"
    >
      {/* Header */}
      <div className="panel-title justify-between pr-2">
        <span className="flex items-center gap-1.5 truncate">
          <Shield className="h-3.5 w-3.5 text-[#e8c979] shrink-0" />
          <span className="truncate">LINEA DIFENSIVA</span>
        </span>
        <button
          onClick={onClose}
          title="Chiudi dossier linea"
          className="p-1 text-[#8b9298] hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="p-3 overflow-y-auto flex flex-col gap-2.5 text-xs">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className={`inline-flex items-center px-1.5 py-0.5 text-[9.5px] font-mono-tech uppercase border rounded-sm ${meta.accent}`}>
              {meta.label}
            </span>
            <span
              className="w-4 h-1.5 rounded-full shrink-0 border border-black/60"
              style={{ backgroundColor: fortification.color }}
              title={`Colore tattico: ${fortification.color}`}
            />
          </div>
          <h3 className="font-oswald text-[16px] font-bold text-[#f0e6c8] leading-snug tracking-wide">
            {renderRichHistoricalText(fortification.name)}
          </h3>
          <div className="text-[11px] font-mono-tech text-[#c9a557] mt-0.5">{renderRichHistoricalText(fortification.nation)}</div>
          <div className="text-[11px] text-[#b4bcc2] mt-0.5 font-medium">{renderRichHistoricalText(fortification.builder)}</div>
        </div>

        <p className="text-[11.5px] text-[#cfd3d6] leading-relaxed border-y border-[#3a3420]/70 py-2">
          {renderRichHistoricalText(fortification.description)}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {midCoord && (
            <button
              onClick={() => onZoomTo(midCoord, 4.2)}
              className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 bg-[#c9a557]/15 hover:bg-[#c9a557]/30 border border-[#c9a557]/50 text-[#f0e6c8] font-oswald text-[11.5px] uppercase tracking-wider transition-colors"
            >
              <Crosshair className="h-3.5 w-3.5 text-[#e8c979]" />
              Inquadra Linea
            </button>
          )}
          {!isActiveNow && firstStep !== undefined && (
            <button
              onClick={() => onSelectStep(firstStep)}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-[#4c6a9c]/25 hover:bg-[#4c6a9c]/45 border border-[#5f87c0]/60 text-[#f0e6c8] font-mono-tech text-[10.5px] transition-colors"
            >
              <Calendar className="h-3 w-3" />
              Vai a {STEPS[firstStep]?.d}
            </button>
          )}
        </div>

        {/* Timeline Span */}
        {sortedSteps.length > 0 && (
          <div className="bg-black/30 border border-[#2c2a20] px-2.5 py-1.5">
            <div className="text-[9.5px] font-mono-tech uppercase text-[#8b9298] tracking-wider mb-1">
              Fasi Operative ({sortedSteps.length} {sortedSteps.length === 1 ? 'step' : 'step'}):{' '}
              <span className="text-[#e8c979]">
                {STEPS[firstStep]?.d}
                {lastStep !== firstStep ? ` → ${STEPS[lastStep]?.d}` : ''}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {sortedSteps.map((st) => (
                <button
                  key={st}
                  onClick={() => onSelectStep(st)}
                  className={`px-1.5 py-0.5 text-[9.5px] font-mono-tech border transition-colors ${
                    st === currentStep
                      ? 'bg-[#c9a557] text-black border-[#e8c979] font-bold'
                      : 'bg-black/40 text-[#cfd3d6] border-[#3a3420] hover:border-[#c9a557]'
                  }`}
                >
                  {STEPS[st]?.d || `S${st}`}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Key Forts / Sectors */}
        {fortification.keyForts.length > 0 && (
          <div>
            <div className="text-[10px] font-mono-tech uppercase text-[#c9a557] tracking-wider mb-1.5">
              Capisaldi & Settori Principali ({fortification.keyForts.length})
            </div>
            <div className="flex flex-col gap-1.5">
              {fortification.keyForts.map((kfort) => (
                <button
                  key={kfort.name}
                  onClick={() => onZoomTo(kfort.coords, 5.5)}
                  className="text-left p-2 bg-black/35 hover:bg-[#c9a557]/12 border border-[#2c2a20] hover:border-[#c9a557]/60 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-oswald text-[12px] text-[#f0e6c8] group-hover:text-[#e8c979] flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#c9a557] shrink-0" />
                      {kfort.name}
                    </span>
                    <span className="text-[9px] font-mono-tech text-[#8b9298] shrink-0">ZOOM</span>
                  </div>
                  <div className="text-[10.5px] text-[#9aa3aa] mt-0.5 leading-snug">{renderRichHistoricalText(kfort.desc)}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
