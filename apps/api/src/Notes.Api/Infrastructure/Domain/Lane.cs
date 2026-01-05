using System.ComponentModel.DataAnnotations;

namespace Notes.Api.Infrastructure.Domain;

/// <summary>
/// Represents a lane that groups notes in a workflow column.
/// </summary>
public class Lane
{
    /// <summary>
    /// Gets or sets the unique identifier for the lane.
    /// </summary>
    [Key]
    public required string Id { get; set; }

    /// <summary>
    /// Gets or sets the name of the lane.
    /// </summary>
    [Required]
    [MaxLength(100)]
    public required string Name { get; set; }

    /// <summary>
    /// Gets or sets the display order of the lane.
    /// </summary>
    [Required]
    public required int Order { get; set; }

    /// <summary>
    /// Gets or sets whether the lane is deleted.
    /// </summary>
    public bool IsDeleted { get; set; }

    /// <summary>
    /// Navigation property for notes in this lane.
    /// </summary>
    public ICollection<Note> Notes { get; set; } = [];
}
