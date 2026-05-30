using Antlr4.Runtime;
using MiniCompiler.Models;

namespace MiniCompiler.Compiler;

public class SyntaxErrorListener<TSymbol> : IAntlrErrorListener<TSymbol>
{
    private readonly List<CompilerError> _errors;

    public SyntaxErrorListener(List<CompilerError> errors)
    {
        _errors = errors;
    }

    public void SyntaxError(
        TextWriter output,
        IRecognizer recognizer,
        TSymbol offendingSymbol,
        int line,
        int charPositionInLine,
        string msg,
        RecognitionException e)
    {
        _errors.Add(new CompilerError
        {
            Phase = "Sintáctico",
            Message = msg,
            Line = line,
            Column = charPositionInLine
        });
    }
}