using backend.Model;
using backend.Repositories;
using Xunit;

public sealed class PokeDatabaseRepositoryTests : IAsyncLifetime
{
    private readonly string _dbPath;
    private readonly string _connectionString;
    private readonly PokeDatabaseRepository _repository;

    public PokeDatabaseRepositoryTests()
    {
        _dbPath = Path.Combine(Path.GetTempPath(), $"pokedex_test_{Guid.NewGuid():N}.db");
        _connectionString = $"Data Source={_dbPath}";
        _repository = new PokeDatabaseRepository(_connectionString);
    }

    public async Task InitializeAsync()
    {
        PokeDatabaseInitializer initializer = new PokeDatabaseInitializer(_connectionString);
        await initializer.InitializeAsync();
    }

    public Task DisposeAsync()
    {
        Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();
        if (File.Exists(_dbPath))
        {
            File.Delete(_dbPath);
        }

        return Task.CompletedTask;
    }

    [Fact]
    public async Task GetAllPokeDatabaseAsync_FiltersByType_AndPivotsSecondaryType()
    {
        IReadOnlyList<PokemonSummaryDto> results = await _repository.GetAllPokeDatabaseAsync(
            typeFilter: "Fire",
            page: 1,
            pageSize: 10);

        Assert.Equal(2, results.Count);
        Assert.Equal(new PokemonSummaryDto(4, "Charmander", "Fire", null), results[0]);
        Assert.Equal(new PokemonSummaryDto(6, "Charizard", "Fire", "Flying"), results[1]);
    }
}