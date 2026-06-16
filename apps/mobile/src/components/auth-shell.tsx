import { isGlassEffectAPIAvailable, GlassView } from "expo-glass-effect";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";

import { Card } from "@/components/ui/card";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  const canUseGlass = Platform.OS === "ios" && isGlassEffectAPIAvailable();

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1">
      <ScrollView
        className="flex-1 bg-slate-950"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="min-h-screen justify-center px-5 py-10">
        <View className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-reddit/40" />
        <View className="absolute -right-24 top-56 h-80 w-80 rounded-full bg-sky-400/30" />
        <View className="mx-auto w-full max-w-md gap-6">
          <View className="gap-3">
            <Text className="font-rounded text-5xl font-black tracking-tight text-white">{title}</Text>
            <Text className="text-base leading-6 text-slate-300">{subtitle}</Text>
          </View>
          {canUseGlass ? (
            <GlassView
              glassEffectStyle="regular"
              isInteractive
              style={{ borderRadius: 32, overflow: "hidden", padding: 1 }}>
              <Card className="bg-white/80">{children}</Card>
            </GlassView>
          ) : (
            <Card>{children}</Card>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
