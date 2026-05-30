import type { SymbolInfo } from '../types/compiler'

interface SymbolTableProps {
  symbols: SymbolInfo[]
}

const SymbolTable = ({ symbols }: SymbolTableProps) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Tabla de simbolos</h3>
        <span className="text-xs text-slate-400">{symbols.length} simbolos</span>
      </div>
      {symbols.length === 0 ? (
        <p className="text-sm text-slate-400">Sin simbolos para mostrar.</p>
      ) : (
        <div className="max-h-72 overflow-auto rounded-xl border border-white/10 bg-slate-950/50">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-950/90 text-xs uppercase text-slate-400 backdrop-blur">
              <tr className="border-b border-white/10">
                <th className="px-3 py-2">Identificador</th>
                <th className="px-3 py-2">Tipo</th>
                <th className="px-3 py-2">Linea</th>
                <th className="px-3 py-2">Valor</th>
              </tr>
            </thead>
            <tbody className="text-slate-200">
              {symbols.map((symbol, index) => (
                <tr
                  key={`${symbol.identifier}-${index}`}
                  className="border-b border-white/5 last:border-none"
                >
                  <td className="px-3 py-2 font-medium text-emerald-200">
                    <span className="block truncate">{symbol.identifier}</span>
                  </td>
                  <td className="px-3 py-2">{symbol.dataType}</td>
                  <td className="px-3 py-2">{symbol.line}</td>
                  <td className="px-3 py-2 font-mono text-xs text-slate-200">
                    <span className="block truncate">{symbol.value ?? '-'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default SymbolTable
