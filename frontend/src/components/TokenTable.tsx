import type { TokenInfo } from '../types/compiler'

interface TokenTableProps {
  tokens: TokenInfo[]
}

const TokenTable = ({ tokens }: TokenTableProps) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Tabla de tokens</h3>
        <span className="text-xs text-slate-400">{tokens.length} tokens</span>
      </div>
      {tokens.length === 0 ? (
        <p className="text-sm text-slate-400">Sin tokens para mostrar.</p>
      ) : (
        <div className="max-h-72 overflow-auto rounded-xl border border-white/10 bg-slate-950/50">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-950/90 text-xs uppercase text-slate-400 backdrop-blur">
              <tr className="border-b border-white/10">
                <th className="px-3 py-2">Tipo</th>
                <th className="px-3 py-2">Lexema</th>
                <th className="px-3 py-2">Linea</th>
                <th className="px-3 py-2">Columna</th>
              </tr>
            </thead>
            <tbody className="text-slate-200">
              {tokens.map((token, index) => (
                <tr
                  key={`${token.lexeme}-${index}`}
                  className="border-b border-white/5 last:border-none"
                >
                  <td className="px-3 py-2 font-medium text-cyan-200">
                    {token.type}
                  </td>
                  <td className="px-3 py-2 font-mono text-xs text-slate-200">
                    <span className="block truncate">{token.lexeme}</span>
                  </td>
                  <td className="px-3 py-2">{token.line}</td>
                  <td className="px-3 py-2">{token.column}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default TokenTable
