namespace MiniCompiler.Models;

public class CompileResult
{
    public List<TokenInfo> Tokens { get; set; } = new();
    public List<SymbolInfo> Symbols { get; set; } = new();
    public List<CompilerError> Errors { get; set; } = new();
    public List<string> IntermediateCode { get; set; } = new();
    public bool Success => Errors.Count == 0;
}