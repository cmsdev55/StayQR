import { File, Paths } from "expo-file-system";
import { router } from "expo-router";
import * as Sharing from "expo-sharing";
import * as WebBrowser from "expo-web-browser";
import { Alert, Linking, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button, Empty, Panel, Row } from "@/components/ui";
import { api, apiText, type Plan } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { initials, longDate } from "@/lib/format";
import { CAN_BUY } from "@/lib/purchases";
import { useHistory } from "@/lib/history";
import { useConfig } from "@/lib/queries";
import { SITE_URL } from "@/lib/site";
import { C, F } from "@/theme";

const PLAN_NAME: Record<string, string> = { "pro-monthly": "Pro · monthly", "pro-yearly": "Pro · yearly", lifetime: "Lifetime" };
const STORE_NAME = { app_store: "the App Store", play_store: "Google Play", web: "endureqr.com" } as const;

function PlanCard({ plan }: { plan: Plan }) {
  const paid = plan.pro;
  const cancelled = plan.status === "cancelled";
  const title = paid ? (PLAN_NAME[plan.plan ?? ""] ?? "Pro") : "Free";
  const badge = !paid ? (plan.lapsed ? "Ended" : null) : cancelled ? "Ends soon" : plan.status === "past_due" ? "Payment due" : "Active";
  const line = paid ? "Unlimited dynamic codes, scans and stats" : `${plan.usage.codes} of ${plan.usage.freeCodes} free dynamic code used · ${plan.usage.cards} of ${plan.usage.freeCards} card`;
  const sub =
    plan.tier === "lifetime" ? "Paid once. Yours for good." :
    paid && plan.renewsAt && !cancelled ? `Renews ${longDate(plan.renewsAt)} · codes keep working if you stop` :
    paid && plan.endsAt ? `Ends ${longDate(plan.endsAt)} · codes keep working after that` :
    plan.lapsed ? "Your codes keep working. Resume Pro to edit them and see new scans." :
    "Static codes are free and unlimited, forever.";
  return (
    <Panel accent={paid} style={{ marginTop: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 18 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <Text style={{ fontFamily: F.display, fontSize: 20, color: C.text }}>{title}</Text>
        {badge ? (
          <Text style={{ paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, overflow: "hidden", backgroundColor: badge === "Active" ? C.accentSoft : "rgba(255,181,71,0.12)", color: badge === "Active" ? "#CFFF7A" : C.warning, fontFamily: F.semibold, fontSize: 12 }}>{badge}</Text>
        ) : null}
      </View>
      <Text style={{ marginTop: 6, fontFamily: F.body, fontSize: 14, color: C.soft }}>{line}</Text>
      <Text style={{ marginTop: 2, fontFamily: F.body, fontSize: 13, color: C.subtle }}>{sub}</Text>
    </Panel>
  );
}

export default function Account() {
  const { user, plan, signOut, forget } = useAuth();
  const config = useConfig();
  const history = useHistory();
  const help = config.data?.links.help ?? `${SITE_URL}/contact`;

  const manage = () => {
    if (!plan?.manageUrl) return;
    if (plan.source === "web") {
      Alert.alert("Billed on the website", "This plan was bought on endureqr.com. Manage or cancel it there, signed in with this account.");
      return;
    }
    Linking.openURL(plan.manageUrl);
  };

  const exportCsv = async () => {
    try {
      const csv = await apiText("/v1/scans.csv?days=366");
      const f = new File(Paths.cache, "endureqr-scans.csv");
      if (f.exists) f.delete();
      await f.write(csv);
      await Sharing.shareAsync(f.uri, { mimeType: "text/csv", UTI: "public.comma-separated-values-text", dialogTitle: "Your scans" });
    } catch (e) {
      Alert.alert("Couldn't export", (e as Error).message);
    }
  };

  const deleteAccount = () => {
    const store = plan?.pro && (plan.source === "app_store" || plan.source === "play_store") && plan.tier !== "lifetime" && plan.status !== "cancelled";
    Alert.alert(
      "Delete your account?",
      `Your dynamic codes stop being editable and your stats and business cards are deleted. Printed link codes keep working.${store ? `\n\nYour subscription is billed by ${STORE_NAME[plan!.source!]}: cancel it there too, or it will keep renewing.` : ""}`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete account",
          style: "destructive",
          onPress: async () => {
            try {
              const r = await api<{ storeSubscriptionStillActive: string | null }>("/v1/me", { method: "DELETE", body: { confirm: "DELETE" } });
              await forget();
              router.replace("/home");
              if (r.storeSubscriptionStillActive) {
                Alert.alert("Account deleted", "One more step: cancel your subscription in your phone's subscription settings so it stops renewing.", [
                  { text: "Later" },
                  { text: "Open settings", onPress: () => Linking.openURL(r.storeSubscriptionStillActive === "play_store" ? "https://play.google.com/store/account/subscriptions" : "https://apps.apple.com/account/subscriptions") },
                ]);
              } else Alert.alert("Account deleted", "Your account is gone. Thanks for using EndureQR.");
            } catch (e) {
              Alert.alert("Couldn't delete the account", (e as Error).message);
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 12, paddingBottom: 32 }}>
        <Text style={{ fontFamily: F.display, fontSize: 30, letterSpacing: -0.32, color: C.text }}>Account</Text>

        {user ? (
          <>
            <View style={{ marginTop: 14, flexDirection: "row", alignItems: "center", gap: 12 }}>
              <View style={{ width: 52, height: 52, borderRadius: 999, backgroundColor: C.overlay, borderWidth: 1, borderColor: "rgba(255,255,255,0.12)", alignItems: "center", justifyContent: "center" }}>
                <Text style={{ fontFamily: F.semibold, fontSize: 17, color: C.text }}>{initials(user.name, user.email)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                {user.name ? <Text style={{ fontFamily: F.semibold, fontSize: 17, color: C.text }}>{user.name}</Text> : null}
                <Text style={{ marginTop: 2, fontFamily: F.body, fontSize: 14, color: C.muted }}>{user.email}</Text>
              </View>
            </View>
            {plan ? <PlanCard plan={plan} /> : null}
            {plan && !plan.pro ? (
              CAN_BUY ? (
                <Button style={{ marginTop: 12 }} title={plan.lapsed ? "Resume Pro" : "Get Pro"} onPress={() => router.push("/pro")} />
              ) : (
                <Text style={{ marginTop: 10, fontFamily: F.body, fontSize: 13, lineHeight: 19, color: C.subtle }}>
                  Pro bought on any device works here too.
                </Text>
              )
            ) : null}
          </>
        ) : (
          <View style={{ marginTop: 14 }}>
            <Empty
              title="Sign in to sync your codes"
              body="One account works on the website and in the app. Scanning and making static codes never need one."
              action={
                <View style={{ gap: 10 }}>
                  <Button title="Sign in" onPress={() => router.push("/sign-in")} />
                  <Button kind="secondary" title="Create a free account" onPress={() => router.push("/sign-up")} />
                </View>
              }
            />
          </View>
        )}

        <Panel style={{ marginTop: 14, overflow: "hidden", borderRadius: 18 }}>
          {plan?.manageUrl ? <Row label="Manage subscription" value={plan.source ? (plan.source === "web" ? "Website" : plan.source === "app_store" ? "App Store" : "Google Play") : ""} onPress={manage} /> : null}
          <Row label="Scan history" value={history.items ? `${history.items.length} · this phone only` : "This phone only"} onPress={() => router.push("/history")} />
          {user ? <Row label="Export my scans" value="CSV" onPress={exportCsv} last /> : <Row label="Appearance" value="Dark" last />}
        </Panel>

        <Panel style={{ marginTop: 12, overflow: "hidden", borderRadius: 18 }}>
          <Row label="Help and feedback" onPress={() => WebBrowser.openBrowserAsync(help)} />
          <Row label="Privacy" onPress={() => WebBrowser.openBrowserAsync(config.data?.links.privacy ?? `${SITE_URL}/privacy`)} />
          <Row label="Terms" onPress={() => WebBrowser.openBrowserAsync(config.data?.links.terms ?? `${SITE_URL}/terms`)} last />
        </Panel>

        {user ? (
          <View style={{ marginTop: 12, flexDirection: "row", gap: 10 }}>
            <Button kind="secondary" small title="Sign out" style={{ flex: 1 }} onPress={() => Alert.alert("Sign out?", "Your codes stay in your account.", [{ text: "Cancel", style: "cancel" }, { text: "Sign out", onPress: () => signOut() }])} />
            <Button kind="danger" small title="Delete account" style={{ flex: 1 }} onPress={deleteAccount} />
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
