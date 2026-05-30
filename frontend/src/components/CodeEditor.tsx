import Editor from '@monaco-editor/react'

interface CodeEditorProps {
  value: string
  onChange: (value: string) => void
}

const CodeEditor = ({ value, onChange }: CodeEditorProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-950/80">
      <Editor
        height="440px"
        language="plaintext"
        theme="vs-dark"
        value={value}
        onChange={(nextValue) => onChange(nextValue ?? '')}
        options={{
          fontFamily: 'JetBrains Mono, ui-monospace, SFMono-Regular, monospace',
          fontSize: 14,
          minimap: { enabled: false },
          padding: { top: 16, bottom: 16 },
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          lineNumbersMinChars: 3,
          renderLineHighlight: 'all',
          tabSize: 4,
        }}
      />
    </div>
  )
}

export default CodeEditor
