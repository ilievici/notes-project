using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Notes.Api.Infrastructure.Domain;

/// <summary>
/// Represents a note in the system.
/// </summary>
public class Note
{
    /// <summary>
    /// Gets or sets the unique identifier for the note.
    /// </summary>
    [Key]
    public required string Id { get; set; }

    /// <summary>
    /// Gets or sets the content of the note.
    /// </summary>
    [Required]
    public required string Content { get; set; }

    /// <summary>
    /// Gets or sets the ID of the lane this note belongs to.
    /// </summary>
    [Required]
    public required string LaneId { get; set; }

    /// <summary>
    /// Gets or sets the status of the note.
    /// </summary>
    [Required]
    [MaxLength(20)]
    public required string Status { get; set; } // active, closed, archived

    /// <summary>
    /// Gets or sets the tags associated with the note.
    /// </summary>
    [Required]
    [Column(TypeName = "jsonb")]
    public required List<string> Tags { get; set; }

    /// <summary>
    /// Gets or sets the position of the note within the lane.
    /// </summary>
    [Required]
    public required int Position { get; set; }

    /// <summary>
    /// Gets or sets whether the note is soft deleted.
    /// </summary>
    [Required]
    public required bool IsDeleted { get; set; }

    /// <summary>
    /// Gets or sets the timestamp when the note was created.
    /// </summary>
    public DateTime? CreatedAt { get; set; }

    /// <summary>
    /// Gets or sets the timestamp when the note was last updated.
    /// </summary>
    public DateTime? UpdatedAt { get; set; }

    /// <summary>
    /// Navigation property for the lane this note belongs to.
    /// </summary>
    [ForeignKey(nameof(LaneId))]
    public Lane? Lane { get; set; }
}
