import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { JetBrainsMono_400Regular, JetBrainsMono_500Medium } from "@expo-google-fonts/jetbrains-mono";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { DarkTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { Intro } from "@/components/intro";
import { AuthProvider, useAuth } from "@/lib/auth";
import { usePurchasesUser } from "@/lib/purchases";
import { C } from "@/theme";

SplashScreen.preventAutoHideAsync().catch(() => {});

const theme = { ...DarkTheme, colors: { ...DarkTheme.colors, background: C.bg, card: C.raised, text: C.text, border: C.line, primary: C.accent } };

function Root() {
  const { ready, user } = useAuth();
  usePurchasesUser(ready ? (user?.id ?? null) : undefined);
  const [loaded, fontError] = useFonts({
    ClashDisplay: require("../../assets/fonts/ClashDisplay-600.ttf"),
    Inter_400Regular, Inter_500Medium, Inter_600SemiBold, JetBrainsMono_400Regular, JetBrainsMono_500Medium,
  });
  const [introDone, setIntroDone] = useState(false);
  // The native splash stays up until the fonts are in; the intro takes over from there (and hides it).
  if (!loaded && !fontError) return null;
  return (
    <>
      {ready ? (
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg } }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="welcome" options={{ animation: "fade" }} />
          <Stack.Screen name="scan" options={{ presentation: "fullScreenModal", animation: "fade" }} />
          <Stack.Screen name="scan-result" options={{ presentation: "transparentModal", animation: "slide_from_bottom" }} />
          <Stack.Screen name="create" options={{ presentation: "modal" }} />
          <Stack.Screen name="sign-in" options={{ presentation: "modal" }} />
          <Stack.Screen name="sign-up" options={{ presentation: "modal" }} />
          <Stack.Screen name="card-edit" options={{ presentation: "modal" }} />
          <Stack.Screen name="pro" options={{ presentation: "modal" }} />
          <Stack.Screen name="code/[id]/edit" options={{ presentation: "modal" }} />
        </Stack>
      ) : null}
      {introDone ? null : <Intro ready={ready} onDone={() => setIntroDone(true)} />}
    </>
  );
}

export default function Layout() {
  const [qc] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 30_000 } } }));
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: C.bg }}>
      <QueryClientProvider client={qc}>
        <AuthProvider>
          <ThemeProvider value={theme}>
            <StatusBar style="light" />
            <Root />
          </ThemeProvider>
        </AuthProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
