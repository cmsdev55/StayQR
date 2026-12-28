import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppState, KeyboardAvoidingView, Platform, Text, View } from "react-native";

import { I } from "@/components/icon";
import { Button, Field, Header, Muted, Notice, Screen } from "@/components/ui";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { SITE_URL } from "@/lib/site";
import { C, F } from "@/theme";

/**
 * Same rules as the website: the account opens once the emailed link is clicked. While "Check your email" is
 * showing, the app tries to sign in each time it comes back to the front (people leave to open their mail), so
 * clicking the link and returning is enough. The password only lives in this screen's memory for that.
 */
export default function SignUp() {
  const { signIn } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    setBusy(true);
    try {
      const r = await api<{ email: string }>("/v1/auth/signup", { body: { email: email.trim(), password, name: name.trim() || undefined }, auth: false });
      setSent(r.email);
    } catch (e) {
      setError((e as ApiError).message);
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    if (!sent) return;
    try {
      const r = await api<{ message: string }>("/v1/auth/resend-verification", { body: { email: sent }, auth: false });
      setError(null);
      setSent(sent);
      setInfo(r.message);
    } catch (e) {
      setError((e as Error).message);
    }
  };
  const [info, setInfo] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const trying = useRef(false);

  /** true once signed in; `quiet` checks never email another link. */
  const trySignIn = useCallback(
    async (shown: boolean) => {
      if (!sent || trying.current) return false;
      trying.current = true;
      if (shown) setChecking(true);
      try {
        await signIn(sent, password, { quiet: true });
        router.dismissTo("/home");
        return true;
      } catch (e) {
        if (!shown) return false;
        const err = e as ApiError;
        if (err.code === "email_unverified") {
          setInfo(null);
          setError("We can't see the confirmation yet. Open the link in the email, then come back here.");
        } else router.replace({ pathname: "/sign-in", params: { email: sent } });
        return false;
      } finally {
        trying.current = false;
        if (shown) setChecking(false);
      }
    },
    [sent, password, signIn],
  );

  useEffect(() => {
    if (!sent) return;
    const sub = AppState.addEventListener("change", (s) => {
      if (s === "active") trySignIn(false);
    });
    return () => sub.remove();
  }, [sent, trySignIn]);

  if (sent) {
    return (
      <Screen edges={["top", "bottom"]}>
        <Header close />
        <Text style={{ marginTop: 20, fontFamily: F.display, fontSize: 34, letterSpacing: -0.35, color: C.text }}>Check your email</Text>
        <Muted style={{ marginTop: 8, fontSize: 15 }}>We sent a link to {sent}. Open it to confirm your account, then come back here: you&apos;ll be signed in.</Muted>
        <View style={{ marginTop: 20 }}>
          <Notice icon={I.shieldOk}>The link works for 24 hours. Check your spam folder if it isn&apos;t there in a minute.</Notice>
        </View>
        {info ? <Muted style={{ marginTop: 12 }}>{info}</Muted> : null}
        {error ? <Text style={{ marginTop: 12, color: C.dangerText, fontFamily: F.body }}>{error}</Text> : null}
        <View style={{ marginTop: "auto", gap: 10, paddingBottom: 12 }}>
          <Button title="I've confirmed it: sign in" loading={checking} onPress={() => trySignIn(true)} />
          <Button kind="ghost" title="Send the link again" onPress={resend} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={["top", "bottom"]} scroll>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <Header close />
        <Text style={{ marginTop: 20, fontFamily: F.display, fontSize: 34, letterSpacing: -0.35, color: C.text }}>Create your account</Text>
        <Muted style={{ marginTop: 8, fontSize: 15 }}>Free. Keep your codes on every device, and make one dynamic code you can change any time.</Muted>
        <View style={{ marginTop: 26, gap: 12 }}>
          <Field label="Name (optional)" value={name} onChangeText={setName} placeholder="Your name" autoComplete="name" textContentType="name" />
          <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" autoCapitalize="none" autoComplete="email" keyboardType="email-address" textContentType="emailAddress" />
          <Field label="Password" value={password} onChangeText={setPassword} placeholder="At least 8 characters" secureTextEntry autoComplete="new-password" textContentType="newPassword" hint="8 or more characters." />
        </View>
        {error ? <Text style={{ marginTop: 12, fontFamily: F.body, fontSize: 14, color: C.dangerText }}>{error}</Text> : null}
        <View style={{ marginTop: 28, gap: 14 }}>
          <Button title="Create account" onPress={submit} loading={busy} disabled={!email || !password} />
          <Text style={{ textAlign: "center", fontFamily: F.body, fontSize: 12, lineHeight: 18, color: C.subtle }}>
            By creating an account you agree to the{" "}
            <Text onPress={() => WebBrowser.openBrowserAsync(`${SITE_URL}/terms`)} style={{ color: C.soft, textDecorationLine: "underline" }}>Terms</Text> and{" "}
            <Text onPress={() => WebBrowser.openBrowserAsync(`${SITE_URL}/privacy`)} style={{ color: C.soft, textDecorationLine: "underline" }}>Privacy Policy</Text>.
          </Text>
          <Text style={{ textAlign: "center", fontFamily: F.body, fontSize: 14, color: C.muted }}>
            Have an account? <Text onPress={() => router.replace("/sign-in")} style={{ color: C.accent, fontFamily: F.semibold }}>Sign in</Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
