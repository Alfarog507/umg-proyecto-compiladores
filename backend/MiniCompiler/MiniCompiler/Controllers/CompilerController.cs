using Microsoft.AspNetCore.Mvc;
using MiniCompiler.Models;
using MiniCompiler.Services.Compiler;

namespace MiniCompiler.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CompilerController : ControllerBase
{
    private readonly CompilerService _compilerService;

    public CompilerController(CompilerService compilerService)
    {
        _compilerService = compilerService;
    }

    [HttpPost("compile")]
    public ActionResult<CompileResult> Compile([FromBody] CompileRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.SourceCode))
        {
            return BadRequest("El código fuente no puede estar vacío.");
        }
        var result = _compilerService.Compile(request.SourceCode);
        return Ok(result);
    }
}


