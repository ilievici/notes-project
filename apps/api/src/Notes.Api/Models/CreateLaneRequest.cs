using System.ComponentModel.DataAnnotations;

namespace Notes.Api.Models;

/// <summary>
/// Request model for creating a new lane.
/// </summary>
public class CreateLaneRequest
{
    /// <summary>
    /// Gets or sets the name of the lane.
    /// </summary>
    [Required]
    [MaxLength(100)]
    public required string Name { get; set; }
}
