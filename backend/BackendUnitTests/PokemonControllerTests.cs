using backend.Controllers;
using backend.Interface;
using backend.Model;
using Microsoft.AspNetCore.Mvc;
using NSubstitute;
using Xunit;

public class PokedexControllerTests
{
    [Fact]
    public async Task GetAllPokeApi_ReturnsOk_WithPagedPokemonResult()
    {
        // Arrange
        IpokedexService service = Substitute.For<IpokedexService>();
        var expectedItems = new List<PokemonDetail>
        {
            new("bulbasaur", "https://example.com/bulbasaur.png", new List<string> { "grass", "poison" }, 7, 69)
        };
        var expectedResult = new PokemonPagedResult(expectedItems, 1351);

        service.GetAllPokeApiAsync(10, 0, Arg.Any<CancellationToken>())
            .Returns(expectedResult);

        var controller = new PokedexController(service);

        // Act
        ActionResult<PokemonPagedResult> actionResult =
            await controller.GetAllPokeApi(limit: 10, offset: 0, cancellationToken: CancellationToken.None);

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(actionResult.Result);
        var actual = Assert.IsType<PokemonPagedResult>(okResult.Value);
        Assert.Equal(1351, actual.TotalCount);
        Assert.Single(actual.PokemonList);
        Assert.Equal("bulbasaur", actual.PokemonList[0].Name);
    }
}