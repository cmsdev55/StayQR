/**
 * Get Pro in the app (Google Play). Prices come from the store, in the buyer's currency. Pro turns on when the
 * server has the purchase (RevenueCat webhook), so after paying this screen asks /v1/me until it says Pro.
 */
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";

import { I, Icon } from "@/components/icon";
import { Button, Header, Muted, Panel, Screen, TextLink } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { buy, CAN_BUY, loadChoices, restore, type Choice } from "@/lib/purchases";
import { useConfig } from "@/lib/queries";
import { SITE_URL } from "@/lib/site";
import { C, F } from "@/theme";

const FEATURES = [
  "Unlimited dynamic QR codes",
  "Unlimited digital business cards",
  "Edit where a code goes after printing",
  "Scan stats: devices, cities, time of day",
  "Codes keep working if you cancel",
];

const NAME = { yearly: "Yearly", monthly: "Monthly", lifetime: "Lifetime" } as const;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Pro() {
  const { user, plan, refresh } = useAuth();
  const config = useConfig();
  const [choices, setChoices] = useState<Choice[] | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const [picked, setPicked] = useState<Choice["kind"]>("yearly");
  const [busy, setBusy] = useState<"buy" | "restore" | null>(null);

  useEffect(() => {
    if (!user || !CAN_BUY) return;
    loadChoices()
      .then((c) => {
        setChoices(c);
        if (c.length && !c.some((x) => x.kind === "yearly")) setPicked(c[0].kind);
      })
      .catch((e) => setFailed((e as Error).message));
  }, [user]);

  /** The webhook usually lands within seconds; give it up to ~30 s before saying it's on its way. */
  const waitForPro = useCallback(async () => {
    for (let i = 0; i < 15; i++) {
      try {
        const me = await refresh();
        if (me?.plan.pro) return true;
      } catch {}
      await wait(2000);
    }
    return false;
  }, [refresh]);

  const purchase = async () => {
    const choice = choices?.find((c) => c.kind === picked);
    if (!choice) return;
    setBusy("buy");
    try {
      if (!(await buy(choice.pkg))) return;
      const on = await waitForPro();
      Alert.alert(on ? "You're on Pro" : "Payment received", on ? "Thanks! Every Pro feature is on, here and on endureqr.com." : "Pro turns on in a minute or two. Pull down on Codes to refresh.");
      router.back();
    } catch (e) {
      Alert.alert("The purchase didn't go through", (e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const restoreNow = async () => {
    setBusy("restore");
    try {
      await restore();
      const on = await waitForPro();
      if (on) {
        Alert.alert("Pro restored", "Your purchase is on this account again.");
        router.back();
      } else Alert.alert("Nothing to restore", "We couldn't find a Pro purchase for the Google account on this phone.");
    } catch (e) {
      Alert.alert("Couldn't restore", (e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const open = (path: "terms" | "privacy") => WebBrowser.openBrowserAsync(config.data?.links[path] ?? `${SITE_URL}/${path}`);
  const current = choices?.find((c) => c.kind === picked);

  return (
    <Screen edges={["top", "bottom"]} scroll>
      <Header close />
      <Text style={{ marginTop: 16, fontFamily: F.display, fontSize: 34, letterSpacing: -0.35, color: C.text }}>EndureQR Pro</Text>
      <Muted style={{ marginTop: 8, fontSize: 15 }}>For codes you print and need to change later.</Muted>

      <View style={{ marginTop: 20, gap: 10 }}>
        {FEATURES.map((f) => (
          <View key={f} style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Icon d={I.check} size={18} color={C.accent} width={2.4} />
            <Text style={{ fontFamily: F.body, fontSize: 15, color: C.soft }}>{f}</Text>
          </View>
        ))}
      </View>

      {!CAN_BUY ? (
        <Muted style={{ marginTop: 24 }}>Buying Pro in the app is coming to this phone soon. Pro bought on any device works here too.</Muted>
      ) : !user ? (
        <View style={{ marginTop: 24, gap: 10 }}>
          <Muted>Sign in first: Pro goes on your EndureQR account, so it works in the app and on endureqr.com.</Muted>
          <Button title="Sign in" onPress={() => router.push("/sign-in")} />
          <Button kind="secondary" title="Create a free account" onPress={() => router.push("/sign-up")} />
        </View>
      ) : plan?.pro ? (
        <Panel accent style={{ marginTop: 24, padding: 16, borderRadius: 18 }}>
          <Text style={{ fontFamily: F.semibold, fontSize: 16, color: C.text }}>You already have Pro</Text>
          <Muted style={{ marginTop: 4 }}>Every Pro feature is on for {user.email}.</Muted>
        </Panel>
      ) : failed ? (
        <Muted style={{ marginTop: 24 }}>{`Couldn't reach Google Play: ${failed}`}</Muted>
      ) : !choices ? (
        <ActivityIndicator color={C.muted} style={{ marginTop: 32 }} />
      ) : !choices.length ? (
        <Muted style={{ marginTop: 24 }}>{"Pro isn't available to buy here right now. Please try again later."}</Muted>
      ) : (
        <>
          <View style={{ marginTop: 24, gap: 10 }}>
            {choices.map((c) => {
              const on = c.kind === picked;
              const p = c.pkg.product;
              const note = c.kind === "yearly" ? (p.pricePerMonthString ? `${p.pricePerMonthString} a month, billed yearly` : "Billed yearly") : c.kind === "monthly" ? "Billed monthly" : "Pay once, keep Pro for good";
              return (
                <Pressable
                  key={c.kind}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  onPress={() => setPicked(c.kind)}
                  style={{ flexDirection: "row", alignItems: "center", padding: 16, borderRadius: 18, borderWidth: 1.5, borderColor: on ? C.accent : C.lineStrong, backgroundColor: on ? C.accentSoft : C.raised }}>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                      <Text style={{ fontFamily: F.semibold, fontSize: 16, color: C.text }}>{NAME[c.kind]}</Text>
                      {c.kind === "yearly" ? <Text style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, overflow: "hidden", backgroundColor: C.accent, color: C.accentInk, fontFamily: F.semibold, fontSize: 11 }}>Best value</Text> : null}
                    </View>
                    <Text style={{ marginTop: 3, fontFamily: F.body, fontSize: 13, color: C.muted }}>{note}</Text>
                  </View>
                  <Text style={{ fontFamily: F.semibold, fontSize: 17, color: C.text }}>{p.priceString}</Text>
                </Pressable>
              );
            })}
          </View>

          <Button style={{ marginTop: 18 }} title={picked === "lifetime" ? "Buy Lifetime" : `Get Pro ${NAME[picked].toLowerCase()}`} loading={busy === "buy"} disabled={!!busy} onPress={purchase} />

          <Text style={{ marginTop: 12, fontFamily: F.body, fontSize: 12, lineHeight: 18, color: C.subtle }}>
            {picked === "lifetime"
              ? `One payment of ${current?.pkg.product.priceString ?? ""} through Google Play. No renewals.`
              : `${current?.pkg.product.priceString ?? ""} a ${picked === "yearly" ? "year" : "month"}, charged to your Google Play account. It renews automatically until you cancel, which you can do any time in Google Play > Payments & subscriptions, at least a day before it renews. Your codes keep working if you cancel.`}
          </Text>
        </>
      )}

      {CAN_BUY && user && !plan?.pro ? <TextLink title={busy === "restore" ? "Restoring…" : "Restore a purchase"} onPress={() => !busy && restoreNow()} style={{ marginTop: 16, alignSelf: "center" }} /> : null}
      <View style={{ marginTop: 18, flexDirection: "row", justifyContent: "center", gap: 18 }}>
        <TextLink title="Terms" onPress={() => open("terms")} />
        <TextLink title="Privacy" onPress={() => open("privacy")} />
      </View>
    </Screen>
  );
}
