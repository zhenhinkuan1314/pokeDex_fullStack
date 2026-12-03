using System.Text.Json.Serialization;

namespace backend.Model;

public record PokemonSummaryDto(int Id, string Name, string PrimaryType, string? SecondaryType);

public record PokemonDetailDto(
    int Id,
    string Name,
    IReadOnlyList<string> Types,
    int HeightDecimeters,
    int WeightHectograms,
    string Description
);

public record PokemonListResponse(
    [property: JsonPropertyName("count")] int Count,
    [property: JsonPropertyName("next")] string? Next,
    [property: JsonPropertyName("previous")] string? Previous,
    [property: JsonPropertyName("results")] List<PokemonListItem> Results
);

public record PokemonListItem(
    [property: JsonPropertyName("name")] string Name,
    [property: JsonPropertyName("url")] string Url
);

// Raw API response for /pokemon/{id or name}
public record PokemonApiDetailResponse(
    [property: JsonPropertyName("name")] string Name,
    [property: JsonPropertyName("height")] int Height,
    [property: JsonPropertyName("weight")] int Weight,
    [property: JsonPropertyName("sprites")] PokemonSprites? Sprites,
    [property: JsonPropertyName("types")] List<PokemonTypeSlot> Types
);

public record PokemonSprites(
    [property: JsonPropertyName("front_default")] string? FrontDefault,
    [property: JsonPropertyName("other")] OtherSprites? Other
);

public record OtherSprites(
    [property: JsonPropertyName("home")] HomeSprites? Home
);

public record HomeSprites(
    [property: JsonPropertyName("front_default")] string? FrontDefault
);

public record PokemonTypeSlot(
    [property: JsonPropertyName("slot")] int Slot,
    [property: JsonPropertyName("type")] NamedApiResource Type
);

public record NamedApiResource(
    [property: JsonPropertyName("name")] string Name,
    [property: JsonPropertyName("url")] string Url
);

// Clean output model matching your required fields
public record PokemonDetail(
    string Name,
    string? Image,
    List<string> Types,
    int Height,
    int Weight
);

public sealed record PokemonPagedResult(
    IReadOnlyList<PokemonDetail> PokemonList,
    int TotalCount);