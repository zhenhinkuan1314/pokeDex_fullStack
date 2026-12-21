using backend.Interface;
using backend.Model;
using Microsoft.Data.Sqlite;

namespace backend.Repositories;

public sealed class PokeDatabaseRepository : IPokeDatabaseRepository
{
    private readonly string _connectionString;

    public PokeDatabaseRepository(IConfiguration configuration)
    {
        _connectionString = configuration["ConnectionStrings:PokedexDb"]
            ?? "Data Source=pokedex.db";
    }

    public PokeDatabaseRepository(string connectionString)
    {
        _connectionString = connectionString;
    }

    public async Task<IReadOnlyList<PokemonSummaryDto>> GetAllPokeDatabaseAsync(
        string? typeFilter,
        int page,
        int pageSize,
        CancellationToken cancellationToken = default)
    {
        int safePage = page < 1 ? 1 : page;
        int safePageSize = pageSize < 1 ? 20 : Math.Min(pageSize, 100);
        int offset = (safePage - 1) * safePageSize;

        const string sql = """
            WITH FilteredPokemon AS (
                SELECT
                    p.Id,
                    p.Name
                FROM Pokemon p
                WHERE (@TypeFilter IS NULL OR EXISTS (
                    SELECT 1
                    FROM PokemonTypes pt
                    WHERE pt.PokemonId = p.Id
                      AND pt.TypeName = @TypeFilter
                ))
                ORDER BY p.Id ASC
                LIMIT @PageSize OFFSET @Offset
            )
            SELECT
                fp.Id,
                fp.Name,
                MAX(CASE WHEN pt.Slot = 1 THEN pt.TypeName END) AS PrimaryType,
                MAX(CASE WHEN pt.Slot = 2 THEN pt.TypeName END) AS SecondaryType
            FROM FilteredPokemon fp
            LEFT JOIN PokemonTypes pt ON pt.PokemonId = fp.Id
            GROUP BY fp.Id, fp.Name
            ORDER BY fp.Id ASC;
            """;

        List<PokemonSummaryDto> results = new List<PokemonSummaryDto>();

        await using SqliteConnection connection = new SqliteConnection(_connectionString);
        await connection.OpenAsync(cancellationToken);

        await using SqliteCommand command = connection.CreateCommand();
        command.CommandText = sql;
        command.Parameters.AddWithValue("@TypeFilter", (object?)typeFilter ?? DBNull.Value);
        command.Parameters.AddWithValue("@PageSize", safePageSize);
        command.Parameters.AddWithValue("@Offset", offset);

        await using SqliteDataReader reader = await command.ExecuteReaderAsync(cancellationToken);
        while (await reader.ReadAsync(cancellationToken))
        {
            int id = reader.GetInt32(0);
            string name = reader.GetString(1);
            string primaryType = reader.IsDBNull(2) ? string.Empty : reader.GetString(2);
            string? secondaryType = reader.IsDBNull(3) ? null : reader.GetString(3);

            results.Add(new PokemonSummaryDto(id, name, primaryType, secondaryType));
        }

        return results;
    }
}