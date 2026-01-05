using Microsoft.EntityFrameworkCore;
using Notes.Api.Infrastructure;
using Notes.Api.Infrastructure.Domain;
using Notes.Api.Models;
using Notes.Api.Services.Interfaces;

namespace Notes.Api.Services;

/// <summary>
/// Service for managing notes.
/// </summary>
public class NoteService(
    ILogger<NoteService> logger,
    DatabaseContext context) : INoteService
{
    /// <inheritdoc />
    public async Task<List<NoteResponse>> GetAllAsync(CancellationToken cancellationToken)
    {
        logger.LogInformation("Fetching all notes");

        var notes = await context.Notes
            .Where(n => !n.IsDeleted)
            .OrderBy(n => n.LaneId)
            .ThenBy(n => n.Position)
            .AsNoTracking()
            .Select(n => new NoteResponse
            {
                Id = n.Id,
                Content = n.Content,
                LaneId = n.LaneId,
                Status = n.Status,
                Tags = n.Tags,
                Position = n.Position,
                IsDeleted = n.IsDeleted,
                CreatedAt = n.CreatedAt,
                UpdatedAt = n.UpdatedAt
            })
            .ToListAsync(cancellationToken);

        logger.LogInformation("Retrieved {Count} notes", notes.Count);
        return notes;
    }

    /// <inheritdoc />
    public async Task<NoteResponse> CreateAsync(CreateNoteRequest request, CancellationToken cancellationToken)
    {
        logger.LogInformation("Creating new note");

        var defaultLaneId = await context.Lanes
            .OrderBy(l => l.Order)
            .Select(l => l.Id)
            .FirstOrDefaultAsync(cancellationToken) ?? throw new InvalidOperationException("No lanes available to assign the note to.");

        // Get the max position in the target lane to place the new note at the end
        var maxPosition = await context.Notes
            .Where(n => n.LaneId == defaultLaneId && !n.IsDeleted)
            .MaxAsync(n => (int?)n.Position, cancellationToken) ?? -1;

        var now = DateTime.UtcNow;
        var note = new Note
        {
            Id = Guid.NewGuid().ToString(),
            Content = request.Content,
            LaneId = defaultLaneId,
            Status = "active",
            Tags = request.Tags ?? [],
            Position = maxPosition + 1,
            IsDeleted = false,
            CreatedAt = now,
            UpdatedAt = now
        };

        context.Notes.Add(note);
        await context.SaveChangesAsync(cancellationToken);

        logger.LogInformation("Created note with ID: {Id}", note.Id);

        return new NoteResponse
        {
            Id = note.Id,
            Content = note.Content,
            LaneId = note.LaneId,
            Status = note.Status,
            Tags = note.Tags,
            Position = note.Position,
            IsDeleted = note.IsDeleted,
            CreatedAt = note.CreatedAt,
            UpdatedAt = note.UpdatedAt
        };
    }

    /// <inheritdoc />
    public async Task<NoteResponse?> UpdateAsync(string noteId, UpdateNoteRequest request, CancellationToken cancellationToken)
    {
        logger.LogInformation("Updating note with ID: {NoteId}", noteId);

        var note = await context.Notes
            .FirstOrDefaultAsync(n => n.Id == noteId, cancellationToken);

        if (note == null)
        {
            logger.LogWarning("Note with ID {NoteId} not found", noteId);
            return null;
        }

        // Update only the fields that are provided
        if (request.Content != null)
        {
            note.Content = request.Content;
        }

        if (request.Status != null)
        {
            note.Status = request.Status;
        }

        if (request.Tags != null)
        {
            note.Tags = request.Tags;
        }

        if (request.LaneId != null && request.LaneId != note.LaneId)
        {
            // Moving to a different lane - recalculate position
            var maxPosition = await context.Notes
                .Where(n => n.LaneId == request.LaneId && !n.IsDeleted)
                .MaxAsync(n => (int?)n.Position, cancellationToken) ?? -1;

            note.LaneId = request.LaneId;
            note.Position = maxPosition + 1;
        }

        note.UpdatedAt = DateTime.UtcNow;

        await context.SaveChangesAsync(cancellationToken);

        logger.LogInformation("Updated note with ID: {NoteId}", noteId);

        return new NoteResponse
        {
            Id = note.Id,
            Content = note.Content,
            LaneId = note.LaneId,
            Status = note.Status,
            Tags = note.Tags,
            Position = note.Position,
            IsDeleted = note.IsDeleted,
            CreatedAt = note.CreatedAt,
            UpdatedAt = note.UpdatedAt
        };
    }
}
