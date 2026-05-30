import type { CompileResult } from '../types/compiler'

const API_URL = 'https://umg-proyecto-compiladores.onrender.com/api/Compiler/compile'

export const compileCode = async (sourceCode: string): Promise<CompileResult> => {
  let response: Response

  try {
    response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sourceCode }),
    })
  } catch (error) {
    throw new Error('No se pudo conectar con el servidor.')
  }

  if (!response.ok) {
    throw new Error(`Error ${response.status}: no se pudo compilar.`)
  }

  const data = (await response.json()) as Partial<CompileResult>

  return {
    tokens: data.tokens ?? [],
    symbols: data.symbols ?? [],
    errors: data.errors ?? [],
    intermediateCode: data.intermediateCode ?? [],
    success: data.success ?? false,
  }
}
