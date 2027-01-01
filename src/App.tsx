import React, { useState, useEffect, useRef, useCallback } from 'react';
import { StatsStep } from './types';
import {
  STEPS,
  FIRST_CHRONOLOGICAL_STEP,
  LAST_CHRONOLOGICAL_STEP,
  getPrevChronologicalStep,
  getNextChronologicalStep,
} from './data/historySteps';
import { loadUnifiedGeoDatabase } from './data/unifiedGeoDatabase';
import { hydrateAllRemoteFlagPacks, prewarmCoreFlagPacks } from './data/flags/remoteFlagHydrator';
import { RadarLoader } from './components/RadarLoader';
import { TopBar } from './components/TopBar';
import { OperationalFocusPanel } from './components/OperationalFocusPanel';
import { IntelligencePanel } from './components/IntelligencePanel';
import { TimelineController } from './components/TimelineController';
import { SearchModal } from './components/SearchModal';
import { InfoModal } from './components/InfoModal';
import { InternationalOrgsModal } from './components/InternationalOrgsModal';
import { CountryProfileModal } from './components/CountryProfileModal';
import { FortificationPanel } from './components/FortificationPanel';
import { ToastNotice } from './components/ToastNotice';
import { TacticalMap } from './components/TacticalMap';
import { processHistoricalCartographyPipelineAsync } from './data/historicalEngine';
import { MapLayerControls, LayerVisibilityState } from './components/MapLayerControls';
import { tacticalAudio } from './data/audioSynthesizer';
import { HistoricalBattle } from './data/historicalBattles';
import { FortificationLine, NavalBase } from './data/historicalFortifications';

export default function App() {

  const [loading, setLoading] = useState(true);

  const [loadProgress, setLoadProgress] = useState(0);

  const [logs, setLogs] = useState<{ text: string; type?: 'ok' | 'warn' | 'info' }[]>([]);

  const [loadError, setLoadError] = useState<string | null>(null);



  const [currentStep, setCurrentStep] = useState(FIRST_CHRONOLOGICAL_STEP);

  const [isPlaying, setIsPlaying] = useState(false);

  const [selectedFeature, setSelectedFeature] = useState<any>(null);

  const [selectedFortification, setSelectedFortification] = useState<FortificationLine | null>(null);



  const [searchOpen, setSearchOpen] = useState(false);

  const [infoOpen, setInfoOpen] = useState(false);

  const [orgsOpen, setOrgsOpen] = useState(false);

  const [focusedOrgId, setFocusedOrgId] = useState<string | null>(null);

  const [countryHistory, setCountryHistory] = useState<string[]>([]);

  const activeCountryCode =
    countryHistory.length > 0 ? countryHistory[countryHistory.length - 1] : null;

  const openCountryProfile = useCallback((ownerCode: string) => {
    if (!ownerCode) return;
    setCountryHistory((prev) =>
      prev[prev.length - 1] === ownerCode ? prev : [...prev, ownerCode]
    );
  }, []);



  const [focusCoords, setFocusCoords] = useState<{

    coords: [number, number];

    zoom: number;

    key: number;

  } | null>(null);



  const [provFeatures, setProvFeatures] = useState<any[]>([]);

  const [hbFeatures, setHbFeatures] = useState<any[]>([]);

  const [cntrFeatures, setCntrFeatures] = useState<any[]>([]);

  const [hbMode, setHbMode] = useState(false);

  const [allFeatures, setAllFeatures] = useState<any[]>([]);

  const [stats, setStats] = useState<StatsStep[]>([]);



  const [toastData, setToastData] = useState<{ date: string; title: string; key: number } | null>(

    null

  );



  const [layers, setLayers] = useState<LayerVisibilityState>({

    fortifications: true,

    battles: true,

    navalBases: true,

    seaLanes: true,

    cityLabels: false,

    hatchPatterns: true,

    islandBeacons: false,

  });



  const [isMuted, setIsMuted] = useState(tacticalAudio.getMuted());



  const handleToggleLayer = (key: keyof LayerVisibilityState) => {

    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));

  };



  const handleToggleAudio = () => {

    const nextMuted = tacticalAudio.toggleMute();

    setIsMuted(nextMuted);

  };



  const handleSelectBattle = (battle: HistoricalBattle) => {

    handleSelectStep(battle.step, true);

    setFocusCoords({

      coords: battle.coords,

      zoom: 4.2,

      key: Date.now(),

    });

  };



  const handleMapSelectFortification = useCallback((fort: FortificationLine) => {
    setSelectedFeature(null);
    setSelectedFortification(fort);
  }, []);

  const handleSelectFortification = (fort: FortificationLine) => {
    setSelectedFeature(null);
    setSelectedFortification(fort);
    if (fort.activeSteps.length > 0 && !fort.activeSteps.includes(currentStep)) {
      handleSelectStep(fort.activeSteps[0], true);
    }
    if (fort.coordinates && fort.coordinates.length > 0) {
      const mid = fort.coordinates[Math.floor(fort.coordinates.length / 2)];
      setFocusCoords({
        coords: mid,
        zoom: 3.8,
        key: Date.now(),
      });
    }
  };



  const handleSelectNavalBase = (base: NavalBase) => {

    setFocusCoords({

      coords: base.coords,

      zoom: 4.5,

      key: Date.now(),

    });

  };



  const playTimerRef = useRef<NodeJS.Timeout | null>(null);



  const addLog = useCallback((text: string, type?: 'ok' | 'warn' | 'info') => {

    setLogs((prev) => [...prev.slice(-15), { text, type }]);

  }, []);



  // Self-test diagnostic runner: esegue la suite di verifica sui dati caricati dal database unificato

  const runSelfTests = useCallback((loadedProvs: any[] = [], loadedHbs: any[] = []) => {
    void Promise.all([
      import('./diagnostics/selfTests'),
      hydrateAllRemoteFlagPacks(),
    ])
      .then(([{ executeSelfTests }]) => {
        executeSelfTests(loadedProvs, loadedHbs, addLog);
      })
      .catch((err) => {
        console.error('[DIAGNOSTICS LOAD ERROR]', err);
        addLog('Errore nel caricamento della suite diagnostica', 'warn');
      });
  }, [addLog]);



  // Bootstrapping Engine: Caricamento Database Geospaziale Unificato 1938

  const loadGeoData = useCallback(async () => {

    try {

      setLoadError(null);

      setLoadProgress(15);

      addLog(`Inizializzazione sala operativa globale (Cartografia Storica ${STEPS[FIRST_CHRONOLOGICAL_STEP]?.d.trim().split(/\s+/).pop() || '1936'}–${STEPS[LAST_CHRONOLOGICAL_STEP]?.d.trim().split(/\s+/).pop() || '1999'})…`, 'ok');



      addLog('Caricamento database geospaziale unificato 1938 ad alta definizione...', 'info');

      const { provFeatures: provs, hbFeatures: hbs } = await loadUnifiedGeoDatabase((pct) => {
        setLoadProgress(15 + Math.round(pct * 0.45));
      });

      setLoadProgress(60);

      addLog(`Database unificato caricato: ${provs.length} province e ${hbs.length} territori globali ✓`, 'ok');

      // Esecuzione asincrona non-bloccante della pipeline cartografica e risoluzione storica
      addLog('Esecuzione motore cartografico e risoluzione storica...', 'info');

      const pipeline = await processHistoricalCartographyPipelineAsync(
        provs,
        hbs,
        [],
        true,
        (pct) => {
          setLoadProgress(60 + Math.round(pct * 0.36));
        }
      );

      setProvFeatures(pipeline.provFeatures);
      setHbFeatures(pipeline.hbFeatures);
      setCntrFeatures(pipeline.cntrFeatures);
      setHbMode(true);
      setAllFeatures(pipeline.allFeatures);
      setStats(pipeline.stats);

      setLoadProgress(100);

      addLog(
        `Scacchiere Globale pronto: ${pipeline.diagnostics.totalFeatures} province e territori sovrani operativi ✓`,
        'ok'
      );

      setTimeout(() => {
        setLoading(false);
        prewarmCoreFlagPacks();
        setToastData({ date: STEPS[FIRST_CHRONOLOGICAL_STEP].d, title: STEPS[FIRST_CHRONOLOGICAL_STEP].t, key: Date.now() });
      }, 150);

      // Espone la diagnostica integrale on-demand (?selftest=1 o window.__runSelfTests()) evitando di bloccare il main thread del browser con 21 sweep sincroni all'avvio
      if (typeof window !== 'undefined') {
        (window as any).__runSelfTests = () => runSelfTests(provs, hbs);
        if (window.location.search.includes('selftest=1')) {
          if (typeof (window as any).requestIdleCallback === 'function') {
            (window as any).requestIdleCallback(() => runSelfTests(provs, hbs), { timeout: 3000 });
          } else {
            setTimeout(() => {
              runSelfTests(provs, hbs);
            }, 1200);
          }
        }
      }

    } catch (err: any) {

      addLog('ERRORE: ' + err.message, 'warn');

      setLoadError(err.message || 'Errore nel caricamento dei dati geospaziali');

    }

  }, [addLog, runSelfTests]);



  useEffect(() => {

    loadGeoData();

  }, [loadGeoData]);



  // Timeline Step change

  const handleSelectStep = useCallback((stepIndex: number, announce: boolean = true) => {

    setCurrentStep(stepIndex);

    if (announce) {

      setToastData({

        date: STEPS[stepIndex].d,

        title: STEPS[stepIndex].t,

        key: Date.now(),

      });

    }

  }, []);



  // Play / Pause Cycle

  const togglePlay = useCallback(() => {

    setIsPlaying((prev) => {

      const next = !prev;

      if (next) {

        if (currentStep >= STEPS.length - 1) {

          handleSelectStep(0, true);

        }

      }

      return next;

    });

  }, [currentStep, handleSelectStep]);



  useEffect(() => {

    if (isPlaying) {

      playTimerRef.current = setInterval(() => {

        setCurrentStep((prev) => {

          if (prev === LAST_CHRONOLOGICAL_STEP) {

            setIsPlaying(false);

            return prev;

          }

          const next = getNextChronologicalStep(prev);

          setToastData({

            date: STEPS[next].d,

            title: STEPS[next].t,

            key: Date.now(),

          });

          return next;

        });

      }, 4000);

    } else {

      if (playTimerRef.current) clearInterval(playTimerRef.current);

    }



    return () => {

      if (playTimerRef.current) clearInterval(playTimerRef.current);

    };

  }, [isPlaying]);



  // Global Keyboard Shortcuts

  useEffect(() => {

    const handleKeyDown = (e: KeyboardEvent) => {

      // Avoid hotkeys when in input fields

      if (

        document.activeElement?.tagName === 'INPUT' ||

        document.activeElement?.tagName === 'TEXTAREA'

      ) {

        return;

      }



      if (e.key === ' ' || e.code === 'Space') {

        e.preventDefault();

        togglePlay();

      } else if (e.key === 'ArrowRight') {

        e.preventDefault();

        handleSelectStep(getNextChronologicalStep(currentStep));

      } else if (e.key === 'ArrowLeft') {

        e.preventDefault();

        handleSelectStep(getPrevChronologicalStep(currentStep));

      } else if (e.key === 'Escape') {

        if (countryHistory.length > 0) {

          setCountryHistory([]);

          return;

        }

        setSelectedFeature(null);

        setSelectedFortification(null);

        setSearchOpen(false);

        setInfoOpen(false);

        setOrgsOpen(false);

      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {

        e.preventDefault();

        setSearchOpen(true);

      } else if (e.key.toLowerCase() === 'o' && !e.ctrlKey && !e.metaKey && !e.altKey) {

        e.preventDefault();

        setOrgsOpen((prev) => !prev);

      }

    };



    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);

  }, [currentStep, handleSelectStep, togglePlay, countryHistory.length]);



  return (

    <div id="app" className="fixed inset-0 w-full h-full bg-[#0c1826] text-[#cfd3d6] select-none overflow-hidden">

      {/* Radar Loading Screen */}

      <RadarLoader

        progress={loadProgress}

        logs={logs}

        error={loadError}

        onRetry={loadGeoData}

        isVisible={loading}

      />



      {!loading && (

        <>

          {/* Main Map */}

          <TacticalMap

            provFeatures={provFeatures}

            hbFeatures={hbFeatures}

            cntrFeatures={cntrFeatures}

            hbMode={hbMode}

            currentStep={currentStep}

            selectedFeature={selectedFeature}

            selectedFortification={selectedFortification}

            layers={layers}

            focusCoords={focusCoords}

            onSelectFeature={(f) => {
              setSelectedFortification(null);
              setSelectedFeature(f);
            }}

            onClearSelection={() => {
              setSelectedFeature(null);
              setSelectedFortification(null);
            }}

            onSelectBattle={handleSelectBattle}

            onSelectFortification={handleMapSelectFortification}

          />



          {/* Map Layer Controls HUD */}

          <MapLayerControls

            layers={layers}

            onToggleLayer={handleToggleLayer}

            isMuted={isMuted}

            onToggleAudio={handleToggleAudio}

          />



          {/* Top Bar Header */}

          <TopBar

            currentStep={currentStep}

            isMuted={isMuted}

            onToggleAudio={handleToggleAudio}

            onOpenSearch={() => setSearchOpen(true)}

            onOpenOrgs={() => {

              setFocusedOrgId(null);

              setOrgsOpen(true);

            }}

            onToggleInfo={() => setInfoOpen((prev) => !prev)}

          />



          {/* Operational Focus Dossier (Left Panel) */}

          <OperationalFocusPanel

            feature={selectedFeature}

            currentStep={currentStep}

            onClose={() => setSelectedFeature(null)}

            onZoomTo={() => {

              if (selectedFeature && selectedFeature.__cent) {

                setFocusCoords({

                  coords: selectedFeature.__cent,

                  zoom: 4.8,

                  key: Date.now(),

                });

              }

            }}

            onSelectStep={(s) => handleSelectStep(s, true)}

            onOpenOrg={(orgId) => {

              setFocusedOrgId(orgId);

              setOrgsOpen(true);

            }}

            onOpenCountry={openCountryProfile}

          />



          {/* Defensive Line & Fortification Inspector Panel */}

          <FortificationPanel
            fortification={selectedFortification}
            currentStep={currentStep}
            onClose={() => setSelectedFortification(null)}
            onZoomTo={(coords, zoom = 4.2) =>
              setFocusCoords({ coords, zoom, key: Date.now() })
            }
            onSelectStep={(s) => handleSelectStep(s, true)}
          />



          {/* Intelligence Statistics (Right Panel) */}

          <IntelligencePanel
            stats={stats}
            currentStep={currentStep}
            onOpenCountry={openCountryProfile}
          />



          {/* Toast Notification */}

          {toastData && (

            <ToastNotice

              date={toastData.date}

              title={toastData.title}

              triggerKey={toastData.key}

            />

          )}



          {/* Chronological Timeline Bar (Bottom) */}

          <TimelineController

            currentStep={currentStep}

            isPlaying={isPlaying}

            onTogglePlay={togglePlay}

            onSelectStep={(s) => handleSelectStep(s, true)}

          />



          {/* Search & Toponym Finder Modal */}

          <SearchModal

            isOpen={searchOpen}

            onClose={() => setSearchOpen(false)}

            allFeatures={allFeatures}

            currentStep={currentStep}

            onSelectFeature={(f) => {

              setSelectedFeature(f);

              if (f && f.__cent) {

                setFocusCoords({

                  coords: f.__cent,

                  zoom: 4.8,

                  key: Date.now(),

                });

              }

            }}

            onSelectBattle={handleSelectBattle}

            onSelectFortification={handleSelectFortification}

            onSelectNavalBase={handleSelectNavalBase}

            onOpenCountry={openCountryProfile}

          />



          {/* Methodological & Info Modal */}

          <InfoModal isOpen={infoOpen} onClose={() => setInfoOpen(false)} />

          {/* International Organizations Observatory Modal */}

          <InternationalOrgsModal
            isOpen={orgsOpen}
            onClose={() => setOrgsOpen(false)}
            currentStep={currentStep}
            stats={stats}
            initialOrgId={focusedOrgId}
            onSelectStep={(s) => handleSelectStep(s, true)}
            onOpenCountry={openCountryProfile}
          />

          {/* Country Profile Visualization Modal */}

          <CountryProfileModal
            ownerCode={activeCountryCode}
            currentStep={currentStep}
            stats={stats}
            allFeatures={allFeatures}
            canGoBack={countryHistory.length > 1}
            backLabel="Stato Prec."
            onBack={() => setCountryHistory((prev) => prev.slice(0, -1))}
            onClose={() => setCountryHistory([])}
            onSelectStep={(s) => handleSelectStep(s, true)}
            onSelectCountry={openCountryProfile}
            onOpenOrg={(orgId) => {
              setCountryHistory([]);
              setFocusedOrgId(orgId);
              setOrgsOpen(true);
            }}
            onZoomToCoords={(coords, zoom = 4.6) => {
              setFocusCoords({ coords, zoom, key: Date.now() });
            }}
            onSelectTerritoryFeature={(f) => setSelectedFeature(f)}
          />



          {/* Background CRT Scanlines & Vignette */}

          <div

            id="vign"

            className="fixed inset-0 pointer-events-none z-[28]"

            style={{

              background:

                'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.6) 100%)',

            }}

          />

          <div

            id="scan"

            className="fixed inset-0 pointer-events-none z-[29] opacity-40 mix-blend-multiply"

            style={{

              background:

                'repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 1px, transparent 1px 3px)',

            }}

          />



          {/* Footer Credits */}

          <div className="absolute left-3.5 bottom-1.5 z-20 text-[10px] text-[#5c6268] tracking-[0.5px] font-mono-tech hidden 2xl:block pointer-events-none">

            DATI: EUROSTAT NUTS-3 + HISTORICAL-BASEMAPS · RICOSTRUZIONE TOPONOMASTICA DINAMICA {STEPS[FIRST_CHRONOLOGICAL_STEP]?.d.trim().split(/\s+/).pop() || '1936'}–{STEPS[LAST_CHRONOLOGICAL_STEP]?.d.trim().split(/\s+/).pop() || '1999'}

          </div>

        </>

      )}

    </div>

  );

}

