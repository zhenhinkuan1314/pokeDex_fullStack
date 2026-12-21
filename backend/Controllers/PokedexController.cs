using backend.Interface;
using backend.Model;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

/// <summary>
/// Exposes read endpoints for browsing Pokédex data across local/cached records and external PokeAPI queries.
/// </summary>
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
    /// Lists Pokédex summaries, optionally filtered by case-insensitive name search, Pokédex data are created within service layer
    /// </summary>
    /// <param name="name">Optional Pokémon name filter.</param>
    /// <param name="cancellationToken">Request cancellation token.</param>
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
    /// Fetches full details for a single Pokémon by numeric ID, Pokédex data are created within service layer.
    /// </summary>
    /// <param name="id">Positive Pokémon identifier.</param>
    /// <param name="cancellationToken">Request cancellation token.</param>
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(PokemonDetailDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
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
    /// Proxies paginated Pokémon listings directly from PokeAPI for upstream exploration/sync.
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

    /// <summary>
    /// Queries persisted Pokémon records with type filtering and 1-based pagination, Pokemon data are created via SQL Lites, without proper MSSql
    /// </summary>
    [HttpGet("database")]
    [ProducesResponseType(typeof(IReadOnlyList<PokemonSummaryDto>), StatusCodes.Status200OK)]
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