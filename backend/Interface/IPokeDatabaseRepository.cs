using backend.Model;

namespace backend.Interface;

public interface IPokeDatabaseRepository
{
    Task<IReadOnlyList<PokemonSummaryDto>> GetAllPokeDatabaseAsync(
        string? typeFilter,
        int page,
        int pageSize,
        CancellationToken cancellationToken = default);
}