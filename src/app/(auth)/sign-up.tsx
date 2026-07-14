import { Link, router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

import { AuthShell } from "@/components/auth-shell";
// Reddit OAuth is disabled until Reddit grants API/app preapproval.
// import { RedditSignInButton } from "@/components/reddit-sign-in-button";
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

    if (!name.trim() || !email.trim() || !password) {
      setError("Enter your name, email address, and password.");
      return;
    }

    setLoading(true);

    try {
      const result = await authClient.signUp.email({ name: name.trim(), email: email.trim(), password });

      if (result.error) {
        setError(result.error.message ?? "Could not create your account.");
        return;
      }

      const session = await authClient.getSession();
      if (session.error || !session.data) {
        setError("Your account was created, but we couldn't restore your session. Please sign in again.");
        return;
      }

      router.replace("/dashboard");
    } catch {
      setError("We couldn't reach the sign-up service. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell title="Create account" subtitle="Create a classic email and password account. Reddit sign-in can plug in after API preapproval.">
      <View className="gap-4">
        {/* Reddit OAuth is disabled until Reddit grants API/app preapproval. */}
        {/* <RedditSignInButton onError={setError} />
        <View className="flex-row items-center gap-3">
          <View className="h-px flex-1 bg-slate-200" />
          <Text className="text-xs font-semibold uppercase tracking-wider text-slate-400">or</Text>
          <View className="h-px flex-1 bg-slate-200" />
        </View> */}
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
