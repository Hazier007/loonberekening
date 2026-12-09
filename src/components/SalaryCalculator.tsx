'use client';

import { useState, useMemo, useRef } from 'react';
import { calculateSalary, formatCurrency, getDefaultInput, SALARY_PERIOD, type PartnerIncome, type SalaryInput, type Statuut } from '@/lib/salary';
import { trackEvent, grossBucket } from '@/lib/analytics';
import SalaryBreakdown from './SalaryBreakdown';

interface Props {
  initialGross?: number;
  compact?: boolean;
  initialStatuut?: Statuut;
}

export default function SalaryCalculator({ initialGross = 3000, compact = false, initialStatuut = 'bediende' }: Props) {
  const [input, setInput] = useState<SalaryInput>({
    ...getDefaultInput(),
    grossMonthly: initialGross,
    statuut: initialStatuut,
  });
  const [view, setView] = useState<'maandelijks' | 'jaarlijks'>('maandelijks');

  // De calculator rekent live mee bij elke toetsaanslag; er is geen submit-knop.
  // "Eerste berekening" = de eerste keer dat de bezoeker een veld aanpast.
  // Deze ref zorgt dat calculate_submit exact één keer per sessie/mount vuurt.
  const hasTrackedCalculation = useRef(false);

  /** Past de invoer aan en vuurt bij de eerste wijziging het GA4-event calculate_submit. */
  const updateInput = (patch: Partial<SalaryInput>) => {
    const next = { ...input, ...patch };
    setInput(next);

    if (hasTrackedCalculation.current) return;
    hasTrackedCalculation.current = true;

    trackEvent('calculate_submit', {
      bruto_bucket: grossBucket(next.grossMonthly),
      status: next.status,
      kinderen: next.kinderen,
      maaltijdcheques: next.maaltijdcheques,
      variant: compact ? 'compact' : 'volledig',
    });
  };

  const result = useMemo(() => calculateSalary(input), [input]);

  const multiplier = view === 'jaarlijks' ? 12 : 1;

  return (
    <div className="w-full">
      <div className={`grid ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'} gap-6`}>
        {/* Input Panel */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Gegevens invoeren</h3>

          <div className="space-y-4">
            <div>
              <label htmlFor="bruto-maandloon" className="block text-sm font-medium text-gray-700 mb-1">Bruto maandloon (€)</label>
              <input
                id="bruto-maandloon"
                name="grossMonthly"
                type="number"
                inputMode="decimal"
                autoComplete="transaction-amount"
                value={input.grossMonthly}
                onChange={(e) => updateInput({ grossMonthly: Math.min(1_000_000, Math.max(0, Number(e.target.value))) })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-lg font-semibold focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                min="0"
                max="1000000"
                step="0.01"
              />
            </div>

            <div>
              <label htmlFor="statuut" className="block text-sm font-medium text-gray-700 mb-1">Statuut</label>
              <select
                id="statuut"
                value={input.statuut}
                onChange={(e) => updateInput({ statuut: e.target.value as Statuut })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              >
                <option value="bediende">Bediende</option>
                <option value="arbeider">Arbeider (RSZ op 108%)</option>
              </select>
            </div>

            <div>
              <label htmlFor="burgerlijke-staat" className="block text-sm font-medium text-gray-700 mb-1">Burgerlijke staat</label>
              <select
                id="burgerlijke-staat"
                name="status"
                autoComplete="off"
                value={input.status}
                onChange={(e) => updateInput({ status: e.target.value as SalaryInput['status'] })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              >
                <option value="alleenstaand">Alleenstaand</option>
                <option value="gehuwd">Gehuwd / Wettelijk samenwonend</option>
                <option value="samenwonend">Feitelijk samenwonend</option>
              </select>
            </div>

            {input.status === 'gehuwd' && (
              <div>
                <label htmlFor="partner-inkomen" className="block text-sm font-medium text-gray-700 mb-1">Inkomen van je partner</label>
                <select
                  id="partner-inkomen"
                  value={input.partnerIncome ?? 'regular'}
                  onChange={(e) => updateInput({ partnerIncome: e.target.value as PartnerIncome })}
                  aria-describedby="partner-inkomen-uitleg"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                >
                  <option value="regular">Boven de bijzondere inkomensgrenzen</option>
                  <option value="none">Geen beroeps- of pensioeninkomen</option>
                  <option value="low-earnings">Werkinkomen tot €290</option>
                  <option value="very-low-pension">Alleen pensioen of rente tot €174</option>
                  <option value="low-pension">Alleen pensioen of rente boven €174 tot €579</option>
                </select>
                <p id="partner-inkomen-uitleg" className="mt-1 text-xs text-gray-600">
                  De maandgrenzen gelden na sociale bijdragen en daarna 20% forfaitaire aftrek, niet op het gestorte nettobedrag.
                </p>
              </div>
            )}

            <div>
              <label htmlFor="kinderen" className="block text-sm font-medium text-gray-700 mb-1">Kinderen ten laste</label>
              <select
                id="kinderen"
                name="kinderen"
                autoComplete="off"
                value={input.kinderen}
                onChange={(e) => updateInput({ kinderen: Number(e.target.value) })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'kind' : 'kinderen'}</option>
                ))}
              </select>
              {input.status === 'gehuwd' && (
                <p className="mt-1 text-xs text-gray-600">Tel alleen de kinderen waarvoor jij de vermindering krijgt.</p>
              )}
            </div>

            {input.kinderen > 0 && input.status !== 'gehuwd' && (
              <label htmlFor="alleenstaande-ouder" className="flex items-center gap-3 text-sm text-gray-700">
                <input id="alleenstaande-ouder" type="checkbox" checked={input.alleenstaandeOuder ?? false}
                  onChange={(e) => updateInput({ alleenstaandeOuder: e.target.checked })}
                  className="w-4 h-4 text-teal-600 rounded"
                />
                Ik kom in aanmerking voor de vermindering als alleenstaande ouder
              </label>
            )}

            {!compact && (
              <>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="handicap"
                    name="handicap"
                    autoComplete="off"
                    checked={input.handicap}
                    onChange={(e) => updateInput({ handicap: e.target.checked })}
                    className="w-4 h-4 text-teal-600 rounded"
                  />
                  <label htmlFor="handicap" className="text-sm text-gray-700">Handicap</label>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="maaltijdcheques"
                    name="maaltijdcheques"
                    autoComplete="off"
                    checked={input.maaltijdcheques}
                    onChange={(e) => updateInput({ maaltijdcheques: e.target.checked })}
                    className="w-4 h-4 text-teal-600 rounded"
                  />
                  <label htmlFor="maaltijdcheques" className="text-sm text-gray-700">Maaltijdcheques</label>
                </div>

              </>
            )}
          </div>
        </div>

        {/* Results Panel */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Resultaat</h3>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setView('maandelijks')}
                type="button"
                aria-pressed={view === 'maandelijks'}
                className={`px-3 py-1 text-sm rounded-md font-medium ${view === 'maandelijks' ? 'bg-white shadow text-teal-700' : 'text-gray-600'}`}
              >
                Maand
              </button>
              <button
                onClick={() => setView('jaarlijks')}
                type="button"
                aria-pressed={view === 'jaarlijks'}
                className={`px-3 py-1 text-sm rounded-md font-medium ${view === 'jaarlijks' ? 'bg-white shadow text-teal-700' : 'text-gray-600'}`}
              >
                Jaar
              </button>
            </div>
          </div>

          {/* Big net amount */}
          <div className="bg-teal-50 rounded-xl p-4 mb-4" aria-live="polite">
            <p className="text-sm text-teal-700 font-medium">{view === 'jaarlijks' ? 'Netto over 12 gelijke maanden' : 'Geschat netto per maand'}</p>
            <p className="text-3xl font-bold text-teal-800">{formatCurrency(result.netMonthly * multiplier)}</p>
          </div>

          <p className="mb-4 text-xs text-gray-600">
            {SALARY_PERIOD} · Vast voltijds loon in België. Zonder premies, vakantiegeld of voordelen.
            Niet voor deeltijdse arbeid of bijzondere fiscale situaties, zoals het jaar van je huwelijk.
          </p>

          {/* Breakdown table */}
          <div className="space-y-2">
            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-600">Bruto loon</span>
              <span className="font-medium">{formatCurrency(result.grossMonthly * multiplier)}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-600">RSZ vóór werkbonus ({input.statuut === 'arbeider' ? '13,07% op 108%' : '13,07%'})</span>
              <span className="font-medium text-blue-600">- {formatCurrency(result.rszBeforeBonus * multiplier)}</span>
            </div>
            {result.werkbonus > 0 && (
              <div className="flex justify-between py-1.5 border-b border-gray-100">
                <span className="text-gray-600">Sociale werkbonus</span>
                <span className="font-medium text-green-600">+ {formatCurrency(result.werkbonus * multiplier)}</span>
              </div>
            )}
            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-600">Belastbaar loon na RSZ</span>
              <span className="font-medium">{formatCurrency(result.taxableIncome * multiplier)}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-600">Bedrijfsvoorheffing na korting</span>
              <span className="font-medium text-red-600">- {formatCurrency(result.bedrijfsvoorheffing * multiplier)}</span>
            </div>
            {result.fiscalWerkbonus > 0 && (
              <p className="text-xs text-gray-600">Inbegrepen: {formatCurrency(result.fiscalWerkbonus * multiplier)} fiscale werkbonus.</p>
            )}
            <div className="flex justify-between py-1.5 border-b border-gray-100">
              <span className="text-gray-600">Bijzondere bijdrage SZ</span>
              <span className="font-medium text-red-600">- {formatCurrency(result.bijzondereBijdrage * multiplier)}</span>
            </div>
            <div className="flex justify-between py-2 font-semibold text-lg">
              <span className="text-gray-900">Netto loon</span>
              <span className="text-teal-700">{formatCurrency(result.netMonthly * multiplier)}</span>
            </div>
          </div>

          <div className="mt-3 text-center text-sm text-gray-500">
            Totale inhoudingen: <span className="font-semibold text-gray-700">{result.effectiveTaxRate.toFixed(1)}%</span>
          </div>

          <SalaryBreakdown result={result} />

          {input.maaltijdcheques && (
            <div className="mt-4 p-3 bg-amber-50 rounded-lg text-sm text-amber-800">
              <strong>Maaltijdcheques:</strong> de cheques zijn geen nettoloon. Je eigen bijdrage per cheque kan je gestorte nettoloon verlagen en is niet in deze schatting verwerkt.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
