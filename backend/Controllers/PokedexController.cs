using backend.Services;
using backend.Interface;
using backend.Model;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("[controller]")]
[Produces("application/json")]
public sealed class PokedexController : ControllerBase
{
    private readonly IpokedexService _pokedexService;

    public PokedexController(IpokedexService pokedexService)
    {
        _pokedexService = pokedexService;
    }

    /// <summary>
    /// Gets all Pokédex entries, optionally filtered by name.
    /// </summary>
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<PokemonSummaryDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<PokemonSummaryDto>>> GetAll(
        [FromQuery] string? name,
        CancellationToken cancellationToken)
    {
        IReadOnlyList<PokemonSummaryDto> results = await _pokedexService.GetAllAsync(name, cancellationToken);
        return Ok(results);
    }

    /// <summary>
    /// Gets detailed information for a single Pokémon by ID.
    /// </summary>
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(PokemonDetailDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<PokemonDetailDto>> GetById(
        [FromRoute] int id,
        CancellationToken cancellationToken)
    {
        if (id <= 0)
        {
            return BadRequest("Pokémon ID must be greater than zero.");
        }

        PokemonDetailDto? pokemon = await _pokedexService.GetByIdAsync(id, cancellationToken);

        if (pokemon is null)
        {
            return NotFound($"Pokémon with ID {id} was not found.");
        }

        return Ok(pokemon);
    }

    /// <summary>
    /// Gets Pokémon entries from the external PokeAPI service.
    /// </summary>
    [HttpGet("pokeapi")]
    [ProducesResponseType(typeof(PokemonPagedResult), StatusCodes.Status200OK)]
    public async Task<ActionResult<PokemonPagedResult>> GetAllPokeApi(
        [FromQuery] int limit = 20,
        [FromQuery] int offset = 0,
        CancellationToken cancellationToken = default)
    {
        PokemonPagedResult results = await _pokedexService.GetAllPokeApiAsync(limit, offset, cancellationToken);
        return Ok(results);
    }

    [HttpGet("database")]
    public async Task<ActionResult<IReadOnlyList<PokemonSummaryDto>>> GetAllPokeDatabaseAsync(
        [FromQuery] string? type = null,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20,
        CancellationToken cancellationToken = default)
    {
        IReadOnlyList<PokemonSummaryDto> items = await _pokedexService.GetAllPokeDatabaseAsync(
            type,
            page,
            pageSize,
            cancellationToken);

        return Ok(items);
    }
}