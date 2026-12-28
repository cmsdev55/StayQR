import * as Brightness from "expo-brightness";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Image, Pressable, ScrollView, Share, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { ArtworkView } from "@/components/qr-view";
import { Button, Empty } from "@/components/ui";
import type { DashCode } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { cardName } from "@/lib/card";
import { initials } from "@/lib/format";
import { artwork } from "@/lib/qr-art";
import { useCodes } from "@/lib/queries";
import { C, F } from "@/theme";

/** Brighten the screen while the card is showing, so the code scans easily; put it back on leaving. */
function useBright() {
  const [on, setOn] = useState(false);
  useFocusEffect(
    useCallback(() => {
      let before: number | null = null;
      let cancelled = false;
      (async () => {
        try {
          before = await Brightness.getBrightnessAsync();
          if (cancelled) return;
          await Brightness.setBrightnessAsync(1);
          setOn(true);
        } catch {
          /* simulator or no permission: carry on */
        }
      })();
      return () => {
        cancelled = true;
        setOn(false);
        if (before !== null) Brightness.setBrightnessAsync(before).catch(() => {});
      };
    }, []),
  );
  return on;
}

export default function CardTab() {
  const { user } = useAuth();
  const cards = useCodes("card");
  const [index, setIndex] = useState(0);
  const list = cards.data ?? [];
  const card = list[Math.min(index, list.length - 1)];
  const bright = useBright();

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 12, paddingBottom: 32 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Text style={{ fontFamily: F.display, fontSize: 30, letterSpacing: -0.32, color: C.text }}>My card</Text>
          {card ? (
            <Pressable onPress={() => router.push({ pathname: "/card-edit", params: { id: card.id } })} accessibilityRole="button" style={{ height: 44, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1, borderColor: C.lineStrong, backgroundColor: C.overlay, justifyContent: "center" }}>
              <Text style={{ fontFamily: F.semibold, fontSize: 14, color: C.text }}>Edit</Text>
            </Pressable>
          ) : null}
        </View>

        {!user ? (
          <View style={{ marginTop: 16 }}>
            <Empty
              title="A business card people scan"
              body="Show your QR on screen and people save your contact in one tap. Sign in to make your free card, or open the one you made on endureqr.com."
              action={<Button kind="secondary" title="Sign in" onPress={() => router.push("/sign-in")} />}
            />
          </View>
        ) : card ? (
          <>
            <BigCard card={card} />
            {bright ? (
              <View style={{ marginTop: 14, alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: C.overlay }}>
                <Icon d={I.sun} size={16} color={C.soft} />
                <Text style={{ fontFamily: F.body, fontSize: 13, color: C.soft }}>Screen brightened for easy scanning</Text>
              </View>
            ) : null}
            <View style={{ marginTop: 16, flexDirection: "row", gap: 10 }}>
              <Button kind="light" small title="Share link" icon={I.share} style={{ flex: 1 }} onPress={() => Share.share({ message: card.pageUrl ?? card.qrValue, url: card.pageUrl ?? card.qrValue })} />
              <Button kind="secondary" small title="Stats" icon={I.codes} style={{ flex: 1 }} onPress={() => router.push({ pathname: "/code/[id]", params: { id: card.id } })} />
            </View>
            {list.length > 1 ? (
              <View style={{ marginTop: 16, flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {list.map((c, i) => (
                  <Pressable key={c.id} onPress={() => setIndex(i)} style={{ height: 38, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: i === index ? C.text : "rgba(255,255,255,0.12)", backgroundColor: i === index ? C.text : C.raised, justifyContent: "center" }}>
                    <Text style={{ fontFamily: F.medium, fontSize: 14, color: i === index ? C.ink : C.soft }}>{c.card ? cardName(c.card) || c.card.company : c.name}</Text>
                  </Pressable>
                ))}
              </View>
            ) : null}
          </>
        ) : cards.isLoading ? null : (
          <View style={{ marginTop: 16 }}>
            <Empty
              title="Make your business card"
              body="Your name, number and links on one page, with a QR code people scan to save you as a contact. One card is free."
              action={<Button title="Make my card" onPress={() => router.push("/card-edit")} />}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function BigCard({ card }: { card: DashCode }) {
  const c = card.card!;
  const art = artwork(card.qrValue, { ...card.design, frame: "none", quietZone: 1, bg: "#FFFFFF" });
  const name = cardName(c) || c.company;
  const sub = [c.title, c.company && cardName(c) ? c.company : ""].filter(Boolean).join(" · ");
  return (
    <View style={{ marginTop: 16, paddingHorizontal: 22, paddingTop: 22, paddingBottom: 20, borderRadius: 28, backgroundColor: "#FFFFFF", alignItems: "center", boxShadow: "0 30px 80px rgba(182,255,59,0.10), 0 20px 50px rgba(0,0,0,0.5)" }}>
      <View style={{ alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: 12 }}>
        {c.photo ? (
          <Image source={{ uri: c.photo }} style={{ width: 48, height: 48, borderRadius: 999 }} />
        ) : (
          <View style={{ width: 48, height: 48, borderRadius: 999, backgroundColor: C.ink, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontFamily: F.display, fontSize: 18, color: c.accent || C.accent }}>{initials(name)}</Text>
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} style={{ fontFamily: F.display, fontSize: 22, letterSpacing: -0.14, color: C.ink }}>{name}</Text>
          {sub ? <Text numberOfLines={1} style={{ marginTop: 2, fontFamily: F.body, fontSize: 14, color: "#4A5263" }}>{sub}</Text> : null}
        </View>
      </View>
      <View style={{ marginTop: 14 }}>
        <ArtworkView art={art} size={236} />
      </View>
      <Text style={{ marginTop: 6, fontFamily: F.medium, fontSize: 14, color: "#4A5263" }}>Scan to save my contact</Text>
    </View>
  );
}
