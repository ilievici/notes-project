using Microsoft.EntityFrameworkCore;
using Notes.Api.Infrastructure.Domain;

namespace Notes.Api.Extensions;

internal static class DatabaseExtensions
{
    public static bool SeedDefaultData(this DbContext context)
    {
        // Already seeded, skip.
        if (context.Set<Lane>().Any())
        {
            return false;
        }

        var lanes = CreateDefaultLanes();

        context.Set<Lane>().AddRange(lanes);

        return true;
    }

    private static Lane[] CreateDefaultLanes()
    {
        return
        [
            new Lane
            {
                Id = "11111111-1111-1111-1111-111111111111",
                Name = "Planned",
                Order = 0,
            },
            new Lane
            {
                Id = "22222222-2222-2222-2222-222222222222",
                Name = "In progress",
                Order = 1,
            },
            new Lane
            {
                Id = "33333333-3333-3333-3333-333333333333",
                Name = "Pending",
                Order = 2,
            }
        ];
    }
}