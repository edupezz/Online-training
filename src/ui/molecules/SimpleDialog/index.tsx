import { useToggle } from "@hooks/useToggle";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { Stack, SxProps } from "@mui/system";
import { useCallback, useEffect } from "react";

interface SimpleDialogProps {
  open: boolean;
  title: string;
  text: string;
  onAcceptText?: string;
  onCancelText?: string;
  onAccept?: () => void;
  onCancel?: () => void;
  hiddeCancel?: boolean;
  sx?: SxProps;
}

const SimpleDialog = ({
  open,
  title,
  text,
  onAcceptText,
  onCancelText,
  onAccept,
  onCancel,
  hiddeCancel,
  sx,
}: SimpleDialogProps) => {
  const { value, toggle } = useToggle(open);
  const handlerAccept = useCallback(() => {
    onAccept && onAccept();
    toggle(false);
  }, [onAccept]);
  const handlerCancel = useCallback(() => {
    onCancel && onCancel();
    toggle(false);
  }, [onCancel]);
  return (
    <Dialog
      open={value}
      onClose={handlerCancel}
      aria-labelledby={`${title}-dialog-title`}
      aria-describedby={`${title}-dialog-description`}
      sx={{ ".MuiPaper-root": { borderRadius: 3 }, ...sx }}
    >
      <Stack sx={{ py: 6, px: 8 }} spacing={2}>
        <DialogTitle
          id={`${title}-dialog-title`}
          sx={{ padding: 0, fontSize: "1.5rem", lineHeight: "2rem" }}
          color="primary"
        >
          {title}
        </DialogTitle>
        <DialogContent sx={{ padding: 0 }}>
          <DialogContentText
            id={`${title}-dialog-description`}
            color="#838383"
            fontSize={"1.2rem"}
          >
            {text}
          </DialogContentText>
        </DialogContent>
        <DialogActions
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            alignItems: "center",
          }}
        >
          <Button
            onClick={handlerAccept}
            variant="contained"
            color="primary"
            fullWidth
            sx={{
              py: 2,
            }}
          >
            {onAcceptText ?? "Accept"}
          </Button>
          {!hiddeCancel && (
            <Button
              onClick={handlerCancel}
              variant="contained"
              color="secondary"
              fullWidth
              sx={{
                py: 2,
              }}
            >
              {onCancelText ?? "Cancel"}
            </Button>
          )}
        </DialogActions>
      </Stack>
    </Dialog>
  );
};

export { SimpleDialog };
