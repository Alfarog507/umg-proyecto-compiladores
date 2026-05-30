interface IntermediateCodePanelProps {
  codeLines: string[]
}

const IntermediateCodePanel = ({ codeLines }: IntermediateCodePanelProps) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Codigo intermedio</h3>
        <span className="text-xs text-slate-400">
          {codeLines.length} instrucciones
        </span>
      </div>
      {codeLines.length === 0 ? (
        <p className="text-sm text-slate-400">Sin codigo intermedio.</p>
      ) : (
        <pre className="max-h-72 overflow-auto rounded-xl border border-white/10 bg-slate-950/70 p-3 font-mono text-xs text-slate-200">
          {codeLines.join('\n')}
        </pre>
      )}
    </div>
  )
}

export default IntermediateCodePanel
