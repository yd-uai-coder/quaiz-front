"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, YStack } from "tamagui";
import { StyledHeader } from "@/components/parts/styled/StyledHeader";
import { StyledButton } from "@/components/parts/styled/StyledButton";
import InputEmail from "@/components/parts/form/input/InputEmail";
import InputPassword from "@/components/parts/form/input/InputPassword";
import { applyRules, requiredText, validEmail } from "@/lib/schemas/validation-rules";

const loginSchema = z.object({
  email: applyRules(z.string(), requiredText("メールアドレス"), validEmail("メールアドレス")),
  password: applyRules(z.string(), requiredText("パスワード")),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function onLogin(values: LoginFormValues) {
    console.log("login", values);
  }

  return (
    <Card
      marginTop="$4"
      width="100%"
      maxWidth={720}
      marginHorizontal="auto"
      padding="$4"
      gap="$2"
      $md={{padding:"$6",gap:"$6"}}
      backgroundColor="white">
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
      <StyledButton onPress={handleSubmit(onLogin)}>ログイン</StyledButton>
    </Card>
  );
}
