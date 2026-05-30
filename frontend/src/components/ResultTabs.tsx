import { useMemo, useState } from 'react'
import type { CompileResult } from '../types/compiler'
import ErrorPanel from './ErrorPanel'
import IntermediateCodePanel from './IntermediateCodePanel'
import SymbolTable from './SymbolTable'
import TokenTable from './TokenTable'

interface ResultTabsProps {
  result: CompileResult | null
  isLoading: boolean
}

type TabKey = 'tokens' | 'symbols' | 'errors' | 'intermediate'

const ResultTabs = ({ result, isLoading }: ResultTabsProps) => {
  const tabs = useMemo(
    () => [
      { key: 'tokens' as const, label: 'Tokens', count: result?.tokens.length ?? 0 },
      { key: 'symbols' as const, label: 'Simbolos', count: result?.symbols.length ?? 0 },
      { key: 'errors' as const, label: 'Errores', count: result?.errors.length ?? 0 },
      { key: 'intermediate' as const, label: 'Codigo intermedio', count: result?.intermediateCode.length ?? 0 },
    ],
    [result],
  )

  const [activeTab, setActiveTab] = useState<TabKey>('tokens')

  const renderContent = () => {
    if (!result) {
      return (
        <div className="flex min-h-[280px] items-center justify-center rounded-xl border border-dashed border-white/10 bg-slate-950/40 px-6 py-10 text-center text-sm text-slate-400">
          {isLoading
            ? 'Compilando, espera un momento...'
            : 'Ejecuta "Compilar" para ver los resultados del analisis.'}
        </div>
      )
    }

    switch (activeTab) {
      case 'tokens':
        return <TokenTable tokens={result.tokens} />
      case 'symbols':
        return <SymbolTable symbols={result.symbols} />
      case 'errors':
        return <ErrorPanel errors={result.errors} />
      case 'intermediate':
        return <IntermediateCodePanel codeLines={result.intermediateCode} />
      default:
        return null
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.9)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Resultados del analisis</h2>
          <p className="text-xs text-slate-400">
            Navega entre tokens, simbolos, errores y codigo intermedio.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs text-slate-300">
          {result ? (result.success ? 'Compilacion exitosa' : 'Compilacion con observaciones') : 'Sin resultados'}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              activeTab === tab.key
                ? 'border-cyan-300/40 bg-cyan-500/15 text-cyan-100'
                : 'border-white/10 bg-slate-950/40 text-slate-300 hover:border-cyan-300/30 hover:text-white'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                activeTab === tab.key
                  ? 'bg-cyan-400/20 text-cyan-100'
                  : 'bg-white/10 text-slate-300'
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <div className="min-w-0">{renderContent()}</div>
    </div>
  )
}

export default ResultTabs
