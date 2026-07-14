import { Redirect, router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";

export default function DashboardScreen() {
  const { data: session, isPending } = authClient.useSession();

  async function handleSignOut() {
    await authClient.signOut();
    router.replace("/sign-in");
  }

  if (isPending) {
    return (
      <View className="flex-1 items-center justify-center bg-fog">
        <ActivityIndicator color="#ff4500" />
      </View>
    );
  }

  if (!session) {
    return <Redirect href="/sign-in" />;
  }

  return (
    <ScrollView
      className="flex-1 bg-fog"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerClassName="gap-5 px-5 pb-10 pt-28">
      <View className="gap-2">
        <Text className="font-rounded text-4xl font-black tracking-tight text-slate-950">
          You are logged in
        </Text>
        <Text className="text-base leading-6 text-slate-600">
          Better Auth is wired through the local Expo API route and backed by Turso dev.
        </Text>
      </View>

      <Card className="gap-4">
        <View className="h-14 w-14 items-center justify-center rounded-2xl bg-reddit/10">
          <SymbolView name="person.crop.circle.badge.checkmark" tintColor="#ff4500" size={28} />
        </View>
        <View className="gap-1">
          <Text className="text-xl font-bold text-slate-950">{session.user.name}</Text>
          <Text selectable className="text-base text-slate-500">
            {session.user.email}
          </Text>
        </View>
      </Card>

      <Card className="gap-3 bg-slate-950">
        <Text className="text-lg font-bold text-white">Open source maps</Text>
        <Text className="leading-6 text-slate-300">
          MapLibre renders OpenFreeMap vector tiles from OpenStreetMap data on iOS. No Google Maps
          key is required for this map screen.
        </Text>
      </Card>

      <Button onPress={() => router.push("/map")}>Open map</Button>

      <Button variant="secondary" onPress={handleSignOut}>
        Sign out
      </Button>
    </ScrollView>
  );
}
