namespace MiniCompiler.Models;

public class TokenInfo
{
    public string Type { get; set; } = string.Empty;
    public string Lexeme { get; set; } = string.Empty;
    public int Line { get; set; }
    public int Column { get; set; }
}