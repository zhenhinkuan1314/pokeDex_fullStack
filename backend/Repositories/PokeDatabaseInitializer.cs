using Microsoft.Data.Sqlite;

namespace backend.Repositories;

public sealed class PokeDatabaseInitializer
{
    private readonly string _connectionString;

    public PokeDatabaseInitializer(IConfiguration configuration)
    {
        _connectionString = configuration["ConnectionStrings:PokedexDb"]
            ?? "Data Source=pokedex.db";
    }

    public PokeDatabaseInitializer(string connectionString)
    {
        _connectionString = connectionString;
    }

    public async Task InitializeAsync(CancellationToken cancellationToken = default)
    {
        const string sql = """
            CREATE TABLE IF NOT EXISTS Pokemon (
                Id INTEGER PRIMARY KEY,
                Name TEXT NOT NULL COLLATE NOCASE
            );

            CREATE TABLE IF NOT EXISTS PokemonTypes (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                PokemonId INTEGER NOT NULL,
                Slot INTEGER NOT NULL,
                TypeName TEXT NOT NULL COLLATE NOCASE,
                FOREIGN KEY (PokemonId) REFERENCES Pokemon(Id)
            );

            CREATE INDEX IF NOT EXISTS IX_PokemonTypes_PokemonId_Slot
                ON PokemonTypes (PokemonId, Slot);

            CREATE INDEX IF NOT EXISTS IX_PokemonTypes_TypeName
                ON PokemonTypes (TypeName);

            INSERT OR IGNORE INTO Pokemon (Id, Name) VALUES
                (1, 'Bulbasaur'),
                (4, 'Charmander'),
                (7, 'Squirtle'),
                (25, 'Pikachu'),
                (6, 'Charizard');

            INSERT OR IGNORE INTO PokemonTypes (Id, PokemonId, Slot, TypeName) VALUES
                (1, 1, 1, 'Grass'),
                (2, 1, 2, 'Poison'),
                (3, 4, 1, 'Fire'),
                (4, 7, 1, 'Water'),
                (5, 25, 1, 'Electric'),
                (6, 6, 1, 'Fire'),
                (7, 6, 2, 'Flying');
            """;

        await using SqliteConnection connection = new SqliteConnection(_connectionString);
        await connection.OpenAsync(cancellationToken);

        await using SqliteCommand command = connection.CreateCommand();
        command.CommandText = sql;
        await command.ExecuteNonQueryAsync(cancellationToken);
    }
}