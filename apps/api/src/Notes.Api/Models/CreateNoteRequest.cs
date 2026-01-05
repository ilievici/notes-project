using System.ComponentModel.DataAnnotations;

namespace Notes.Api.Models;

/// <summary>
/// Request model for creating a new note.
/// </summary>
public class CreateNoteRequest
{
    /// <summary>
    /// Gets or sets the content of the note.
    /// </summary>
    [Required]
    public required string Content { get; set; }

    /// <summary>
    /// Gets or sets the tags associated with the note.
    /// </summary>
    public List<string>? Tags { get; set; }
}
