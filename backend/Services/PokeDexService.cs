using backend.Interface;
using backend.Model;
using backend.Utilities;
using Microsoft.Extensions.Logging;

namespace backend.Services;

public sealed class pokedexService : IpokedexService
{
    private readonly PokeApiService _pokeApiService;
    private readonly IPokeDatabaseRepository _pokeDatabaseRepository;
    private readonly ILogger<pokedexService> _logger;

    public pokedexService(
        PokeApiService pokeApiService,
        IPokeDatabaseRepository pokeDatabaseRepository,
        ILogger<pokedexService> logger)
    {
        _pokeApiService = pokeApiService;
        _pokeDatabaseRepository = pokeDatabaseRepository;
        _logger = logger;
    }

    private static readonly IReadOnlyList<PokemonDetailDto> SeedEntries =
    [
        new(
            1,
            "Bulbasaur",
            ["Grass", "Poison"],
            7,
            69,
            "A strange seed was planted on its back at birth. The plant sprouts and grows with this Pokémon."
        ),
        new(
            4,
            "Charmander",
            ["Fire"],
            6,
            85,
            "From the time it is born, a flame burns at the tip of its tail. Its life would end if the flame were to go out."
        ),
        new(
            7,
            "Squirtle",
            ["Water"],
            5,
            90,
            "When it retracts its long neck into its shell, it squirts out water with vigorous force."
        ),
        new(
            25,
            "Pikachu",
            ["Electric"],
            4,
            60,
            "Pikachu that can generate powerful electricity have cheek sacs that are extra soft and super stretchy."
        )
    ];

    public async Task<IReadOnlyList<PokemonSummaryDto>> GetAllAsync(
        string? nameFilter = null,
        CancellationToken cancellationToken = default)
    {
        await Task.CompletedTask;

        string normalizedFilter = string.IsNullOrWhiteSpace(nameFilter) ? "<none>" : nameFilter.Trim();
        _logger.LogMethodDebug($"Filtering seed entries with NameFilter={normalizedFilter}");

        IEnumerable<PokemonDetailDto> query = SeedEntries;

        if (!string.IsNullOrWhiteSpace(nameFilter))
        {
            string normalized = nameFilter.Trim();
            query = query.Where(p => p.Name.Contains(normalized, StringComparison.OrdinalIgnoreCase));
        }

        List<PokemonSummaryDto> summaries = query
            .OrderBy(p => p.Id)
            .Select(p => new PokemonSummaryDto(
                p.Id,
                p.Name,
                p.Types.Count > 0 ? p.Types[0] : string.Empty,
                p.Types.Count > 1 ? p.Types[1] : null
            ))
            .ToList();

        _logger.LogMethodDebug($"Returned {summaries.Count} seed Pokémon summaries");
        return summaries;
    }

    public async Task<PokemonDetailDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        await Task.CompletedTask;

        if (id <= 0)
        {
            _logger.LogMethodWarn($"Invalid Id={id} requested");
            return null;
        }

        PokemonDetailDto? match = SeedEntries.FirstOrDefault(p => p.Id == id);

        if (match is null)
        {
            _logger.LogMethodWarn($"Seed Pokémon with Id={id} was not found");
        }

        return match;
    }

    public async Task<PokemonPagedResult> GetAllPokeApiAsync(
        int limit = 20,
        int offset = 0,
        CancellationToken cancellationToken = default)
    {
        _logger.LogMethodInfo($"Requesting PokéAPI page with Limit={limit}, Offset={offset}");

        try
        {
            PokemonPagedResult pokeList = await _pokeApiService.GetPokemonListAsync(
                limit,
                offset,
                cancellationToken
            );

            _logger.LogMethodInfo($"Received {pokeList.PokemonList.Count} PokéAPI entries (TotalCount={pokeList.TotalCount})");
            return pokeList;
        }
        catch (Exception ex)
        {
            _logger.LogMethodError(ex, $"Failed to fetch PokéAPI page for Limit={limit}, Offset={offset}");
            throw;
        }
    }

    public Task<IReadOnlyList<PokemonSummaryDto>> GetAllPokeDatabaseAsync(
    string? typeFilter,
    int page,
    int pageSize,
    CancellationToken cancellationToken = default)
    {
        int safePage = page < 1 ? 1 : page;
        int safePageSize = pageSize < 1 ? 20 : Math.Min(pageSize, 100);

        return _pokeDatabaseRepository.GetAllPokeDatabaseAsync(
            typeFilter,
            safePage,
            safePageSize,
            cancellationToken);
    }
}