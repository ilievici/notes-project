using System.ComponentModel.DataAnnotations;

namespace Notes.Api.Models;

/// <summary>
/// Request model for updating a note.
/// </summary>
public class UpdateNoteRequest
{
    /// <summary>
    /// Gets or sets the content of the note.
    /// </summary>
    [MaxLength(5000)]
    public string? Content { get; set; }

    /// <summary>
    /// Gets or sets the ID of the lane this note belongs to.
    /// </summary>
    public string? LaneId { get; set; }

    /// <summary>
    /// Gets or sets the status of the note.
    /// </summary>
    [RegularExpression("^(active|closed|archived)$", ErrorMessage = "Status must be 'active', 'closed', or 'archived'")]
    public string? Status { get; set; }

    /// <summary>
    /// Gets or sets the tags associated with the note.
    /// </summary>
    public List<string>? Tags { get; set; }
}
