using backend.Model;

namespace backend.Interface;

public interface IpokedexService
{
    Task<IReadOnlyList<PokemonSummaryDto>> GetAllAsync(string? nameFilter = null, CancellationToken cancellationToken = default);
    Task<PokemonDetailDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<PokemonPagedResult> GetAllPokeApiAsync(int limit = 20, int offset = 0, CancellationToken cancellationToken = default);
}