import { SimpleDialog } from "@ui/molecules/SimpleDialog";

type MediaGalleryModalProps = {
  open: boolean;
  onClose: () => void;
  deletedFile: boolean;
};

const MediaGalleryModal = ({
  open,
  onClose,
  deletedFile,
}: MediaGalleryModalProps) => {
  return (
    <SimpleDialog
      open={open}
      onCancel={onClose}
      onAccept={onClose}
      title={deletedFile ? "Done" : "Can't delete this file"}
      hiddeCancel
      onAcceptText="Ok"
      text={
        deletedFile
          ? "The file was deleted successfully"
          : "This file is currently attached"
      }
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    />
  );
};

export { MediaGalleryModal };
