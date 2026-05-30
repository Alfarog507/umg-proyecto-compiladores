#!/bin/bash

# Script para regenerar archivos ANTLR a partir de Mini.g4
# Uso: ./regenerate-antlr.sh

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$SCRIPT_DIR/.."
ANTLR_JAR="$PROJECT_ROOT/Tools/antlr-4.13.1-complete.jar"
OUTPUT_DIR="$PROJECT_ROOT/Generated"

echo "Regenerando archivos ANTLR desde Mini.g4..."
echo "Directorio actual: $SCRIPT_DIR"
echo "JAR ANTLR: $ANTLR_JAR"
echo "Directorio salida: $OUTPUT_DIR"
echo ""

cd "$SCRIPT_DIR"

java -jar "$ANTLR_JAR" \
  -Dlanguage=CSharp \
  -visitor \
  -listener \
  -package MiniCompiler.Generated \
  -o "$OUTPUT_DIR" \
  Mini.g4

if [ $? -eq 0 ]; then
  echo ""
  echo "✅ Archivos regenerados exitosamente"
  echo "Los archivos ahora incluyen namespace: MiniCompiler.Generated"
else
  echo ""
  echo "❌ Error al regenerar archivos ANTLR"
  exit 1
fi

