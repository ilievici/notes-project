using Notes.Api.Models;

namespace Notes.Api.Services.Interfaces;

/// <summary>
/// Service interface for managing lanes.
/// </summary>
public interface ILaneService
{
    /// <summary>
    /// Gets all lanes ordered by their display order.
    /// </summary>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>A list of lanes.</returns>
    Task<List<LaneResponse>> GetAllAsync(CancellationToken cancellationToken);

    /// <summary>
    /// Creates a new lane.
    /// </summary>
    /// <param name="request">The lane creation request.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>The created lane.</returns>
    Task<LaneResponse> CreateAsync(CreateLaneRequest request, CancellationToken cancellationToken);

    /// <summary>
    /// Deletes a lane by ID if it has no active notes.
    /// </summary>
    /// <param name="laneId">The ID of the lane to delete.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>True if deleted successfully, false if lane has active notes.</returns>
    Task<bool> DeleteAsync(string laneId, CancellationToken cancellationToken);
}
