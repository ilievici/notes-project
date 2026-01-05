using Microsoft.AspNetCore.Mvc;
using Notes.Api.Models;
using Notes.Api.Services.Interfaces;

namespace Notes.Api.Endpoints;

/// <summary>
/// Defines endpoints for note operations.
/// </summary>
public static class NotesEndpoints
{
    /// <summary>
    /// Maps endpoints related to notes within a web application.
    /// </summary>
    public static void MapNotesEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/notes")
            .WithTags("Notes");

        // GET /api/notes
        group.MapGet("", async (
            [FromServices] INoteService service,
            CancellationToken cancellationToken) =>
        {
            var notes = await service.GetAllAsync(cancellationToken);
            return Results.Ok(notes);
        })
            .WithName("GetAllNotes")
            .WithSummary("Get all notes")
            .WithDescription("Retrieves all notes that are not deleted.")
            .Produces<List<NoteResponse>>(StatusCodes.Status200OK)
            .ProducesProblem(StatusCodes.Status500InternalServerError);

        // POST /api/notes
        group.MapPost("", async (
            [FromBody] CreateNoteRequest request,
            [FromServices] INoteService service,
            CancellationToken cancellationToken) =>
        {
            var note = await service.CreateAsync(request, cancellationToken);
            return Results.Created($"/api/notes/{note.Id}", note);
        })
            .WithName("CreateNote")
            .WithSummary("Create note")
            .WithDescription("Creates a new note.")
            .Produces<NoteResponse>(StatusCodes.Status201Created)
            .ProducesProblem(StatusCodes.Status400BadRequest)
            .ProducesProblem(StatusCodes.Status500InternalServerError);

        // PATCH /api/notes/{id}
        group.MapPatch("{id}", async (
            [FromRoute] string id,
            [FromBody] UpdateNoteRequest request,
            [FromServices] INoteService service,
            CancellationToken cancellationToken) =>
        {
            var note = await service.UpdateAsync(id, request, cancellationToken);

            if (note == null)
            {
                return Results.NotFound();
            }

            return Results.Ok(note);
        })
            .WithName("UpdateNote")
            .WithSummary("Update note")
            .WithDescription("Updates an existing note.")
            .Produces<NoteResponse>(StatusCodes.Status200OK)
            .ProducesProblem(StatusCodes.Status400BadRequest)
            .ProducesProblem(StatusCodes.Status404NotFound)
            .ProducesProblem(StatusCodes.Status500InternalServerError);
    }
}
