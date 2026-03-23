"use client";

import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";

type Slide = {
  src: string;
  title?: string;
  description?: string;
  width?: number;
  height?: number;
};

type LightboxWrapperProps = {
  slides: Slide[];
  index: number;
  onClose: () => void;
};

export default function LightboxWrapper({
  slides,
  index,
  onClose,
}: LightboxWrapperProps) {
  return (
    <Lightbox
      open={index >= 0}
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Captions]}
      captions={{ descriptionTextAlign: "center" }}
      styles={{
        container: { backgroundColor: "rgba(13, 13, 13, 0.97)" },
        slide: { padding: "16px" },
      }}
    />
  );
}
