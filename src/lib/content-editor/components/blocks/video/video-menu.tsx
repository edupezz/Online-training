import { useDebounce } from "@hooks/useDebounced";
import { ContentSections } from "@models/Course/ContentSections";
import { Tooltip } from "@mui/material";
import { Box, Container } from "@mui/system";
import { InputForm } from "@ui/atoms/InputForm";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ChangeEvent, useCallback, useEffect, useState } from "react";
import { useEditorStore } from "@stores/editor";

type VideoMenuProps = {
  id: string;
};
const VideoMenu = ({ id }: VideoMenuProps) => {
  const getBlockDataById = useEditorStore((state) => state.getBlockDataByID);
  const getBlockById = useEditorStore((state) => state.getBlockByID);

  const [data, setData] = useState<Partial<
    ContentSections.ContentSectionsBase["video"]["data"]
  > | null>();

  const debouncedValue = useDebounce(data, 800);
  useEffect(() => {
    if (debouncedValue) {
      const block = getBlockById(id);
      if (!block) return;
      block.call("updateData", { iframe: data?.iframe });
      block.dispatchChange();
    }
  }, [debouncedValue]);

  useEffect(() => {
    if (id) {
      setData(getBlockDataById(id) as Partial<ContentSections.Video["data"]>);
    }
  }, [getBlockDataById]);

  const handlerUpdateValue = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const iframe = event.currentTarget?.value;
      setData((old) => ({ ...old, iframe }));
    },
    []
  );

  if (!data)
    return (
      <Box py={4}>
        <LoadingBox size={50} />
      </Box>
    );

  return (
    <Box>
      <Container>
        <Tooltip title="Vimeo Embed code">
          <InputForm
            label="iframe"
            name="url"
            value={data.iframe}
            onChange={handlerUpdateValue}
            placeholder={`paste vimeo embed code`}
            boxStyles={{
              "input,label": {
                color: "#fff",
              },
            }}
          />
        </Tooltip>
      </Container>
    </Box>
  );
};

export { VideoMenu };
export default VideoMenu;
