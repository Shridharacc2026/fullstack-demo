var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();

// Allowed frontend URLs come from configuration (appsettings locally, App Settings in Azure)
var allowedOrigins = builder.Configuration.GetSection("AllowedOrigins").Get<string[]>() ?? [];

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

app.MapOpenApi();            // JSON spec at /openapi/v1.json
app.UseHttpsRedirection();
app.UseCors("Frontend");     // must come before MapControllers
app.MapControllers();

app.Run();