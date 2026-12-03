using System.Net.Http.Json;
using backend.Model;
using Microsoft.Extensions.Logging;

namespace backend.Utilities;

public sealed class PokeApiService
{
    private readonly HttpClient _httpClient;
    private readonly ILogger<PokeApiService> _logger;

    public PokeApiService(HttpClient httpClient, ILogger<PokeApiService> logger)
    {
        _httpClient = httpClient;
        _logger = logger;
    }

    public async Task<PokemonPagedResult> GetPokemonListAsync(
        int limit = 20,
        int offset = 0,
        CancellationToken cancellationToken = default)
    {
        string relativeUrl = $"pokemon?limit={limit}&offset={offset}";
        _logger.LogMethodInfo($"Requesting list from {relativeUrl}");

        try
        {
            PokemonListResponse? listResponse =
                await _httpClient.GetFromJsonAsync<PokemonListResponse>(relativeUrl, cancellationToken);

            if (listResponse is null)
            {
                _logger.LogMethodWarn($"Null list response for Limit={limit}, Offset={offset}");
                return new PokemonPagedResult(Array.Empty<PokemonDetail>(), 0);
            }

            int totalCount = listResponse.Count;

            if (listResponse.Results.Count == 0)
            {
                _logger.LogMethodInfo($"Empty results for Limit={limit}, Offset={offset} (TotalCount={totalCount})");
                return new PokemonPagedResult(Array.Empty<PokemonDetail>(), totalCount);
            }

            IEnumerable<Task<PokemonDetail?>> detailTasks = listResponse.Results
                .Select(item => GetPokemonDetailsAsync(item.Name, item.Url, cancellationToken));

            PokemonDetail?[] details = await Task.WhenAll(detailTasks);

            List<PokemonDetail> items = details
                .Where(detail => detail is not null)
                .Cast<PokemonDetail>()
                .ToList();

            _logger.LogMethodInfo($"Loaded {items.Count}/{listResponse.Results.Count} details (TotalCount={totalCount})");
            return new PokemonPagedResult(items, totalCount);
        }
        catch (Exception ex)
        {
            _logger.LogMethodError(ex, $"Failed to fetch Pokémon list for Limit={limit}, Offset={offset}");
            throw;
        }
    }

    public async Task<PokemonDetail?> GetPokemonDetailsAsync(
        string name,
        string url,
        CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(url))
        {
            _logger.LogMethodWarn($"Missing URL for Pokémon Name={name}");
            return null;
        }

        string requestUri = ToRelativeUriIfMatchingBase(url, _httpClient.BaseAddress);

        try
        {
            PokemonApiDetailResponse? raw =
                await _httpClient.GetFromJsonAsync<PokemonApiDetailResponse>(requestUri, cancellationToken);

            if (raw is null)
            {
                _logger.LogMethodWarn($"Null detail response for Name={name}, Uri={requestUri}");
                return null;
            }

            string? imageUrl = raw.Sprites?.Other?.Home?.FrontDefault
                               ?? raw.Sprites?.FrontDefault;

            List<string> types = raw.Types
                .OrderBy(t => t.Slot)
                .Select(t => t.Type.Name)
                .ToList();

            return new PokemonDetail(
                Name: name,
                Image: imageUrl,
                Types: types,
                Height: raw.Height,
                Weight: raw.Weight
            );
        }
        catch (Exception ex)
        {
            _logger.LogMethodError(ex, $"Failed to fetch details for Name={name}, Uri={requestUri}");
            throw;
        }
    }

    private static string ToRelativeUriIfMatchingBase(string url, Uri? baseAddress)
    {
        if (baseAddress is not null &&
            Uri.TryCreate(url, UriKind.Absolute, out Uri? absoluteUrl) &&
            baseAddress.IsBaseOf(absoluteUrl))
        {
            return baseAddress.MakeRelativeUri(absoluteUrl).ToString();
        }

        return url.TrimStart('/');
    }
}