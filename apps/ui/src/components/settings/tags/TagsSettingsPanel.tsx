import { useBoardStore } from "@/state/boardStore";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function TagsSettingsPanel() {
  const notes = useBoardStore((s) => s.notes);

  const tagStats = (() => {
    const map = new Map<string, number>();

    for (const note of notes) {
      if (note.isDeleted) continue;

      for (const tag of note.tags) {
        const key = tag.trim().toLowerCase();
        if (!key) continue;

        map.set(key, (map.get(key) ?? 0) + 1);
      }
    }

    return [...map.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  })();

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tag</TableHead>
            <TableHead className="w-24 text-right">Usage</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {tagStats.map((tag) => (
            <TableRow key={tag.name}>
              <TableCell>{tag.name}</TableCell>
              <TableCell className="text-right">{tag.count}</TableCell>
            </TableRow>
          ))}

          {tagStats.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={2}
                className="text-center text-muted-foreground"
              >
                No tags found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
