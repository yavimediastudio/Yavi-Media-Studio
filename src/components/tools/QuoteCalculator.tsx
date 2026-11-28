import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { SERVICES_DATA } from '../../data/servicesData';
import { Calculator, Check, ArrowRight, RefreshCw } from 'lucide-react';

interface QuoteCalculatorProps {
  onApplySelectionToForm?: (selectedIds: string[], total: number) => void;
}

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({ onApplySelectionToForm }) => {
  const { language, setCurrentPage, t } = useLanguage();
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [includeCopyAddon, setIncludeCopyAddon] = useState(false);

  const toggleService = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearSelection = () => {
    setSelectedServiceIds([]);
    setIncludeCopyAddon(false);
  };

  const calculateTotal = (): number => {
    let sum = 0;
    selectedServiceIds.forEach((id) => {
      const s = SERVICES_DATA.find((item) => item.id === id);
      if (s && typeof s.priceCOP === 'number') {
        sum += s.priceCOP;
      }
    });
    if (includeCopyAddon) {
      sum += 10000;
    }
    return sum;
  };

  const total = calculateTotal();

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleSendToForm = () => {
    if (onApplySelectionToForm) {
      onApplySelectionToForm(selectedServiceIds, total);
    }
    setCurrentPage('contact');
  };

  return (
    <div className="w-full bg-[#0C0C11] border border-white/[0.1] rounded-3xl overflow-hidden text-[#F5F5F3]">
      {/* Spectrum top hairline */}
      <div className="h-[2px] w-full yavi-spectrum-line" aria-hidden="true" />

      <div className="p-6 sm:p-9">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/12 flex items-center justify-center text-[#00D2FF]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight text-[#F5F5F3]">{t('calc.title')}</h3>
              <p className="text-xs text-white/55 mt-0.5">{t('calc.subtitle')}</p>
            </div>
          </div>

          {selectedServiceIds.length > 0 && (
            <button
              type="button"
              onClick={clearSelection}
              className="inline-flex items-center gap-1.5 text-xs text-white/55 hover:text-white transition-colors cursor-pointer self-start sm:self-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{language === 'es' ? 'Limpiar selección' : 'Reset selection'}</span>
            </button>
          )}
        </div>

        {/* Services Selection Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SERVICES_DATA.filter((s) => typeof s.priceCOP === 'number').map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => toggleService(service.id)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between select-none ${
                  isSelected
                    ? 'bg-white/[0.07] border-[#00D2FF] text-white'
                    : 'bg-[#050507]/70 border-white/[0.08] hover:border-white/25 text-white/80'
                }`}
              >
                <div className="flex items-start justify-between gap-3 w-full">
                  <span className="text-xs font-semibold leading-snug">
                    {service.name[language]}
                  </span>
                  <div
                    className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isSelected
                        ? 'bg-[#00D2FF] border-[#00D2FF] text-[#050507]'
                        : 'border-white/30 bg-transparent'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
                <div className="mt-3 flex items-baseline justify-between pt-2.5 border-t border-white/[0.06] w-full">
                  <span className="text-sm font-bold text-[#F5F5F3] tabular-nums">
                    {service.formattedPrice[language]}
                  </span>
                  {service.unit && (
                    <span className="text-[10px] text-white/50">{service.unit[language]}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Graphic design add-on toggle */}
        <div className="mt-4 p-4 bg-[#050507]/70 border border-white/[0.08] rounded-xl flex items-center justify-between gap-4 text-xs">
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeCopyAddon}
              onChange={(e) => setIncludeCopyAddon(e.target.checked)}
              className="rounded border-white/25 accent-[#00D2FF] cursor-pointer"
            />
            <span className="text-white/80">
              {language === 'es'
                ? 'Adicional: Copy y hashtags para pieza gráfica (+$10.000 COP)'
                : 'Add-on: Strategic copywriting & hashtags (+$10,000 COP)'}
            </span>
          </label>
          <span className="font-bold text-[#FFB800] tabular-nums shrink-0">+$10.000 COP</span>
        </div>

        {/* Total & Action Bar */}
        <div className="mt-7 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/45 block">
              {t('calc.total')}
            </span>
            <div className="flex items-baseline gap-2.5 mt-1">
              <span
                className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight tabular-nums ${
                  total > 0 ? 'yavi-spectrum-text' : 'text-[#F5F5F3]'
                }`}
              >
                {formatCOP(total)}
              </span>
              <span className="text-xs font-mono text-white/45">{t('calc.currency')}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSendToForm}
            disabled={selectedServiceIds.length === 0}
            className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.14em] transition-all whitespace-nowrap shrink-0 ${
              selectedServiceIds.length > 0
                ? 'bg-[#F5F5F3] text-[#050507] hover:bg-white cursor-pointer hover:-translate-y-0.5'
                : 'bg-white/[0.07] text-white/35 cursor-not-allowed'
            }`}
          >
            <span>{t('calc.sendBrief')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
