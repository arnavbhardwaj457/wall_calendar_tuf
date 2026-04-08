import type { StaticImageData } from "next/image";

import aprilImage from "@/images/april.jpg";
import augustImage from "@/images/august.jpg";
import decemberImage from "@/images/december.jpg";
import februaryImage from "@/images/february.jpg";
import januaryImage from "@/images/january.jpg";
import julyImage from "@/images/july.jpg";
import juneImage from "@/images/june.jpg";
import marchImage from "@/images/march.jpg";
import mayImage from "@/images/may.jpg";
import novemberImage from "@/images/november.jpg";
import octoberImage from "@/images/october.jpg";
import septemberImage from "@/images/september.jpg";

export type MonthImageFrame = {
  objectPosition: string;
};

export const MONTH_IMAGES: Record<number, StaticImageData> = {
  0: januaryImage,
  1: februaryImage,
  2: marchImage,
  3: aprilImage,
  4: mayImage,
  5: juneImage,
  6: julyImage,
  7: augustImage,
  8: septemberImage,
  9: octoberImage,
  10: novemberImage,
  11: decemberImage,
};

export const MONTH_IMAGE_FRAMES: Record<number, MonthImageFrame> = {
  0: { objectPosition: "center 30%" },
  1: { objectPosition: "center 50%" },
  2: { objectPosition: "center 34%" },
  3: { objectPosition: "center 45%" },
  4: { objectPosition: "center 42%" },
  5: { objectPosition: "center 20%" },
  6: { objectPosition: "center 50%" },
  7: { objectPosition: "center 40%" },
  8: { objectPosition: "center 44%" },
  9: { objectPosition: "center 48%" },
  10: { objectPosition: "center 29%" },
  11: { objectPosition: "center 27%" },
};