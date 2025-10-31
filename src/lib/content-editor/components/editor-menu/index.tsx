import useEventListener from "@hooks/useEventListener";
import { ContentSections } from "@models/Course/ContentSections";
import { Close } from "@mui/icons-material";
import { Drawer, DrawerProps, IconButton } from "@mui/material";
import { Box } from "@mui/system";
import { ComponentLazyLoader } from "@utils/components/ComponentLazyLoader";
import { useCallback } from "react";
import { useState, useEffect } from "react";
import { useToggle } from "@hooks/useToggle";
import { useEditorStore } from "@stores/editor";

interface EditorMenuProps extends DrawerProps {
  onOpen?: () => void;
  onCloseButton?: () => void;
}
type ComponentsMenuType = Partial<{
  [Key in keyof ContentSections.ContentSectionsBase]: string;
}>;

const ComponentsMenu: ComponentsMenuType = {
  video: "video/video-menu",
  accordion: "accordion-block/accordion-menu",
  "image-full-width": "image-full/image-full-menu",
  "image-centered": "image-centered/image-centered-menu",
  "check-match": "check-match-block/check-match-menu",
  "external-page": "external-page-block/external-page-menu",
  quote: "quote-tools/quote-menu",
  "image-and-text": "image-and-text/image-and-text-menu",
  "text-on-image": "text-on-image-block/text-on-image-menu",
  "quote-background-image":
    "quote-background-image-block/quote-background-image-menu",
  "text-and-link": "text-and-link-block/text-and-link-menu",
  "flash-cards-grid": "flash-cards-grid-block/flash-cards-grid-menu",
  "flash-cards-stack": "flash-cards-stack/flash-cards-stack-menu",
  sorting: "sorteable-block/menu/sorteable-block.menu",
  file: "attachment-block/attachment-block.menu",
  "text-box": "text-box-block/text-box.menu",
  "divider-continue": "button-continue-block/divider-continue-menu",
  "divider-block": "divider-tools/divider-block.menu",
};

const EditorMenu = ({ ...rest }: EditorMenuProps) => {
  const { toggle, value: open } = useToggle(false);

  const getBlockById = useEditorStore((state) => state.getBlockByID);
  const [block, setBlock] = useState<{
    id: string;
    type: keyof ComponentsMenuType;
  } | null>(null);
  const handlerClose = useCallback(() => {
    setBlock(null);
    toggle(false)();
  }, []);

  const handlerOnOpenBlockMenu = useCallback(
    ({ block }: { block: { id: string; type: keyof ComponentsMenuType } }) => {
      const blockAPI = getBlockById(block.id);
      if (!blockAPI) return;
      setBlock(block);
      toggle(true)();
    },
    []
  );

  useEffect(() => {
    useEventListener.onEvent("open-block-menu", handlerOnOpenBlockMenu);

    return () => {
      useEventListener.removeEvent("open-block-menu", handlerOnOpenBlockMenu);
    };
  }, []);

  return (
    <Drawer
      open={open}
      ModalProps={{
        keepMounted: true,
      }}
      sx={{
        ".MuiPaper-root": {
          bgcolor: "#061235",
        },
      }}
      {...rest}
    >
      <Box
        bgcolor={"#061235"}
        minWidth={"200px"}
        height={"auto"}
        position="relative"
        pt={4}
      >
        <Box
          display={"flex"}
          justifyContent="end"
          position={"absolute"}
          width="100%"
          zIndex={50}
          top={2}
        >
          <IconButton sx={{ color: "#fff" }} onClick={handlerClose}>
            <Close />
          </IconButton>
        </Box>
        {block && (
          <ComponentLazyLoader
            path={
              ComponentsMenu[block.type]
                ? `lib/content-editor/components/blocks/${
                    ComponentsMenu[block.type]
                  }`
                : ""
            }
            props={block}
          />
        )}
      </Box>
    </Drawer>
  );
};

export { EditorMenu };
