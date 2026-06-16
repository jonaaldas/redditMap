/*
Reddit OAuth is disabled until Reddit grants API/app preapproval.

import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type RedditSignInButtonProps = {
  onError: (message: string) => void;
};

export function RedditSignInButton({ onError }: RedditSignInButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handlePress() {
    setLoading(true);
    onError("");

    const result = await authClient.signIn.social({
      provider: "reddit",
      callbackURL: "/dashboard",
    });

    setLoading(false);
    if (result.error) {
      onError(result.error.message ?? "Could not sign in with Reddit.");
      return;
    }

    router.replace("/dashboard");
  }

  return (
    <Pressable
      accessibilityRole="button"
      disabled={loading}
      onPress={handlePress}
      className={cn(
        "h-14 flex-row items-center justify-center gap-3 rounded-2xl border border-orange-200 bg-orange-50 px-5 active:opacity-80",
        loading && "opacity-50"
      )}>
      <View className="h-8 w-8 items-center justify-center rounded-full bg-reddit">
        <Text className="text-base font-black text-white">r/</Text>
      </View>
      {loading ? <ActivityIndicator color="#ff4500" /> : null}
      <Text className="text-base font-semibold text-slate-950">Continue with Reddit</Text>
    </Pressable>
  );
}
*/
