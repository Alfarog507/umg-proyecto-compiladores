namespace MiniCompiler.Models;

public class SymbolInfo
{
    public string Identifier { get; set; } = string.Empty;
    public string DataType { get; set; } = string.Empty;
    public int Line { get; set; }
    public string? Value { get; set; }
}