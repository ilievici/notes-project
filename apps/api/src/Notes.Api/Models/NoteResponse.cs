namespace Notes.Api.Models;

/// <summary>
/// Response model for a note.
/// </summary>
public class NoteResponse
{
    /// <summary>
    /// Gets or sets the unique identifier for the note.
    /// </summary>
    public required string Id { get; set; }

    /// <summary>
    /// Gets or sets the content of the note.
    /// </summary>
    public required string Content { get; set; }

    /// <summary>
    /// Gets or sets the ID of the lane this note belongs to.
    /// </summary>
    public required string LaneId { get; set; }

    /// <summary>
    /// Gets or sets the status of the note.
    /// </summary>
    public required string Status { get; set; }

    /// <summary>
    /// Gets or sets the tags associated with the note.
    /// </summary>
    public required List<string> Tags { get; set; }

    /// <summary>
    /// Gets or sets the position of the note within the lane.
    /// </summary>
    public required int Position { get; set; }

    /// <summary>
    /// Gets or sets whether the note is soft deleted.
    /// </summary>
    public required bool IsDeleted { get; set; }

    /// <summary>
    /// Gets or sets the timestamp when the note was created.
    /// </summary>
    public DateTime? CreatedAt { get; set; }

    /// <summary>
    /// Gets or sets the timestamp when the note was last updated.
    /// </summary>
    public DateTime? UpdatedAt { get; set; }
}
