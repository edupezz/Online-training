import { useCheckMatch } from "@lib/content-editor/context/blocks/check-match-contenxt";
import { Stack, Switch, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { ChangeEvent, useCallback } from "react";

const CheckMatchOptionsFrom = () => {
  const { data, updateCheckMatch } = useCheckMatch();

  const handlerChangeCanRetry = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const options = data?.options || {};
      options.retry = event.currentTarget.checked;
      updateCheckMatch({ options });
    },
    [data, updateCheckMatch]
  );
  return (
    <Stack spacing={2}>
      <Typography
        fontWeight={600}
        color={(theme) => theme.palette.editor_text.dark}
      >
        Options
      </Typography>

      <Stack spacing={1}>
        <Stack direction={"row"} spacing={1} alignItems="center">
          <Switch
            color="info"
            onChange={handlerChangeCanRetry}
            checked={data?.options?.retry}
          />
          <Typography
            fontWeight={400}
            color={(theme) => theme.palette.editor_text.light}
          >
            Can Retry
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
};

export { CheckMatchOptionsFrom };
