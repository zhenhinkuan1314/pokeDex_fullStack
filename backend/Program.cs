using backend.Interface;
using backend.Services;
using backend.Utilities;
using backend.Repositories;
using Microsoft.AspNetCore.Cors.Infrastructure;
using Microsoft.OpenApi;
using Serilog;
using Swashbuckle.AspNetCore.SwaggerGen;
using Swashbuckle.AspNetCore.SwaggerUI;

WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

// 0. Logging (Serilog)
Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .WriteTo.Console()
    .WriteTo.File(
        path: "Logs/pokedex-.log",
        rollingInterval: RollingInterval.Day,
        retainedFileCountLimit: 14,
        fileSizeLimitBytes: 10 * 1024 * 1024,
        rollOnFileSizeLimit: true
    )
    .CreateLogger();

builder.Host.UseSerilog();

try
{
    Log.Information("Starting Pokédex API");

    // 1. Controllers & OpenAPI / Swagger
    builder.Services.AddControllers();
    builder.Services.AddOpenApi();
    builder.Services.AddEndpointsApiExplorer();
    builder.Services.AddSwaggerGen(delegate (SwaggerGenOptions options)
    {
        options.SwaggerDoc("v1", new OpenApiInfo
        {
            Title = "pokedex API",
            Version = "v1",
            Description = "Endpoints for browsing and searching Pokédex entries."
        });
    });

    // 2. CORS
    // builder.Services.AddCors(delegate (CorsOptions options)
    // {
    //     options.AddPolicy("AllowFrontend", delegate (CorsPolicyBuilder policy)
    //     {
    //         policy.WithOrigins("http://localhost:3000")
    //               .AllowAnyHeader()
    //               .AllowAnyMethod();
    //     });
    // });

    // 3. Configuration & Typed HttpClient
    string? pokeApiBaseUrl = builder.Configuration["PokeApi:BaseUrl"];
    if (string.IsNullOrWhiteSpace(pokeApiBaseUrl))
    {
        throw new InvalidOperationException("Missing configuration: PokeApi:BaseUrl");
    }

    builder.Services.AddHttpClient<PokeApiService>(delegate (HttpClient client)
    {
        client.BaseAddress = new Uri(pokeApiBaseUrl);
        client.Timeout = TimeSpan.FromSeconds(15);
    });

    // 4. Application Services    
    builder.Services.AddSingleton<PokeDatabaseInitializer>();
    builder.Services.AddScoped<IPokeDatabaseRepository, PokeDatabaseRepository>();
    builder.Services.AddScoped<IpokedexService, pokedexService>();

    WebApplication app = builder.Build();

    using (IServiceScope scope = app.Services.CreateScope())
    {
        PokeDatabaseInitializer initializer = scope.ServiceProvider.GetRequiredService<PokeDatabaseInitializer>();
        await initializer.InitializeAsync();
    }

    // 5. Middleware Pipeline
    if (app.Environment.IsDevelopment())
    {
        app.MapOpenApi();
        app.UseSwagger();
        app.UseSwaggerUI(delegate (SwaggerUIOptions options)
        {
            options.SwaggerEndpoint("/swagger/v1/swagger.json", "pokedex API v1");
        });
    }

    app.UseSerilogRequestLogging();
    app.UseHttpsRedirection();
    app.UseCors("AllowFrontend");
    app.UseAuthorization();
    app.MapControllers();

    app.Run();
}
catch (Exception ex)
{
    Log.Fatal(ex, "Application terminated unexpectedly");
    throw;
}
finally
{
    Log.CloseAndFlush();
}