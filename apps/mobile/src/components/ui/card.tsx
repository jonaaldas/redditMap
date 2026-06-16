import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";
import { View } from "react-native";

type CardProps = ComponentProps<typeof View> & {
  className?: string;
};

export function Card({ className, ...props }: CardProps) {
  return (
    <View
      className={cn("rounded-[32px] border border-white/60 bg-white/90 p-5", className)}
      style={{ borderCurve: "continuous", boxShadow: "0 24px 60px rgba(15, 23, 42, 0.12)" }}
      {...props}
    />
  );
}
