import { Link, router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

import { AuthShell } from "@/components/auth-shell";
// Reddit OAuth is disabled until Reddit grants API/app preapproval.
// import { RedditSignInButton } from "@/components/reddit-sign-in-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setError(null);

    if (!email.trim() || !password) {
      setError("Enter your email address and password.");
      return;
    }

    setLoading(true);

    try {
      const result = await authClient.signIn.email({ email: email.trim(), password });

      if (result.error) {
        setError(result.error.message ?? "Incorrect email or password.");
        return;
      }

      const session = await authClient.getSession();
      if (session.error || !session.data) {
        setError("Your sign-in was accepted, but we couldn't restore your session. Please try again.");
        return;
      }

      router.replace("/dashboard");
    } catch {
      setError("We couldn't reach the sign-in service. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to start saving and exploring your Reddit maps.">
      <View className="gap-4">
        {/* Reddit OAuth is disabled until Reddit grants API/app preapproval. */}
        {/* <RedditSignInButton onError={setError} />
        <View className="flex-row items-center gap-3">
          <View className="h-px flex-1 bg-slate-200" />
          <Text className="text-xs font-semibold uppercase tracking-wider text-slate-400">or</Text>
          <View className="h-px flex-1 bg-slate-200" />
        </View> */}
        <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry />
        {error ? <Text className="text-sm font-medium text-red-600">{error}</Text> : null}
        <Button loading={loading} onPress={handleSubmit}>
          Sign in
        </Button>
        <View className="flex-row justify-center gap-1 pt-1">
          <Text className="text-slate-500">New here?</Text>
          <Link href="/sign-up" className="font-semibold text-reddit">
            Create account
          </Link>
        </View>
      </View>
    </AuthShell>
  );
}
