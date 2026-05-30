export interface TokenInfo {
  type: string
  lexeme: string
  line: number
  column: number
}

export interface SymbolInfo {
  identifier: string
  dataType: string
  line: number
  value?: string
}

export interface CompilerError {
  phase: string
  message: string
  line: number
  column: number
}

export interface CompileResult {
  tokens: TokenInfo[]
  symbols: SymbolInfo[]
  errors: CompilerError[]
  intermediateCode: string[]
  success: boolean
}
