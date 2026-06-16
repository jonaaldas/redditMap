import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";

type ButtonProps = ComponentProps<typeof Pressable> & {
  children: ReactNode;
  className?: string;
  textClassName?: string;
  loading?: boolean;
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  children,
  className,
  textClassName,
  disabled,
  loading,
  variant = "primary",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      className={cn(
        "h-14 flex-row items-center justify-center gap-2 rounded-2xl px-5 active:opacity-80",
        variant === "primary" && "bg-reddit",
        variant === "secondary" && "bg-slate-100",
        variant === "ghost" && "bg-transparent",
        isDisabled && "opacity-50",
        className
      )}
      {...props}>
      {loading ? <ActivityIndicator color={variant === "primary" ? "white" : "#0f172a"} /> : null}
      <Text
        className={cn(
          "text-base font-semibold",
          variant === "primary" ? "text-white" : "text-slate-950",
          textClassName
        )}>
        {children}
      </Text>
    </Pressable>
  );
}
