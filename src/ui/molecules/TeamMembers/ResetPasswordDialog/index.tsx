import React, { useCallback, useEffect, useState } from "react";
import useEventListener from "../../../../hooks/useEventListener";
import { SimpleDialog } from "../../SimpleDialog";

const ResetPasswordDialog = () => {
  const [open, setOpen] = useState(false);
  const handlerClose = useCallback(() => {
    setOpen(false);
  }, []);
  useEffect(() => {
    useEventListener.onEvent("password-reset-submit", () => {
      setOpen(true);
    })
  }, [useEventListener]);
  
  return (
    <SimpleDialog
      open={open}
      title="All done"
      text="We have sent a reset password link"
      onAcceptText="OK, thanks!"
      onAccept={handlerClose}
      hiddeCancel
    ></SimpleDialog>
  );
};

export { ResetPasswordDialog };
