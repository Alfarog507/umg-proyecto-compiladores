using MiniCompiler.Generated;

namespace MiniCompiler.Services.Compiler;

public class IntermediateCodeService : MiniBaseVisitor<string>
{
    private readonly List<string> _code;
    private int _tempCounter = 1;
    private int _labelCounter = 1;

    public IntermediateCodeService(List<string> code)
    {
        _code = code;
    }

    public override string VisitPrograma(MiniParser.ProgramaContext context)
    {

        foreach (var instruction in context.instruccion())
        {
            Visit(instruction);
        }

        return string.Empty;
    }

    public override string VisitInstruccion(MiniParser.InstruccionContext context)
    {

        if (context.declaracion() is not null)
            return Visit(context.declaracion());

        if (context.asignacion() is not null)
            return Visit(context.asignacion());

        if (context.condicional() is not null)
            return Visit(context.condicional());

        return string.Empty;
    }

    public override string VisitDeclaracion(MiniParser.DeclaracionContext context)
    {
        var identifier = context.ID().GetText();

        var expressionResult = GenerateExpression(context.expresion());

        _code.Add($"{identifier} = {expressionResult}");

        return identifier;
    }

    public override string VisitAsignacion(MiniParser.AsignacionContext context)
    {
        var identifier = context.ID().GetText();

        var expressionResult = GenerateExpression(context.expresion());

        _code.Add($"{identifier} = {expressionResult}");

        return identifier;
    }

    public override string VisitCondicional(MiniParser.CondicionalContext context)
    {
        var left = GenerateExpression(context.condicion().expresion(0));

        var op = context.condicion().operadorRelacional().GetText();

        var right = GenerateExpression(context.condicion().expresion(1));

        var trueLabel = NewLabel();

        var falseLabel = NewLabel();

        _code.Add($"if {left} {op} {right} goto {trueLabel}");

        _code.Add($"goto {falseLabel}");

        _code.Add($"{trueLabel}:");

        foreach (var instruction in context.instruccion())
        {
            Visit(instruction);
        }

        _code.Add($"{falseLabel}:");

        return string.Empty;
    }

    private string GenerateExpression(MiniParser.ExpresionContext context)
    {
        if (context.ChildCount == 1)
        {
            return GenerateTerm(context.termino());
        }

        var leftText = context.expresion().GetText();

        var rightText = context.termino().GetText();

        var op = context.GetChild(1).GetText();

        var temp = NewTemp();

        _code.Add($"{temp} = {leftText} {op} {rightText}");

        return temp;
    }

    private string GenerateTerm(MiniParser.TerminoContext context)
    {
        if (context.ChildCount == 1)
        {
            return GenerateFactor(context.factor());
        }

        var leftText = context.termino().GetText();

        var rightText = context.factor().GetText();

        var op = context.GetChild(1).GetText();

        var temp = NewTemp();

        _code.Add($"{temp} = {leftText} {op} {rightText}");
        
        return temp;
    }

    private string GenerateFactor(MiniParser.FactorContext context)
    {
        if (context.NUMBER() is not null)
            return context.NUMBER().GetText();

        if (context.STRING() is not null)
            return context.STRING().GetText();

        if (context.TRUE() is not null)
            return context.TRUE().GetText();

        if (context.FALSE() is not null)
            return context.FALSE().GetText();

        if (context.ID() is not null)
            return context.ID().GetText();

        if (context.expresion() is not null)
            return GenerateExpression(context.expresion());

        return context.GetText();
    }

    private string NewTemp()
    {
        return $"t{_tempCounter++}";
    }

    private string NewLabel()
    {
        return $"L{_labelCounter++}";
    }
}