import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import ReactCrop, { Crop, PixelCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

import { dataURLtoFile } from "@utils/dataURLtoFile";
import { gerateUniqueId } from "@utils/gerateUniquiId";

export type ImageCropRef = {
  image: File | null;
  imageBASE64String: string | null;
};

type ImageCropPros = {
  src?: string;
  filename?: string;
};
const ImageCrop = forwardRef<ImageCropRef, ImageCropPros>(
  ({ src, filename }: ImageCropPros, ref) => {
    const imageRef = useRef<HTMLImageElement>(null);
    const [cropImageFile, setCropImageFile] = useState<File | null>(null);
    const [imageBASE64String, setImageBASE64String] = useState<string | null>(
      null
    );
    const [completedCrop, setCompletedCrop] = useState<PixelCrop>({
      x: 50,
      y: 50,
      width: 250,
      height: 250,
      unit: "px",
    });
    const [crop, setCrop] = useState<Crop>({
      x: 50,
      y: 50,
      width: 250,
      height: 250,
      unit: "px",
    });
    useImperativeHandle(
      ref,
      () => ({
        image: cropImageFile,
        imageBASE64String: imageBASE64String,
      }),
      [cropImageFile, imageBASE64String]
    );

    useEffect(() => {
      updateFile();
    }, [completedCrop]);

    const updateFile = useCallback(async () => {
      if (imageRef.current) {
        let image = imageRef.current;
        const canvas = document.createElement("canvas");
        const scaleX = image.naturalWidth / image.width;
        const scaleY = image.naturalHeight / image.height;
        canvas.width = completedCrop.width;
        canvas.height = completedCrop.height;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          throw new Error("No 2d context");
        }

        ctx.drawImage(
          image,
          completedCrop.x * scaleX,
          completedCrop.y * scaleY,
          completedCrop.width * scaleX,
          completedCrop.height * scaleY,
          0,
          0,
          completedCrop.width,
          completedCrop.height
        );

        const reader = new FileReader();

        canvas.toBlob((blob) => {
          if (blob) reader.readAsDataURL(blob);
          reader.onloadend = async () => {
            const avatar = dataURLtoFile(
              reader?.result,
              filename ?? gerateUniqueId()
            );
            setCropImageFile(avatar);
            setImageBASE64String(reader.result?.toString() || "");
          };
        });
      }
    }, [completedCrop]);

    return (
      <ReactCrop
        crop={crop}
        onChange={(c) => setCrop(c)}
        aspect={1}
        maxWidth={500}
        maxHeight={500}
        onComplete={(c) => setCompletedCrop(c)}
      >
        {src && <img src={src} ref={imageRef} />}
      </ReactCrop>
    );
  }
);

export { ImageCrop };
