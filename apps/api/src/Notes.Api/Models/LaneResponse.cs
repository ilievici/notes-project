namespace Notes.Api.Models;

/// <summary>
/// Response model for a lane.
/// </summary>
public class LaneResponse
{
    /// <summary>
    /// Gets or sets the unique identifier for the lane.
    /// </summary>
    public required string Id { get; set; }

    /// <summary>
    /// Gets or sets the name of the lane.
    /// </summary>
    public required string Name { get; set; }

    /// <summary>
    /// Gets or sets the display order of the lane.
    /// </summary>
    public required int Order { get; set; }
}
