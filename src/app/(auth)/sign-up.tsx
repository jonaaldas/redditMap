import { Link, router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

import { AuthShell } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export default function SignUpScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setError(null);
    setLoading(true);

    const result = await authClient.signUp.email({ name, email, password });

    setLoading(false);
    if (result.error) {
      setError(result.error.message ?? "Could not create your account.");
      return;
    }

    router.replace("/dashboard");
  }

  return (
    <AuthShell title="Create account" subtitle="Email and password today. Apple, Google, and Reddit can plug in next.">
      <View className="gap-4">
        <Input label="Name" value={name} onChangeText={setName} autoCapitalize="words" />
        <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry />
        {error ? <Text className="text-sm font-medium text-red-600">{error}</Text> : null}
        <Button loading={loading} onPress={handleSubmit}>
          Create account
        </Button>
        <View className="flex-row justify-center gap-1 pt-1">
          <Text className="text-slate-500">Already have an account?</Text>
          <Link href="/sign-in" className="font-semibold text-reddit">
            Sign in
          </Link>
        </View>
      </View>
    </AuthShell>
  );
}
