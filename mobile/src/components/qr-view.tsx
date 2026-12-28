import { useMemo, type Ref } from "react";
import { Platform, View } from "react-native";
import Svg, { Circle, Image, Path, Rect, Text } from "react-native-svg";

import { artwork, type Artwork } from "@/lib/qr-art";
import type { QrDesign } from "@/lib/qr-design";

const FONT = Platform.OS === "ios" ? "Helvetica" : "sans-serif";

/** Draws an Artwork. `svgRef` reaches the native view (components/raster uses it for export). */
export function ArtworkView({ art, size, svgRef }: { art: Artwork; size: number; svgRef?: Ref<Svg> }) {
  const h = (size * art.height) / art.width;
  return (
    <Svg ref={svgRef} width={size} height={h} viewBox={`0 0 ${art.width} ${art.height}`}>
      {art.shapes.map((s, i) => {
        switch (s.t) {
          case "path":
            return <Path key={i} d={s.d} fill={s.fill} fillRule={s.fillRule} />;
          case "rect":
            return <Rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.rx} fill={s.fill} stroke={s.stroke} strokeWidth={s.sw} />;
          case "circle":
            return <Circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill={s.fill} stroke={s.stroke} strokeWidth={s.sw} />;
          case "text":
            return (
              <Text key={i} x={s.x} y={s.y + s.size * 0.35} fontFamily={FONT} fontWeight="700" fontSize={s.size} fill={s.fill} textAnchor="middle" letterSpacing={2}>
                {s.text}
              </Text>
            );
          case "image":
            return <Image key={i} x={s.x} y={s.y} width={s.w} height={s.h} href={s.href} preserveAspectRatio="xMidYMid meet" />;
        }
      })}
    </Svg>
  );
}

/** A code on a white tile, as in the lists. */
export function QrTile({ value, design, size, faded }: { value: string; design?: QrDesign; size: number; faded?: boolean }) {
  const art = useMemo(
    () => artwork(value, { dots: "square", corners: "square", fg: "#0B0D12", bg: "#FFFFFF", ...(design ?? {}), frame: "none", logo: undefined, quietZone: 1 }),
    [value, design],
  );
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.22, backgroundColor: "#FFFFFF", padding: size * 0.06, opacity: faded ? 0.55 : 1, overflow: "hidden" }}>
      <ArtworkView art={art} size={size * 0.88} />
    </View>
  );
}
