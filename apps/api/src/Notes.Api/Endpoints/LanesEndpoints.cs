using Microsoft.AspNetCore.Mvc;
using Notes.Api.Models;
using Notes.Api.Services.Interfaces;

namespace Notes.Api.Endpoints;

/// <summary>
/// Defines endpoints for lane operations.
/// </summary>
public static class LanesEndpoints
{
    /// <summary>
    /// Maps endpoints related to lanes within a web application.
    /// </summary>
    public static void MapLanesEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/lanes")
            .WithTags("Lanes");

        // GET /api/lanes
        group.MapGet("", async (
            [FromServices] ILaneService service,
            CancellationToken cancellationToken) =>
        {
            var lanes = await service.GetAllAsync(cancellationToken);
            return Results.Ok(lanes);
        })
            .WithName("GetAllLanes")
            .WithSummary("Get all lanes")
            .WithDescription("Retrieves all lanes ordered by their display order.")
            .Produces<List<LaneResponse>>(StatusCodes.Status200OK)
            .ProducesProblem(StatusCodes.Status500InternalServerError);

        // POST /api/lanes
        group.MapPost("", async (
            [FromBody] CreateLaneRequest request,
            [FromServices] ILaneService service,
            CancellationToken cancellationToken) =>
        {
            var lane = await service.CreateAsync(request, cancellationToken);
            return Results.Created($"/api/lanes/{lane.Id}", lane);
        })
            .WithName("CreateLane")
            .WithSummary("Create lane")
            .WithDescription("Creates a new lane.")
            .Produces<LaneResponse>(StatusCodes.Status201Created)
            .ProducesProblem(StatusCodes.Status400BadRequest)
            .ProducesProblem(StatusCodes.Status500InternalServerError);

        // DELETE /api/lanes/{id}
        group.MapDelete("{id}", async (
            [FromRoute] string id,
            [FromServices] ILaneService service,
            CancellationToken cancellationToken) =>
        {
            var deleted = await service.DeleteAsync(id, cancellationToken);

            if (!deleted)
            {
                return Results.Problem("Lane has active notes or does not exist", statusCode: StatusCodes.Status409Conflict);
            }

            return Results.NoContent();
        })
            .WithName("DeleteLane")
            .WithSummary("Delete lane")
            .WithDescription("Deletes a lane if it has no active notes.")
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status409Conflict)
            .ProducesProblem(StatusCodes.Status500InternalServerError);
    }
}
