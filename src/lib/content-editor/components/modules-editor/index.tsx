import { Box, List, Stack } from "@mui/material";
import { ModulesItem } from "./module-item";
import { useCourseStore } from "@stores/course";
import { useId } from "react";

const ModulesEditor = () => {
  const id = useId();
  const modules = useCourseStore((state) => state?.modules);

  if (!modules) return null;
  return (
    <Box borderRadius={2}>
      <Stack spacing={4}>
        {
          <List>
            {modules.map((module, index) => (
              <ModulesItem
                key={`${id}.${module.id}`}
                module={module}
                canMoveUp={index > 0 && modules.length > 1}
                canMoveDown={index + 1 < modules.length && modules.length > 1}
              />
            ))}
          </List>
        }
      </Stack>
    </Box>
  );
};

export { ModulesEditor };
export default ModulesEditor;
