"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, YStack } from "tamagui";
import { StyledHeader } from "@/components/parts/styled/StyledHeader";
import { StyledButton } from "@/components/parts/styled/StyledButton";
import InputSimpleText from "@/components/parts/form/input/InputSimpleText";
import InputEmail from "@/components/parts/form/input/InputEmail";
import InputPassword from "@/components/parts/form/input/InputPassword";
import { applyRules, requiredText, validEmail, fieldsMatch, fieldsNotEqual } from "@/lib/schemas/validation-rules";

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
  const { control, handleSubmit } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: "", email: "", password: "", passwordConfirm: "" },
  });

  function onRegister(values: RegisterFormValues) {
    console.log("register", values);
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
      <StyledButton onPress={handleSubmit(onRegister)}>登録する</StyledButton>
    </Card>
  );
}
