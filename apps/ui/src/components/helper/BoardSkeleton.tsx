import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/config/env";

export function BoardSkeleton() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {Array.from({ length: env.BOARD_SKELETON_LANES }).map((_, laneIdx) => (
        <div key={laneIdx} className="w-72 shrink-0 space-y-3">
          {/* Lane header */}
          <Skeleton className="h-4 w-32 rounded-md" />

          {/* Cards */}
          {Array.from({
            length: env.BOARD_SKELETON_CARDS_PER_LANE,
          }).map((_, cardIdx) => (
            <Skeleton
              key={cardIdx}
              className="w-full rounded-md"
              style={{
                height: env.BOARD_SKELETON_CARD_HEIGHT,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
