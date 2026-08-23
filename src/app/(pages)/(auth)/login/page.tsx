"use client";

import { Suspense } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Text, YStack } from "tamagui";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { StyledHeader } from "@/components/ui/primitives/StyledHeader";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import InputEmail from "@/components/ui/form/InputEmail";
import InputPassword from "@/components/ui/form/InputPassword";
import { applyRules, requiredText, validEmail } from "@/lib/schemas/validation-rules";
import { useAuthStore } from "@/features/auth/stores/auth-store";

const loginSchema = z.object({
  email: applyRules(z.string(), requiredText("メールアドレス"), validEmail("メールアドレス")),
  password: applyRules(z.string(), requiredText("パスワード")),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginPageContent />
    </Suspense>
  );
}

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((s) => s.login);
  const authStatus = useAuthStore((s) => s.status);
  const authError = useAuthStore((s) => s.error);
  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onLogin(values: LoginFormValues) {
    const ok = await login(values.email, values.password);
    if (ok) {
      const redirect = searchParams.get("redirect");
      router.push(redirect && redirect.startsWith("/") ? redirect : "/");
    }
  }

  return (
    <StyledCard
      marginTop="$4"
      width="100%"
      maxWidth={720}
      marginHorizontal="auto"
      padding="$4"
      gap="$2"
      $md={{padding:"$6",gap:"$6"}}>
      <StyledHeader label="ログイン" />
      <YStack gap="$3">
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <InputEmail
              width="100%"
              labelWidth={92}
              value={field.value}
              onChangeText={field.onChange}
              errorMessage={fieldState.error?.message}
              />
          )}
        />
        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <InputPassword
              width="100%"
              labelWidth={92}
              value={field.value}
              onChangeText={field.onChange}
              errorMessage={fieldState.error?.message}
            />
          )}
        />
      </YStack>
      {authStatus === "error" ? <Text color="$red9">{authError}</Text> : null}
      <StyledButton disabled={authStatus === "loading"} onPress={handleSubmit(onLogin)}>
        ログイン
      </StyledButton>
    </StyledCard>
  );
}
