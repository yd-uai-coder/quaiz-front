"use client";

import { Suspense, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Text, YStack } from "tamagui";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { StyledHeader } from "@/components/ui/primitives/StyledHeader";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import InputSimpleText from "@/components/ui/form/InputSimpleText";
import InputEmail from "@/components/ui/form/InputEmail";
import InputPassword from "@/components/ui/form/InputPassword";
import { applyRules, requiredText, validEmail, fieldsMatch, fieldsNotEqual } from "@/lib/schemas/validation-rules";
import { fetchRegister } from "@/features/auth/api/auth";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useHasMounted } from "@/hooks/useHasMounted";

const registerSchema = applyRules(
  z.object({
    username: applyRules(z.string(), requiredText("ユーザー名")),
    email: applyRules(z.string(), requiredText("メールアドレス"), validEmail("メールアドレス")),
    password: applyRules(z.string(), requiredText("パスワード")),
    passwordConfirm: applyRules(z.string(), requiredText("確認用パスワード")),
  }),
  fieldsMatch("password", "passwordConfirm", "パスワードが一致しません"),
  fieldsNotEqual("username", "password", "ユーザー名とパスワードに同じ内容は使用できません"),
);

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterPageContent />
    </Suspense>
  );
}

function RegisterPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mounted = useHasMounted();
  const accessToken = useAuthStore((s) => s.accessToken);
  const login = useAuthStore((s) => s.login);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { control, handleSubmit } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: "", email: "", password: "", passwordConfirm: "" },
  });

  const redirect = searchParams.get("redirect");
  const redirectTarget = redirect && redirect.startsWith("/") ? redirect : null;

  // ログイン中に登録ページへ来た場合は、本来の行き先(あれば)かマイページへ誘導する。
  useEffect(() => {
    if (mounted && accessToken) router.push(redirectTarget ?? "/my-page");
  }, [mounted, accessToken, redirectTarget, router]);

  if (!mounted || accessToken) return null;

  async function onRegister(values: RegisterFormValues) {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await fetchRegister({ email: values.email, password: values.password, display_name: values.username });
      // 登録APIはトークンを返さないため、続けてログインして自動的にログイン状態にする。
      const ok = await login(values.email, values.password);
      if (ok) {
        router.push(redirectTarget ?? "/");
      } else {
        setSubmitError("登録は完了しましたが、自動ログインに失敗しました。ログイン画面からログインしてください。");
      }
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "登録に失敗しました");
    } finally {
      setSubmitting(false);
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
      <StyledHeader label="ユーザー登録" />
      <YStack gap="$3">
        <Controller
          name="username"
          control={control}
          render={({ field, fieldState }) => (
            <InputSimpleText
              label="ユーザー名"
              labelWidth={92}
              width="100%"
              value={field.value}
              onChangeText={field.onChange}
              errorMessage={fieldState.error?.message}
            />
          )}
        />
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
        <Controller
          name="passwordConfirm"
          control={control}
          render={({ field, fieldState }) => (
            <InputPassword
              label="パスワード確認"
              width="100%"
              labelWidth={92}
              value={field.value}
              onChangeText={field.onChange}
              errorMessage={fieldState.error?.message}
            />
          )}
        />
      </YStack>
      {submitError ? <Text color="$red9">{submitError}</Text> : null}
      <StyledButton disabled={submitting} onPress={handleSubmit(onRegister)}>
        登録する
      </StyledButton>
    </StyledCard>
  );
}
