import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useBoardStore } from "@/state/boardStore";

type DeleteLaneDialogProps = {
  laneId: string;
  laneName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DeleteLaneDialog({
  laneId,
  laneName,
  open,
  onOpenChange,
}: DeleteLaneDialogProps) {
  const deleteLane = useBoardStore((s) => s.actions.deleteLane);

  const confirm = async () => {
    const result = await deleteLane(laneId);
    if (!result.ok) {
      alert(result.reason);
      return;
    }
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete lane</AlertDialogTitle>
          <AlertDialogDescription>
            Delete lane “{laneName}”? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={confirm}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
