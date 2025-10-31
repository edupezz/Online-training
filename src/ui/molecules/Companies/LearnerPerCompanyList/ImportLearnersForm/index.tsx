import { TagModelService } from "@models/services/TagService";
import { Box, BoxProps } from "@mui/material";
import LearnersService from "@services/API/LearnersService";
import { useHandlerError } from "@utils/useHadlerError";
import { useCallback, useState } from "react";
import { ImportCSVForm } from "./ImportCSVForm";
import { Uploading } from "./Uploading";

interface ImportLearnersFormProps extends BoxProps {
  onCancel?: () => void;
  companyId: number;
  handleIsImporting: (value: boolean) => void;
  listTags: TagModelService.TagModel[]
}

const ImportLearnersForm = ({
  onCancel,
  companyId,
  handleIsImporting,
  sx,
  listTags,
  ...rest
}: ImportLearnersFormProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [progress, setProgress] = useState(0);

  const handlerFormSubmit = useCallback(async (data: any) => {
    setIsUploading(true);
    LearnersService.import({id: companyId, ...data}, (e) => 
      setProgress(Math.round((100 * e.loaded) / e.total))).then(res => {
        setUploaded(true);
        handleIsImporting(true);
      }).catch((error) => {
        useHandlerError(error);
        handleIsImporting(false);
      })
    setIsUploading(true);
  }, []);

  return (
    <Box
      bgcolor={"#fff"}
      sx={{
        width: "100%",
        py: "60px",
        px: "64px",
        borderRadius: 3,
        maxWidth: "452px",
        maxHeight: "70vh",
        overflowY: "auto",
        ...sx,
      }}
      {...rest}
    >
      {!isUploading && !uploaded && (
        <ImportCSVForm listTags={listTags} onSubmit={handlerFormSubmit} onCancel={onCancel} />
      )}
      {isUploading && (
        <Uploading progress={progress} isFinished={uploaded} onEnd={onCancel} />
      )}
    </Box>
  );
};

export { ImportLearnersForm };
