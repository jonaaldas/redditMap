import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";
import { Text, TextInput, View } from "react-native";

type InputProps = ComponentProps<typeof TextInput> & {
  label: string;
  className?: string;
};

export function Input({ label, className, ...props }: InputProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-semibold text-slate-700">{label}</Text>
      <TextInput
        className={cn(
          "h-14 rounded-2xl border border-slate-200 bg-white px-4 text-base text-slate-950",
          className
        )}
        placeholderTextColor="#94a3b8"
        autoCapitalize="none"
        autoCorrect={false}
        {...props}
      />
    </View>
  );
}
