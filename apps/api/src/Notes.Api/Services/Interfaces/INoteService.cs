using Notes.Api.Models;

namespace Notes.Api.Services.Interfaces;

/// <summary>
/// Service interface for managing notes.
/// </summary>
public interface INoteService
{
    /// <summary>
    /// Gets all notes that are not deleted.
    /// </summary>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>A list of notes.</returns>
    Task<List<NoteResponse>> GetAllAsync(CancellationToken cancellationToken);

    /// <summary>
    /// Creates a new note.
    /// </summary>
    /// <param name="request">The note creation request.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>The created note.</returns>
    Task<NoteResponse> CreateAsync(CreateNoteRequest request, CancellationToken cancellationToken);

    /// <summary>
    /// Updates an existing note.
    /// </summary>
    /// <param name="noteId">The ID of the note to update.</param>
    /// <param name="request">The note update request.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>The updated note, or null if not found.</returns>
    Task<NoteResponse?> UpdateAsync(string noteId, UpdateNoteRequest request, CancellationToken cancellationToken);
}
