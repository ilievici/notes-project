using Microsoft.EntityFrameworkCore;
using Notes.Api.Infrastructure;

namespace Notes.Api.Extensions;

public static class ApplicationBuilderExtensions
{
    public static IApplicationBuilder UpgradeDatabase(this IApplicationBuilder app)
    {
        using var scope = app.ApplicationServices.CreateScope();

        try
        {
            using var context = scope.ServiceProvider.GetRequiredService<DatabaseContext>();

            context.Database.Migrate();

            // Seed default data if the database is empty
            if (context.SeedDefaultData())
            {
                context.SaveChanges();
            }
        }
        catch (Exception ex)
        {
            var logger = scope.ServiceProvider.GetRequiredService<ILogger<DatabaseContext>>();
            logger.LogError(ex, "Something went wrong during the database upgrade");

            throw;
        }

        return app;
    }
}
