import Image from "next/image";
import type { Project } from "@/content/projects";

/**
 * Width divided by height of each raster mark. The marks are drawn at a fixed
 * height, so this gives the width they really take; without it next/image
 * fetched a 640 px file for a mark shown 56 px wide. Never more than the
 * `width` given, which is also what a mark that is not listed uses.
 */
const ASPECT: Record<string, number> = {
  "/images/rpoms-mark.png": 1254 / 1254,
  "/images/rpoms-mark-dark.png": 1536 / 1024,
  "/images/itms-mark.png": 900 / 495,
  "/images/itms-mark-dark.png": 900 / 495,
  "/images/rpoms-print-engine-mark.png": 800 / 210,
  "/images/rpoms-print-engine-mark-dark.png": 800 / 210,
  "/images/e-waste-platform-mark.png": 601 / 351,
  "/images/researchforge-mark.png": 320 / 250,
  "/images/drivekeep-mark.png": 611 / 640,
  "/images/laptop-qc-tool-mark.png": 640 / 640,
  "/images/driver-inspection-tool-mark.png": 759 / 240,
  "/images/driver-inspection-tool-mark-dark.png": 759 / 240,
};

type Props = {
  project: Project;
  width: number;
  height: number;
  /** Applied to every rendered <Image>, so all variants stay the same size. */
  className: string;
  /** Fallback wordmark styling when a project has no image. */
  fallbackClassName: string;
};

/**
 * A project's wordmark, swapped per theme where a second file exists.
 *
 * Some marks are supplied with an opaque background rather than a transparent
 * one, which makes a single file wrong in one of the two themes: the RPOMS
 * mark is dark-on-white, so on the dark theme it rendered as a white block.
 *
 * The swap is plain CSS driven by the `data-theme` attribute rather than a
 * `useTheme()` read, for two reasons: this keeps the card a server component,
 * and the correct mark is painted on the first frame instead of after the
 * theme provider mounts. Both files sit in the markup with the same alt text;
 * `display: none` takes the inactive one out of the accessibility tree, so
 * exactly one wordmark is announced in either theme.
 */
export function ProjectMark({
  project,
  width,
  height,
  className,
  fallbackClassName,
}: Props) {
  if (!project.image) {
    return <span className={fallbackClassName}>{project.name}</span>;
  }

  const { src, srcDark, alt } = project.image;
  const widthOf = (file: string) => (ASPECT[file] ? Math.min(width, Math.round(height * ASPECT[file])) : width);

  if (!srcDark) {
    return (
      <Image src={src} alt={alt} width={widthOf(src)} height={height} className={className} />
    );
  }

  return (
    <>
      <Image
        src={src}
        alt={alt}
        width={widthOf(src)}
        height={height}
        className={`theme-light-only ${className}`}
      />
      <Image
        src={srcDark}
        alt={alt}
        width={widthOf(srcDark)}
        height={height}
        className={`theme-dark-only ${className}`}
      />
    </>
  );
}
