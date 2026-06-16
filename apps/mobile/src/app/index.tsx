import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";

import { authClient } from "@/lib/auth-client";

export default function Index() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-950">
        <ActivityIndicator color="#ff4500" />
      </View>
    );
  }

  return <Redirect href={session ? "/dashboard" : "/sign-in"} />;
}
