import { useState } from "react";

/** Pull-to-refresh state: the spinner shows only while a refresh the user pulled for is running, not during background refetches. */
export function usePull(refresh: () => Promise<unknown>) {
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = () => {
    setRefreshing(true);
    refresh().finally(() => setRefreshing(false));
  };
  return { refreshing, onRefresh };
}
