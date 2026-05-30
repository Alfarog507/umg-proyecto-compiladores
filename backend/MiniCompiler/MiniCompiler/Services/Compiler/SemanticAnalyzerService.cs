using MiniCompiler.Generated;
using MiniCompiler.Models;

namespace MiniCompiler.Services.Compiler;

public class SemanticAnalyzerService : MiniBaseVisitor<string>
{
    private readonly CompileResult _compileResult;
    private readonly Dictionary<string, SymbolInfo> _symbols = new();
    
    public SemanticAnalyzerService(CompileResult compileResult)
    {
        _compileResult = compileResult;
    }

    public override string VisitDeclaracion(MiniParser.DeclaracionContext context)
    {
        var dataType = context.tipo().GetText();

        var identifier = context.ID().GetText();

        var value = context.expresion().GetText();

        var line = context.Start.Line;

        var column = context.Start.Column;

        if (_symbols.ContainsKey(identifier))
        {
            _compileResult.Errors.Add(new CompilerError
            {
                Phase = "Semántico",
                Message = $"La variable '{identifier}' ya fue declarada.",
                Line = line,
                Column = column
            });
            return dataType;
        }

        var expressionType = GetExpressionType(context.expresion());

        if (!IsCompatible(dataType, expressionType))
        {
            _compileResult.Errors.Add(new CompilerError
            {
                Phase = "Semántico",
                Message = $"No se puede asignar un valor de tipo '{expressionType}' a una variable de tipo '{dataType}'.",
                Line = line,
                Column = column
            });
        }

        var symbol = new SymbolInfo
        {
            Identifier = identifier,
            DataType = dataType,
            Line = line,
            Value = value
        };

        _symbols.Add(identifier, symbol);

        _compileResult.Symbols.Add(symbol);

        return dataType;
    }
    
    public override string VisitCondicional(MiniParser.CondicionalContext context)
    {
        Visit(context.condicion());
        foreach (var instruction in context.instruccion())
        {
            Visit(instruction);
        }
        return "booleano";
    }

    public override string VisitCondicion(MiniParser.CondicionContext context)
    {
        var leftType = GetExpressionType(context.expresion(0));

        var rightType = GetExpressionType(context.expresion(1));

        var line = context.Start.Line;

        var column = context.Start.Column;

        if (!AreComparable(leftType, rightType))
        {
            _compileResult.Errors.Add(new CompilerError
            {
                Phase = "Semántico",
                Message = $"No se pueden comparar valores de tipo '{leftType}' y '{rightType}'.",
                Line = line,
                Column = column
            });
        }
        return "booleano";
    }

    public override string VisitAsignacion(MiniParser.AsignacionContext context)
    {
        var identifier = context.ID().GetText();
        var line = context.Start.Line;
        var column = context.Start.Column;

        if (!_symbols.ContainsKey(identifier))
        {
            _compileResult.Errors.Add(new CompilerError
            {
                Phase = "Semántico",
                Message = $"La variable '{identifier}' no ha sido declarada.",
                Line = line,
                Column = column
            });
            return "desconocido";
        }

        var expressionType = GetExpressionType(context.expresion());
        var variableType = _symbols[identifier].DataType;

        if (!IsCompatible(variableType, expressionType))
        {
            _compileResult.Errors.Add(new CompilerError
            {
                Phase = "Semántico",
                Message = $"No se puede asignar un valor de tipo '{expressionType}' a una variable de tipo '{variableType}'.",
                Line = line,
                Column = column
            });
        }
        else
        {
            // actualizar valor en la tabla de símbolos
            _symbols[identifier].Value = context.expresion().GetText();
        }

        return variableType;
    }

    private string GetExpressionType(MiniParser.ExpresionContext context)
    {
        var text = context.GetText();

        if (text.StartsWith("\"") && text.EndsWith("\""))
            return "texto";

        if (text == "verdadero" || text == "falso")
            return "booleano";

        if (decimal.TryParse(text, out _))
        {
            return text.Contains('.') ? "decimal" : "entero";
        }

        if (_symbols.ContainsKey(text))
            return _symbols[text].DataType;

        if (context.ChildCount == 3)
        {
            var left = context.GetChild(0).GetText();
            var op = context.GetChild(1).GetText();
            var right = context.GetChild(2).GetText();
            var leftType = GetTextType(left);
            var rightType = GetTextType(right);
            
            if (op is "+" or "-" or "*" or "/")
            {
                if (leftType is "texto" || rightType is "texto")
                    return "texto";

                if (leftType is "decimal" || rightType is "decimal")
                    return "decimal";

                if (leftType is "entero" && rightType is "entero")
                    return "entero";
            }
        }
        return GetTextType(text);
    }

    private string GetTextType(string text)
    {
        if (text.StartsWith("\"") && text.EndsWith("\""))
            return "texto";

        if (text == "verdadero" || text == "falso")
            return "booleano";

        if (decimal.TryParse(text, out _))
            return text.Contains('.') ? "decimal" : "entero";

        if (_symbols.ContainsKey(text))
            return _symbols[text].DataType;

        return "desconocido";
    }

    private bool IsCompatible(string variableType, string expressionType)
    {
        if (variableType == expressionType)
            return true;

        if (variableType == "decimal" && expressionType == "entero")
            return true;

        return false;
    }

    private bool AreComparable(string leftType, string rightType)
    {
        if (leftType == rightType)
            return true;

        if ((leftType == "entero" && rightType == "decimal") ||
            (leftType == "decimal" && rightType == "entero"))
            return true;

        return false;
    }
}