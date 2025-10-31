import useEventListener from "@hooks/useEventListener";
import { useToggle } from "@hooks/useToggle";
import { Media } from "@models/Media";
import { MediaService } from "@models/services/MediaService";
import { TagModelService } from "@models/services/TagService";
import { Box, Button, Modal, SelectChangeEvent, Stack, Typography } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChipForm } from "./ChipForm";

const style = {
    position: "absolute" as "absolute",
    top: "35%",
    left: "50%",
    borderRadius: "10px",
    transform: "translate(-50%, -50%)",
    width: 570,
    bgcolor: "#fff",
    border: "none",
    boxShadow: 24,
    p: 1,
    height: 424,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };

interface MediaModalProps {
    handleFile: (file: File, tags: string[]) => Promise<void>;
    handleEditMedia: (id: number, media: MediaService.updateMedia) => Promise<void>;
    listTags: TagModelService.TagModel[]
}

const MediaModal = ({handleFile, handleEditMedia, listTags}: MediaModalProps) => {
    
  const chipFormRef = useRef(null)
    const { value: open, toggle } = useToggle(false);
    const [tags, setTags] = useState<string[]>([]);
    const [file, setFile] = useState<File | null>(null);
    const [media, setMedia] = useState<Media.MediaFile | null>(null);
    const [labelButtonModal, setLabelButtonModal] = useState('Add media');

    const handleAddTags = useCallback((e: SelectChangeEvent<any>) => {
        const { target: { value }} = e;
        setTags(typeof value === 'string' ? value.split(',') : value)
      }, [])
    
      const handleRemoveTags = useCallback((value: string) => {
        const updateTags = tags.filter(tag => tag !== value)
        setTags(updateTags)
      }, [tags])

    useEffect(() => {
        useEventListener.onEvent("EditMediaButton", (data: any) => {
            setMedia(data.media);
            setTags(data?.media?.tags?.map((item: any) => item) || []);
            setLabelButtonModal("Edit tags");
            toggle(true)();
        });
    
        useEventListener.onEvent("AddMediaButton", (data: any) => {
          setFile(data.file)
          setLabelButtonModal("Add media");
          toggle(true)();
        });

        useEventListener.onEvent("CloseMediaModal", (data: any) => {
            setMedia(null);
            setTags([]);
            setFile(null);
            toggle(false)();
          });
    }, [useEventListener]);

    const handlerClose = useCallback(() => {
        setMedia(null);
        setTags([]);
        setFile(null);
        toggle(false)();
    }, []);

    const onSubmit = useCallback(async () => {
        if(!media?.id){
            if(file){
                await handleFile(file, tags)
            }
        } else {
            await handleEditMedia(media.id, {
                file_name: media.file_name,
                tags,
                attached: media.attached ? 1 : 0
            })
        }
    }, [file, media, tags])

    return (
        <Modal
            sx={{ background: "#000000c0" }}
            open={open}
            onClose={handlerClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
            >
            <Box sx={style}>
                <Typography
                    id="modal-modal-title"
                    sx={{ fontFamily: "Montserrat", width: "80%", fontSize: 26, fontWeight: 500 }}
                >
                    Tag files
                </Typography>
                <ChipForm
                    boxStyles={{
                        width: "80%",
                        marginTop: 2
                    }}
                    name="tag"
                    error={{}}
                    label="Select tag"
                    value={tags}
                    onChange={handleAddTags}
                    options={listTags}
                    labelKey="name"
                    valueKey="name"
                    ref={chipFormRef}
                    onDelete={handleRemoveTags}
                />
                <Stack spacing={2} mt={4} width="80%">
                    <Button variant="contained" onClick={onSubmit}>
                        {labelButtonModal}
                    </Button>
                    <Button
                        variant="contained"
                        color="secondary"
                        onClick={handlerClose}
                    >
                        Cancel
                    </Button>
                </Stack>
            </Box>
        </Modal>
    );
};

export { MediaModal };
