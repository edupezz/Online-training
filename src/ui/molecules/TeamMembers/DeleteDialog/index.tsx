import { SimpleDialog } from "@ui/molecules/SimpleDialog";
interface DeleteDialogProps  {
  open: boolean;
  onAccept: () => void;
  onCancel: () => void;
}

const DeleteDialog = ({open, onAccept, onCancel}: DeleteDialogProps) => {
  
  return (
    <SimpleDialog
      open={open}
      title="Are you sure?"
      text="This action cannot be reversed."
      onAcceptText="Yes, Please delete member"
      onAccept={onAccept}
      onCancel={onCancel}
    />
  );
};

export { DeleteDialog };