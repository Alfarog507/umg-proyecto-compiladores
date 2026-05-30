import { useState } from 'react'
import CodeEditor from './components/CodeEditor'
import ResultSummary from './components/ResultSummary'
import ResultTabs from './components/ResultTabs'
import { compileCode } from './services/compilerApi'
import type { CompileResult } from './types/compiler'

const initialCodeSample = `entero edad = 20;
decimal salario = 3500.50;
texto nombre = "Gabriel";
booleano activo = verdadero;

edad = edad + 1;

si (edad > 18) {
    salario = salario + 1000;
}`

function App() {
  const [sourceCode, setSourceCode] = useState(initialCodeSample)
  const [compileResult, setCompileResult] = useState<CompileResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [requestError, setRequestError] = useState<string | null>(null)

  const handleCompile = async () => {
    setIsLoading(true)
    setRequestError(null)

    try {
      const result = await compileCode(sourceCode)
      setCompileResult(result)
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo conectar con el servidor.'
      setRequestError(message)
      setCompileResult(null)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen text-slate-100">
      <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-300/70">
              Proyecto de Compiladores
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold text-white md:text-4xl">
              Mini Compilador UMG
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Analizador lexico, sintactico y semantico con ANTLR4
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <ResultSummary result={compileResult} />
            <button
              type="button"
              onClick={handleCompile}
              disabled={isLoading}
              className="group inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-gradient-to-r from-cyan-500/80 to-emerald-400/80 px-6 py-2 text-sm font-semibold text-slate-950 shadow-[0_10px_25px_-12px_rgba(6,182,212,0.8)] transition hover:from-cyan-400 hover:to-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
              )}
              Compilar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <section className="flex flex-col gap-4">
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.9)]">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">Editor</h2>
                <p className="text-xs text-slate-400">
                  Escribe o pega el codigo fuente a compilar.
                </p>
              </div>
              <div className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs text-slate-300">
                {isLoading ? 'Compilando...' : 'Listo'}
              </div>
            </div>
            <CodeEditor value={sourceCode} onChange={setSourceCode} />
          </div>

          {requestError && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
              {requestError}
            </div>
          )}
        </section>

        <section className="flex min-w-0 flex-col gap-4">
          <ResultTabs result={compileResult} isLoading={isLoading} />
        </section>
      </main>
    </div>
  )
}

export default App
