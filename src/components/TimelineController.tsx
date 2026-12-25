import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Swords,
} from 'lucide-react';
import {
  STEPS,
  TIMELINE_ORDER,
  FIRST_CHRONOLOGICAL_STEP,
  LAST_CHRONOLOGICAL_STEP,
  getTimelinePosition,
  getStepAtTimelinePosition,
  getPrevChronologicalStep,
  getNextChronologicalStep,
} from '../data/historySteps';
import { HISTORICAL_BATTLES } from '../data/historicalBattles';
import { tacticalAudio } from '../data/audioSynthesizer';
import { renderRichHistoricalText, stripHistoricalMarkdown } from '../utils/formatHistoricalText';

interface TimelineControllerProps {
  currentStep: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSelectStep: (step: number) => void;
}

interface ParsedStepMeta {
  month: string;
  year: string;
  yearNum: number;
  isYearStart: boolean;
  battleCount: number;
  eraId: string;
}

interface EraGroup {
  id: string;
  label: string;
  shortLabel: string;
  startStep: number;
  endStep: number;
}

const STEP_SLOT_PX = 54;
const TRACK_PAD_PX = 28;

function classifyEra(month: string, yearNum: number): { id: string; label: string; shortLabel: string } {
  if (yearNum < 1939 || (yearNum === 1939 && month !== 'SET')) {
    return { id: 'prewar', label: 'Prebellico ’36–’39', shortLabel: '’36–’39' };
  }
  if ((yearNum === 1939 && month === 'SET') || (yearNum >= 1940 && yearNum <= 1945)) {
    return { id: 'wwii', label: 'WWII ’39–’45', shortLabel: 'WWII' };
  }
  if (yearNum >= 1946 && yearNum <= 1951) {
    return { id: 'postwar', label: 'Dopoguerra ’47–’51', shortLabel: '’47–’51' };
  }
  const decadeStart = Math.floor(yearNum / 10) * 10;
  const shortDec = String(decadeStart).slice(2);
  return {
    id: `dec_${decadeStart}`,
    label: `Anni ’${shortDec}`,
    shortLabel: `’${shortDec}s`,
  };
}

export const TimelineController: React.FC<TimelineControllerProps> = ({
  currentStep,
  isPlaying,
  onTogglePlay,
  onSelectStep,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const step = STEPS[currentStep] || STEPS[0];
  const [activeTheater, setActiveTheater] = useState<'all' | 'europe' | 'asia' | 'africa' | 'americas'>('all');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [scrollState, setScrollState] = useState<{ left: number; maxScroll: number }>({
    left: 0,
    maxScroll: 0,
  });

  const { stepMetaList, eraGroups } = useMemo(() => {
    const counts = new Array<number>(STEPS.length).fill(0);
    for (const b of HISTORICAL_BATTLES) {
      if (b.step >= 0 && b.step < counts.length) counts[b.step] += 1;
    }

    let prevYear = '';
    const eras: EraGroup[] = [];
    const eraIndexMap = new Map<string, number>();

    const metas: ParsedStepMeta[] = TIMELINE_ORDER.map((stepId, pos) => {
      const st = STEPS[stepId];
      const parts = st.d.trim().split(/\s+/);
      const month = parts[0] || st.d;
      const year = parts[1] || '';
      const yearNum = Number.parseInt(year, 10) || 1936;
      const isYearStart = year !== '' && year !== prevYear;
      if (year) prevYear = year;

      const era = classifyEra(month, yearNum);
      if (!eraIndexMap.has(era.id)) {
        eraIndexMap.set(era.id, eras.length);
        eras.push({
          id: era.id,
          label: era.label,
          shortLabel: era.shortLabel,
          startStep: pos,
          endStep: pos,
        });
      } else {
        const gIdx = eraIndexMap.get(era.id)!;
        eras[gIdx].endStep = pos;
      }

      return {
        month,
        year,
        yearNum,
        isYearStart,
        battleCount: counts[stepId],
        eraId: era.id,
      };
    });

    return { stepMetaList: metas, eraGroups: eras };
  }, []);

  const trackWidthPx = Math.max(680, (TIMELINE_ORDER.length - 1) * STEP_SLOT_PX + TRACK_PAD_PX * 2);

  const getStepCenterX = useCallback((pos: number) => TRACK_PAD_PX + pos * STEP_SLOT_PX, []);

  const syncScrollMetrics = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setScrollState({
      left: el.scrollLeft,
      maxScroll: Math.max(0, el.scrollWidth - el.clientWidth),
    });
  }, []);

  const activePos = getTimelinePosition(currentStep);

  // Auto-center the active step whenever it changes or viewport resizes
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const centerX = getStepCenterX(activePos);
    const targetScrollLeft = Math.max(0, Math.min(container.scrollWidth - container.clientWidth, centerX - container.clientWidth / 2));
    container.scrollTo({ left: targetScrollLeft, behavior: 'smooth' });
    const timer = window.setTimeout(syncScrollMetrics, 280);
    return () => window.clearTimeout(timer);
  }, [activePos, getStepCenterX, syncScrollMetrics]);

  useEffect(() => {
    syncScrollMetrics();
    window.addEventListener('resize', syncScrollMetrics);
    return () => window.removeEventListener('resize', syncScrollMetrics);
  }, [syncScrollMetrics]);

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const localX = e.clientX - rect.left + container.scrollLeft;
    const usable = Math.max(1, (TIMELINE_ORDER.length - 1) * STEP_SLOT_PX);
    const t = Math.max(0, Math.min(1, (localX - TRACK_PAD_PX) / usable));
    const pos = Math.round(t * (TIMELINE_ORDER.length - 1));
    tacticalAudio.playClick();
    onSelectStep(getStepAtTimelinePosition(pos));
  };

  const handleTrackWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    if (container.scrollWidth <= container.clientWidth + 2) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta !== 0) {
      e.preventDefault();
      container.scrollLeft += delta;
      syncScrollMetrics();
    }
  };

  const nudgeScroll = (dir: -1 | 1) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    tacticalAudio.playClick();
    const stepAmount = Math.max(220, Math.round(container.clientWidth * 0.55));
    container.scrollBy({ left: dir * stepAmount, behavior: 'smooth' });
  };

  const getTheaterSummary = () => {
    if (!step.theaterEvents) return step.desc;
    if (activeTheater === 'europe') return step.theaterEvents.europe;
    if (activeTheater === 'asia') return step.theaterEvents.asia;
    if (activeTheater === 'africa') return step.theaterEvents.africa;
    if (activeTheater === 'americas') return step.theaterEvents.americas;
    return step.desc;
  };

  const activeMeta = stepMetaList[activePos];
  const activeEraId = activeMeta?.eraId;
  const activeBattles = activeMeta?.battleCount || 0;
  const activeCenterX = getStepCenterX(activePos);
  const trackSpanPx = Math.max(1, (TIMELINE_ORDER.length - 1) * STEP_SLOT_PX);
  const progressPx = Math.max(0, Math.min(trackSpanPx, activeCenterX - TRACK_PAD_PX));

  const hoveredStepData = hoveredStep !== null ? STEPS[getStepAtTimelinePosition(hoveredStep)] : null;
  const hoveredBattles = hoveredStep !== null ? stepMetaList[hoveredStep]?.battleCount || 0 : 0;

  // Compute viewport-accurate X for hover preview card even when rail is scrolled
  const hoveredLeftPx = useMemo(() => {
    if (hoveredStep === null) return 0;
    const wrapperW = trackWrapperRef.current?.clientWidth || 720;
    const rawX = getStepCenterX(hoveredStep) - scrollState.left;
    return Math.max(125, Math.min(wrapperW - 125, rawX));
  }, [hoveredStep, getStepCenterX, scrollState.left]);

  const canScrollLeft = scrollState.left > 6;
  const canScrollRight = scrollState.maxScroll - scrollState.left > 6;

  const renderTheaterChips = () => {
    if (!step.theaterEvents) return null;
    const options: Array<{ key: 'all' | 'europe' | 'asia' | 'africa' | 'americas'; label: string }> = [
      { key: 'all', label: 'GENERALE' },
      { key: 'europe', label: 'EUROPA' },
      { key: 'asia', label: 'ASIA' },
      { key: 'africa', label: 'AFRICA' },
    ];
    if (step.theaterEvents.americas) options.push({ key: 'americas', label: 'AMERICHE' });

    return (
      <div className="flex flex-wrap items-center gap-1 font-mono-tech text-[9.5px]">
        {options.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => {
              tacticalAudio.playClick();
              setActiveTheater(key);
            }}
            className={`px-2 py-0.5 border transition-colors ${
              activeTheater === key
                ? 'bg-[#c9a557] text-black border-[#e8c979] font-bold'
                : 'border-[#3a3420] text-[#98a0a8] hover:text-white bg-black/45'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="absolute left-1/2 bottom-3 -translate-x-1/2 w-[min(1200px,calc(100vw-28px))] z-30 pointer-events-none">
      <div className="tactical-panel pointer-events-auto px-3 py-2 sm:px-4 sm:py-2.5 shadow-2xl backdrop-blur-md transition-all duration-300">
        {/* Top Micro-Row: Quick Era Jump Pills & Step Counter */}
        <div className="flex items-center justify-between gap-2 pb-1.5 mb-1 border-b border-[#3a3420]/55">
          <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="hidden md:inline font-mono-tech text-[9.5px] uppercase tracking-[1.4px] text-[#7c848b] mr-1 flex-none">
              EPOCA
            </span>
            {eraGroups.map((era) => {
              const isEraActive = era.id === activeEraId;
              const eraStepRange = `${STEPS[getStepAtTimelinePosition(era.startStep)]?.d} → ${STEPS[getStepAtTimelinePosition(era.endStep)]?.d}`;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => {
                    tacticalAudio.playClick();
                    const target = isEraActive ? currentStep : getStepAtTimelinePosition(era.startStep);
                    if (target !== currentStep) {
                      onSelectStep(target);
                    } else if (scrollContainerRef.current) {
                      const cx = getStepCenterX(activePos);
                      scrollContainerRef.current.scrollTo({
                        left: Math.max(0, cx - scrollContainerRef.current.clientWidth / 2),
                        behavior: 'smooth',
                      });
                    }
                  }}
                  title={`${era.label} (${eraStepRange})`}
                  className={`flex-none px-2 py-[2px] border text-[10px] font-mono-tech tracking-[0.5px] transition-all cursor-pointer ${
                    isEraActive
                      ? 'bg-[#c9a557]/20 border-[#e8c979]/85 text-[#f3dc9b] font-semibold shadow-[0_0_8px_rgba(201,165,87,0.22)]'
                      : 'bg-black/35 border-[#322d1d] text-[#868e95] hover:text-[#e6dcc0] hover:border-[#6a5a2f]'
                  }`}
                >
                  <span className="hidden sm:inline">{era.label}</span>
                  <span className="sm:hidden">{era.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 flex-none font-mono-tech text-[10px] text-[#8b9298]">
            <span className="hidden lg:inline text-[#6e767d]">SCORRI RUOTA / ERE PER NAVIGARE</span>
            <span className="px-1.5 py-[1px] bg-black/45 border border-[#3a3420] text-[#c9a557] tracking-wider">
              FASE {activePos + 1}/{TIMELINE_ORDER.length}
            </span>
          </div>
        </div>

        {/* Row 1: Transport Controls & Zero-Collision Scrollable Chronological Scrubber */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Prev / Play / Next */}
          <div className="flex items-center gap-1 flex-none">
            <button
              onClick={() => {
                if (currentStep !== FIRST_CHRONOLOGICAL_STEP) {
                  tacticalAudio.playClick();
                  onSelectStep(getPrevChronologicalStep(currentStep));
                }
              }}
              disabled={currentStep === FIRST_CHRONOLOGICAL_STEP}
              title="Fase precedente (Freccia Sinistra)"
              aria-label="Fase precedente"
              className="w-7 h-9 flex items-center justify-center border border-[#4a3f22] bg-black/55 text-[#c9a557] hover:border-[#e8c979] hover:text-[#e8c979] hover:bg-[#c9a557]/12 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                tacticalAudio.playClick();
                onTogglePlay();
              }}
              title={isPlaying ? 'Pausa sequenza storica (Spazio)' : 'Riproduci sequenza storica (Spazio)'}
              aria-label={isPlaying ? 'Pausa' : 'Play'}
              className="w-9 h-9 flex-none flex items-center justify-center font-oswald text-black bg-gradient-to-b from-[#e0c175] to-[#9b7c3a] border border-[#f2dc9f] shadow-md hover:brightness-110 active:scale-95 transition-all"
              style={{
                clipPath:
                  'polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px)',
              }}
            >
              {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
            </button>

            <button
              onClick={() => {
                if (currentStep !== LAST_CHRONOLOGICAL_STEP) {
                  tacticalAudio.playClick();
                  onSelectStep(getNextChronologicalStep(currentStep));
                }
              }}
              disabled={currentStep === LAST_CHRONOLOGICAL_STEP}
              title="Fase successiva (Freccia Destra)"
              aria-label="Fase successiva"
              className="w-7 h-9 flex items-center justify-center border border-[#4a3f22] bg-black/55 text-[#c9a557] hover:border-[#e8c979] hover:text-[#e8c979] hover:bg-[#c9a557]/12 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Spacious Scrollable Scrubber with Viewport Fade & Edge Nudges */}
          <div ref={trackWrapperRef} className="relative flex-1 min-w-0 flex items-center">
            {/* Floating Hover Preview Pill accurately aligned over viewport X */}
            {hoveredStep !== null && hoveredStepData && (
              <div
                className="hidden sm:flex items-center gap-2 absolute -top-9 z-40 pointer-events-none px-2.5 py-1 bg-[#111417]/95 border border-[#c9a557]/80 shadow-xl text-[10.5px] whitespace-nowrap transition-all duration-75"
                style={{
                  left: `${hoveredLeftPx}px`,
                  transform: 'translateX(-50%)',
                }}
              >
                <span className="font-oswald font-bold text-[#e8c979] tracking-wider">
                  {hoveredStepData.d}
                </span>
                {hoveredBattles > 0 && (
                  <span className="font-mono-tech text-[#eb7b78] text-[9.5px]">
                    ⚔ {hoveredBattles}
                  </span>
                )}
                <span className="text-[#cfd3d6] truncate max-w-[320px]">
                  {stripHistoricalMarkdown(hoveredStepData.t)}
                </span>
              </div>
            )}

            {canScrollLeft && (
              <button
                type="button"
                onClick={() => nudgeScroll(-1)}
                title="Scorri cronologia a sinistra"
                aria-label="Scorri cronologia a sinistra"
                className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-5 h-10 items-center justify-center bg-gradient-to-r from-[#14171a] via-[#14171a]/90 to-transparent text-[#c9a557] hover:text-[#fff] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            )}

            <div
              ref={scrollContainerRef}
              onScroll={syncScrollMetrics}
              onWheel={handleTrackWheel}
              className="w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              style={{
                maskImage:
                  canScrollLeft && canScrollRight
                    ? 'linear-gradient(90deg, transparent 0%, black 3%, black 97%, transparent 100%)'
                    : canScrollLeft
                    ? 'linear-gradient(90deg, transparent 0%, black 3%, black 100%)'
                    : canScrollRight
                    ? 'linear-gradient(90deg, black 0%, black 97%, transparent 100%)'
                    : undefined,
                WebkitMaskImage:
                  canScrollLeft && canScrollRight
                    ? 'linear-gradient(90deg, transparent 0%, black 3%, black 97%, transparent 100%)'
                    : canScrollLeft
                    ? 'linear-gradient(90deg, transparent 0%, black 3%, black 100%)'
                    : canScrollRight
                    ? 'linear-gradient(90deg, black 0%, black 97%, transparent 100%)'
                    : undefined,
              }}
            >
              <div
                onPointerDown={handleTrackPointerDown}
                onPointerLeave={() => setHoveredStep(null)}
                className="relative h-[58px] cursor-pointer touch-none select-none"
                style={{ width: `${trackWidthPx}px` }}
              >
                {/* Background track line */}
                <div
                  className="absolute top-[27px] h-[2.5px] bg-[#2e2c22]"
                  style={{ left: `${TRACK_PAD_PX}px`, right: `${TRACK_PAD_PX}px` }}
                />

                {/* Filled gold progress bar */}
                <div
                  className="absolute top-[27px] h-[2.5px] bg-gradient-to-r from-[#8a6f33] to-[#e8c979] shadow-[0_0_8px_rgba(201,165,87,0.45)] transition-all duration-300"
                  style={{
                    left: `${TRACK_PAD_PX}px`,
                    width: `${progressPx}px`,
                  }}
                />

                {/* Step Ticks with Fixed 54px Slots (Zero Collision Guaranteed) */}
                {TIMELINE_ORDER.map((stepId, i) => {
                  const st = STEPS[stepId];
                  const meta = stepMetaList[i];
                  const isActive = stepId === currentStep;
                  const isPast = i < activePos;
                  const centerX = getStepCenterX(i);

                  return (
                    <button
                      key={st.d || stepId}
                      type="button"
                      onPointerEnter={() => setHoveredStep(i)}
                      onPointerLeave={() => setHoveredStep((prev) => (prev === i ? null : prev))}
                      onClick={(e) => {
                        e.stopPropagation();
                        tacticalAudio.playClick();
                        onSelectStep(stepId);
                      }}
                      title={stripHistoricalMarkdown(`${st.d} — ${st.t}`)}
                      className="absolute top-[2px] -translate-x-1/2 w-[50px] h-[54px] bg-transparent border-0 p-0 cursor-pointer group focus:outline-none"
                      style={{ left: `${centerX}px` }}
                    >
                      {/* Year Anchor above track on first step of each year */}
                      {meta.isYearStart && (
                        <>
                          <span
                            className={`absolute top-[1px] left-1/2 -translate-x-1/2 px-1 py-[0.5px] rounded-[2px] text-[9.5px] font-mono-tech tracking-[0.6px] whitespace-nowrap transition-colors ${
                              meta.year === activeMeta?.year
                                ? 'bg-[#c9a557]/20 text-[#f3dc9b] font-bold border border-[#c9a557]/55'
                                : 'text-[#9d9066] group-hover:text-[#e8d5a1]'
                            }`}
                          >
                            {meta.year}
                          </span>
                          <span className="absolute top-[17px] left-1/2 -translate-x-1/2 w-px h-[5px] bg-[#6a5a2f]/80" />
                        </>
                      )}

                      {/* Diamond Node centered on track y=28px */}
                      <i
                        className={`block mx-auto mt-[21px] rotate-45 transition-all duration-200 border ${
                          isActive
                            ? 'w-3 h-3 border-[#f5dfa1] bg-[#e8c979] shadow-[0_0_10px_#e8c979] scale-115'
                            : meta.isYearStart
                            ? `w-2.5 h-2.5 border-[#8a7440] ${
                                isPast ? 'bg-[#9a7c3c]' : 'bg-[#2a271c] group-hover:bg-[#7d6837]'
                              }`
                            : `w-2 h-2 border-[#5c4f2b] ${
                                isPast ? 'bg-[#7d652e]' : 'bg-[#363224] group-hover:bg-[#7d6837]'
                              }`
                        }`}
                      />

                      {/* Month Label cleanly spaced below */}
                      <span
                        className={`absolute top-[39px] left-1/2 -translate-x-1/2 text-[9.5px] font-mono-tech tracking-[0.5px] whitespace-nowrap transition-colors ${
                          isActive
                            ? 'text-[#f3dc9b] font-bold'
                            : meta.isYearStart
                            ? 'text-[#b5bcc2] group-hover:text-white'
                            : 'text-[#7b838a] group-hover:text-[#cfd3d6]'
                        }`}
                      >
                        {meta.month}
                      </span>
                    </button>
                  );
                })}

                {/* Outer Active Diamond Halo */}
                <div
                  className="absolute top-[16px] w-6 h-6 pointer-events-none -translate-x-1/2 transition-all duration-300"
                  style={{ left: `${activeCenterX}px` }}
                >
                  <i className="block w-4 h-4 mx-auto mt-1 border border-[#e8c979]/90 rotate-45 shadow-[0_0_12px_rgba(201,165,87,0.55)]" />
                </div>
              </div>
            </div>

            {canScrollRight && (
              <button
                type="button"
                onClick={() => nudgeScroll(1)}
                title="Scorri cronologia a destra"
                aria-label="Scorri cronologia a destra"
                className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-5 h-10 items-center justify-center bg-gradient-to-l from-[#14171a] via-[#14171a]/90 to-transparent text-[#c9a557] hover:text-[#fff] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Event Briefing Header & Unified Dossier Toggle */}
        <div className="mt-1.5 pt-1.5 border-t border-[#3a3420]/60 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2.5">
            <div
              onClick={() => {
                tacticalAudio.playClick();
                setIsExpanded((prev) => !prev);
              }}
              title="Clicca per espandere/comprimere il dossier storico completo"
              className="flex items-center gap-2 min-w-0 flex-1 cursor-pointer group"
            >
              <span className="flex-none px-2 py-0.5 bg-[#c9a557]/18 border border-[#c9a557]/55 font-oswald font-bold text-[11.5px] sm:text-xs text-[#f2da96] tracking-[1.4px]">
                {step.d}
              </span>

              {activeBattles > 0 && (
                <span
                  title={`${activeBattles} focolai/operazioni attive in questa fase`}
                  className="hidden sm:inline-flex flex-none items-center gap-1 px-1.5 py-0.5 bg-[#8f2424]/25 border border-[#d9534f]/45 text-[#ef8582] font-mono-tech text-[10px]"
                >
                  <Swords className="w-2.5 h-2.5" />
                  <span>{activeBattles}</span>
                </span>
              )}

              <span className="font-oswald font-medium text-[12.5px] sm:text-[13.5px] text-[#eee3c8] group-hover:text-white tracking-[0.65px] uppercase truncate transition-colors">
                {renderRichHistoricalText(step.t)}
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-none">
              {step.theaterEvents && isExpanded && (
                <div className="hidden md:flex">{renderTheaterChips()}</div>
              )}

              <button
                onClick={() => {
                  tacticalAudio.playClick();
                  setIsExpanded((prev) => !prev);
                }}
                title={isExpanded ? 'Riduci dossier per massimizzare la mappa' : 'Espandi dossier storico completo'}
                className="flex items-center gap-1.5 px-2.5 py-0.5 border border-[#6a5a2f]/85 hover:border-[#e8c979] bg-black/55 hover:bg-[#c9a557]/15 text-[#e8c979] font-mono-tech text-[10px] transition-all cursor-pointer"
              >
                <BookOpen className="w-3 h-3 text-[#e8c979]" />
                <span className="font-semibold tracking-wider">{isExpanded ? 'COMPRIMI' : 'DOSSIER'}</span>
                {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
              </button>
            </div>
          </div>

          {/* Collapsed Headline Summary with styled inline tags */}
          {!isExpanded && step.headline && (
            <div
              onClick={() => {
                tacticalAudio.playClick();
                setIsExpanded(true);
              }}
              title="Clicca per aprire il briefing storico completo"
              className="text-[11px] text-[#a5aeb5] hover:text-[#d8dde1] truncate font-sans cursor-pointer transition-colors pl-0.5 leading-snug"
            >
              <span className="text-[#c9a557] mr-1">▸</span>
              {renderRichHistoricalText(step.headline)}
            </div>
          )}

          {/* Expanded State: Scrollable Tactical Briefing */}
          {isExpanded && (
            <div className="mt-1 flex flex-col gap-1.5 transition-all">
              {step.theaterEvents && (
                <div className="flex md:hidden">{renderTheaterChips()}</div>
              )}
              {step.headline && activeTheater === 'all' && (
                <div className="text-[10.5px] sm:text-[11px] font-mono-tech text-[#e8c979] font-medium tracking-wide leading-snug">
                  ▸ {renderRichHistoricalText(step.headline)}
                </div>
              )}
              <div className="max-h-[115px] sm:max-h-[130px] overflow-y-auto pr-2 text-[11.5px] sm:text-[12px] text-[#d5d9dc] leading-relaxed border-l-2 border-[#c9a557]/60 pl-2.5 py-1.5 bg-black/45 select-text shadow-inner">
                {renderRichHistoricalText(getTheaterSummary())}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
