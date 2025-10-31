import { Media } from "./Media";

export interface Resource {
  id: number;
  title: string;
  type: string;
  media: Media.MediaFile;
  description: string;
  created_at: string;
  updated_at: string;
}
