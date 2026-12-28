import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";

/**
 * Pick a picture and return it as a small data URL, like the website does before saving
 * (card photos ≤ 120 KB, logos ≤ 300 KB). PNG keeps a logo's transparency.
 */
export async function pickImage(opts: { px: number; png?: boolean; square?: boolean }): Promise<string | null> {
  const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], allowsEditing: opts.square ?? true, aspect: [1, 1], quality: 1 });
  if (r.canceled || !r.assets?.[0]) return null;
  const img = await ImageManipulator.manipulate(r.assets[0].uri).resize({ width: opts.px }).renderAsync();
  const out = await img.saveAsync({ format: opts.png ? SaveFormat.PNG : SaveFormat.JPEG, compress: 0.82, base64: true });
  if (!out.base64) return null;
  return `data:image/${opts.png ? "png" : "jpeg"};base64,${out.base64}`;
}
