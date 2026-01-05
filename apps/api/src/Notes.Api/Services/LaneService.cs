using Microsoft.EntityFrameworkCore;
using Notes.Api.Infrastructure;
using Notes.Api.Infrastructure.Domain;
using Notes.Api.Models;
using Notes.Api.Services.Interfaces;

namespace Notes.Api.Services;

/// <summary>
/// Service for managing lanes.
/// </summary>
public class LaneService(
    ILogger<LaneService> logger,
    DatabaseContext context) : ILaneService
{
    /// <inheritdoc />
    public async Task<List<LaneResponse>> GetAllAsync(CancellationToken cancellationToken)
    {
        logger.LogInformation("Fetching all lanes");

        var lanes = await context.Lanes
            .Where(n => !n.IsDeleted)
            .OrderBy(l => l.Order)
            .AsNoTracking()
            .Select(l => new LaneResponse
            {
                Id = l.Id,
                Name = l.Name,
                Order = l.Order
            })
            .ToListAsync(cancellationToken);

        logger.LogInformation("Retrieved {Count} lanes", lanes.Count);
        return lanes;
    }

    /// <inheritdoc />
    public async Task<LaneResponse> CreateAsync(CreateLaneRequest request, CancellationToken cancellationToken)
    {
        logger.LogInformation("Creating new lane with name: {Name}", request.Name);

        // Get the max order to place the new lane at the end
        var maxOrder = await context.Lanes
            .MaxAsync(l => (int?)l.Order, cancellationToken) ?? -1;

        var lane = new Lane
        {
            Id = Guid.NewGuid().ToString(),
            Name = request.Name,
            Order = maxOrder + 1,
            IsDeleted = false
        };

        context.Lanes.Add(lane);
        await context.SaveChangesAsync(cancellationToken);

        logger.LogInformation("Created lane with ID: {Id}", lane.Id);

        return new LaneResponse
        {
            Id = lane.Id,
            Name = lane.Name,
            Order = lane.Order
        };
    }

    /// <inheritdoc />
    public async Task<bool> DeleteAsync(string laneId, CancellationToken cancellationToken)
    {
        logger.LogInformation("Attempting to delete lane with ID: {LaneId}", laneId);

        var lane = await context.Lanes
            .Include(l => l.Notes)
            .FirstOrDefaultAsync(l => l.Id == laneId, cancellationToken);

        if (lane == null)
        {
            logger.LogWarning("Lane with ID {LaneId} not found", laneId);
            return false;
        }

        // Check if lane has active notes
        var hasActiveNotes = lane.Notes.Any(n => !n.IsDeleted && n.Status == "active");
        if (hasActiveNotes)
        {
            logger.LogWarning("Cannot delete lane {LaneId} - has active notes", laneId);
            return false;
        }

        lane.IsDeleted = true;
        await context.SaveChangesAsync(cancellationToken);

        logger.LogInformation("Successfully deleted lane with ID: {LaneId}", laneId);
        return true;
    }
}
