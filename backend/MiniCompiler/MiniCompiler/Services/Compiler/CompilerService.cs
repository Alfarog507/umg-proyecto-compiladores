using Antlr4.Runtime;
using MiniCompiler.Compiler;
using MiniCompiler.Generated;
using MiniCompiler.Models;

namespace MiniCompiler.Services.Compiler;

public class CompilerService
{
    public CompileResult Compile(string sourceCode)
    {
        var result = new CompileResult();
        var inputStream = new AntlrInputStream(sourceCode);
        var lexer = new MiniLexer(inputStream);
        
        lexer.RemoveErrorListeners();

        lexer.AddErrorListener(new SyntaxErrorListener<int>(result.Errors));

        var tokenStream = new CommonTokenStream(lexer);
        tokenStream.Fill();
        
        foreach (var token in tokenStream.GetTokens())
        {
            if (token.Type == TokenConstants.EOF)
                continue;
            result.Tokens.Add(new TokenInfo
            {
                Type = MiniLexer.DefaultVocabulary.GetSymbolicName(token.Type)
                       ?? MiniLexer.DefaultVocabulary.GetLiteralName(token.Type)
                       ?? token.Type.ToString(),
                Lexeme = token.Text ?? string.Empty,
                Line = token.Line,
                Column = token.Column
            });
        }

        var parser = new MiniParser(tokenStream);
        parser.RemoveErrorListeners();
        parser.AddErrorListener(new SyntaxErrorListener<IToken>(result.Errors));
        var tree = parser.programa();

        var semanticAnalyzer = new SemanticAnalyzerService(result);
        semanticAnalyzer.Visit(tree);

        if (result.Errors.Any())
            return result;

        var intermediateCodeService = new IntermediateCodeService(result.IntermediateCode);
        intermediateCodeService.Visit(tree);

        return result;
    }
}