import { SimpleDialog } from "../SimpleDialog";
import { NumberFormatter } from "@utils/numberFormatter";

type CoursesDialogProps = {
  onAccept: () => void;
  onCancel: () => void;
  canDelete: boolean;
  learnersCount: number;
};

export const CoursesDialog = ({
  canDelete,
  learnersCount,
  onAccept,
  onCancel,
}: CoursesDialogProps) => {
  return (
    <SimpleDialog
      open={true}
      title={!canDelete ? "Course assigned" : "Are you sure"}
      text={
        !canDelete
          ? `There are ${NumberFormatter.compact(
              learnersCount
            )} learners currently taking this course.`
          : "This action can not be reversed."
      }
      onAcceptText={
        !canDelete
          ? "Yes, Please archive this course."
          : "Yes, Please delete this course."
      }
      onAccept={onAccept}
      onCancel={onCancel}
    />
  );
};

export { CoursesDialog as default };
