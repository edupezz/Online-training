import { useDebounce } from "@hooks/useDebounced";
import { ContentSections } from "@models/Course/ContentSections";
import { Stack, Tooltip, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import { InputForm } from "@ui/atoms/InputForm";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ChangeEvent, useCallback, useEffect, useState } from "react";
import { useEditorStore } from "@stores/editor";

type VideoMenuProps = {
  id: string;
};
const ExternalPageMenu = ({ id }: VideoMenuProps) => {
  const getBlockDataById = useEditorStore((state) => state.getBlockDataByID);
  const getBlockById = useEditorStore((state) => state.getBlockByID);

  const [data, setData] = useState<Partial<
    ContentSections.ExternalPage["data"]
  > | null>(null);

  const debouncedValue = useDebounce(data, 800);

  useEffect(() => {
    if (id) {
      setData(
        getBlockDataById(id) as Partial<ContentSections.ExternalPage["data"]>
      );
    }
  }, [getBlockDataById]);

  useEffect(() => {
    if (debouncedValue) {
      const block = getBlockById(id);
      if (!block) return;
      block.call("updateData", { link: data?.link });
      block.dispatchChange();
    }
  }, [debouncedValue]);

  const handlerUpdateValue = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const link = event.currentTarget?.value;
      setData((old) => ({ ...old, link }));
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
    <Box width="400px">
      <Container>
        <Stack spacing={2}>
          <Typography color={"#fff"}>External Page</Typography>
          <Container>
            <Tooltip title="External page Link">
              <InputForm
                label="Link"
                name="url"
                value={data.link}
                onChange={handlerUpdateValue}
                placeholder={`<iframe...`}
                boxStyles={{
                  "input,label": {
                    color: "#fff",
                  },
                }}
              />
            </Tooltip>
          </Container>
        </Stack>
      </Container>
    </Box>
  );
};

export { ExternalPageMenu };
export default ExternalPageMenu;
