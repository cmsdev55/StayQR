import { useCallback, useRef, useState } from "react";
import { PixelRatio, View } from "react-native";
import type Svg from "react-native-svg";

import { ArtworkView } from "@/components/qr-view";
import type { Rasteriser } from "@/lib/export";
import type { Artwork } from "@/lib/qr-art";

type Job = { art: Artwork; points: number; resolve: (b64: string) => void };

/**
 * Draws artwork to a PNG at a given pixel width. react-native-svg's toDataURL ignores its size option
 * on iOS (it only enlarges the canvas), so we lay out a hidden copy at that size instead: pixels ÷ the
 * screen's scale, which the native side multiplies back. Render `host` somewhere in the screen.
 */
export function useRaster() {
  const [job, setJob] = useState<Job | null>(null);
  const svgRef = useRef<Svg>(null);

  const raster: Rasteriser = useCallback(
    (art, width) =>
      new Promise<string>((resolve) => {
        const timer = setTimeout(() => resolve(""), 30_000);
        setJob({ art, points: width / PixelRatio.get(), resolve: (b64) => { clearTimeout(timer); resolve(b64); } });
      }),
    [],
  );

  const capture = () => {
    const j = job;
    if (!j) return;
    requestAnimationFrame(() => {
      const svg = svgRef.current;
      if (!svg) {
        j.resolve("");
        return setJob(null);
      }
      svg.toDataURL((b64) => {
        j.resolve(b64 ?? "");
        setJob(null);
      });
    });
  };

  const host = job ? (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ position: "absolute", left: -100_000, top: 0 }} onLayout={capture}>
      <ArtworkView art={job.art} size={job.points} svgRef={svgRef} />
    </View>
  ) : null;

  return { raster, host };
}
