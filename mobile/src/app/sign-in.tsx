import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Text, View } from "react-native";

import { Button, Field, Header, Muted, Screen, TextLink } from "@/components/ui";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useConfig } from "@/lib/queries";
import { C, F } from "@/theme";

export default function SignIn() {
  const { signIn, user } = useAuth();
  const config = useConfig();
  // coming from sign-up, or from the website's "Open the EndureQR app" after confirming (verified=1), the email is filled in
  const params = useLocalSearchParams<{ email?: string; verified?: string }>();
  const verified = params.verified === "1";
  // the sign-up screen underneath may already have signed in when the app came back to the front
  useEffect(() => {
    if (verified && user) router.dismissTo("/home");
  }, [verified, user]);
  const [email, setEmail] = useState(params.email ?? "");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unverified, setUnverified] = useState(false);

  const submit = async () => {
    setError(null);
    setUnverified(false);
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      router.dismissTo("/home");
    } catch (e) {
      const err = e as ApiError;
      setError(err.message);
      setUnverified(err.code === "email_unverified");
    } finally {
      setBusy(false);
    }
  };

  const forgot = async () => {
    if (!email.trim()) return setError("Type your email above first, then tap “Forgot password?”.");
    try {
      const r = await api<{ message: string }>("/v1/auth/forgot", { body: { email: email.trim() }, auth: false });
      Alert.alert("Check your email", r.message);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const social = config.data?.signIn;
  return (
    <Screen edges={["top", "bottom"]} scroll>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <Header close />
        <Text style={{ marginTop: 20, fontFamily: F.display, fontSize: 34, letterSpacing: -0.35, color: C.text }}>{verified ? "Email confirmed" : "Welcome back"}</Text>
        <Muted style={{ marginTop: 8, fontSize: 15 }}>{verified ? "Your account is ready. Sign in to start." : "Your codes from endureqr.com are here too."}</Muted>

        {social?.apple || social?.google ? (
          <View style={{ marginTop: 26, gap: 10 }}>
            {social.apple ? <Button kind="light" title="Continue with Apple" onPress={() => Alert.alert("Coming soon", "Sign in with Apple arrives in the next build.")} /> : null}
            {social.google ? <Button kind="secondary" title="Continue with Google" onPress={() => Alert.alert("Coming soon", "Google sign-in arrives in the next build.")} /> : null}
            <View style={{ marginVertical: 12, flexDirection: "row", alignItems: "center", gap: 12 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.1)" }} />
              <Muted>or use email</Muted>
              <View style={{ flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.1)" }} />
            </View>
          </View>
        ) : (
          <View style={{ height: 26 }} />
        )}

        <View style={{ gap: 12 }}>
          <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" autoCapitalize="none" autoComplete="email" keyboardType="email-address" textContentType="username" returnKeyType="next" />
          <Field label="Password" value={password} onChangeText={setPassword} placeholder="Your password" secureTextEntry autoComplete="current-password" textContentType="password" returnKeyType="go" onSubmitEditing={submit} />
          <TextLink title="Forgot password?" onPress={forgot} style={{ alignSelf: "flex-end" }} />
        </View>

        {error ? (
          <View style={{ marginTop: 8, gap: 6 }} accessibilityLiveRegion="polite">
            <Text style={{ fontFamily: F.body, fontSize: 14, lineHeight: 20, color: C.dangerText }}>{error}</Text>
            {unverified ? <Muted>Open the link in that email, then come back and sign in.</Muted> : null}
          </View>
        ) : null}

        <View style={{ marginTop: 28, gap: 14 }}>
          <Button title="Sign in" onPress={submit} loading={busy} disabled={!email || !password} />
          <Text style={{ textAlign: "center", fontFamily: F.body, fontSize: 14, color: C.muted }}>
            New here? <Text onPress={() => router.replace("/sign-up")} style={{ color: C.accent, fontFamily: F.semibold }}>Create a free account</Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
