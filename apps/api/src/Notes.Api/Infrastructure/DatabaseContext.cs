using Microsoft.EntityFrameworkCore;
using Notes.Api.Infrastructure.Domain;

namespace Notes.Api.Infrastructure;

/// <summary>
/// Represents the database context for the notes application.
/// </summary>
public class DatabaseContext : DbContext
{
    public DatabaseContext()
    {
    }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        base.OnConfiguring(optionsBuilder);
    }

    public DatabaseContext(DbContextOptions<DatabaseContext> options)
        : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Lane>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.HasMany(e => e.Notes)
                .WithOne(e => e.Lane)
                .HasForeignKey(e => e.LaneId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Note>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Tags)
                .HasColumnType("jsonb");
        });
    }

    public DbSet<Lane> Lanes { get; set; } = null!;
    public DbSet<Note> Notes { get; set; } = null!;
}
