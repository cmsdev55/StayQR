import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";

import { useAuth } from "@/lib/auth";

import { WELCOMED } from "@/lib/prefs";

/** First launch shows the welcome screen; after that the app opens on Home (no account needed). */
export default function Index() {
  const { user } = useAuth();
  const [seen, setSeen] = useState<boolean | null>(null);
  useEffect(() => {
    AsyncStorage.getItem(WELCOMED).then((v) => setSeen(!!v)).catch(() => setSeen(false));
  }, []);
  if (seen === null) return null;
  return <Redirect href={user || seen ? "/home" : "/welcome"} />;
}
