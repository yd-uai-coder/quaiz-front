"use client";
// CSR判断: RequireAdmin配下、機密データ(全ユーザー一覧)+ミューテーション中心のため
// ISR化の対象外。

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Checkbox, Label, Text,YStack, XStack } from "tamagui";
import { Check as CheckIcon } from "lucide-react";
import { StyledCard } from "@/components/ui/primitives/StyledCard";
import { StyledHeader } from "@/components/ui/primitives/StyledHeader";
import { StyledButton } from "@/components/ui/primitives/StyledButton";
import { StyledInput } from "@/components/ui/primitives/StyledInput";
import SelectGroupWithLabel from "@/components/ui/form/SelectGroupWithLabel";
import { LayoutTable, type LayoutTableColumn } from "@/components/ui/layout-blocks/LayoutTable";
import { useUserProfile } from "@/features/auth/hooks/useUserProfile";
import type { UserRead, UserRole } from "@/features/auth/api/types";
import { fetchUpdateUser } from "@/features/admin/api/users";
import { useAdminUsersStore } from "@/features/admin/stores/admin-users-store";
import { UserPasswordCell } from "@/features/admin/components/UserPasswordCell";
import { UserBulkDeleteConfirmDialog } from "@/features/admin/components/UserBulkDeleteConfirmDialog";

const ROLE_OPTIONS: { value: string; label: string }[] = [
  { value: "USER", label: "USER" },
  { value: "ADMIN", label: "ADMIN" },
];

// モバイル幅ではこの値を下回ると横スクロールが有効になる(LayoutTableのminWidth仕組み)。
// DataViewer.tsxのVARIANT_TABLE_MIN_WIDTH(650)と同じ命名パターン。
const ADMIN_USERS_TABLE_MIN_WIDTH = 700;

type Draft = { display_name: string; role: UserRole };
type Row = UserRead & Record<string, ReactNode>;

export default function AdminUsersPage() {
  const { profile } = useUserProfile();
  const { users, status, error, fetchList, patchUser } = useAdminUsersStore();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
  // 行ごとの未保存の下書き。エントリが無い行は常にstore(users)の最新値をそのまま表示する。
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [savingIds, setSavingIds] = useState<Set<string>>(new Set());
  const [rowErrors, setRowErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // 自分自身は一覧から除外する(誤って自分のroleを変更/削除できてしまわないようにするため)
  const rows: Row[] = (users as Row[]).filter((u) => u.id !== profile?.id);

  function toggleSelected(userId: string, checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(userId);
      else next.delete(userId);
      return next;
    });
  }

  function getDraft(row: UserRead): Draft {
    return drafts[row.id] ?? { display_name: row.display_name, role: row.role };
  }

  function updateDraft(row: UserRead, patch: Partial<Draft>) {
    setDrafts((prev) => ({ ...prev, [row.id]: { ...getDraft(row), ...patch } }));
  }

  async function handleSaveRow(row: UserRead) {
    const draft = drafts[row.id];
    if (!draft) return;
    setSavingIds((prev) => new Set(prev).add(row.id));
    setRowErrors((prev) => ({ ...prev, [row.id]: "" }));
    try {
      await fetchUpdateUser(row.id, { display_name: draft.display_name, role: draft.role });
      patchUser(row.id, draft);
      setDrafts((prev) => {
        const next = { ...prev };
        delete next[row.id];
        return next;
      });
    } catch (e) {
      setRowErrors((prev) => ({
        ...prev,
        [row.id]: e instanceof Error ? e.message : "保存に失敗しました",
      }));
    } finally {
      setSavingIds((prev) => {
        const next = new Set(prev);
        next.delete(row.id);
        return next;
      });
    }
  }

  const columns: LayoutTableColumn<Row>[] = [
    {
      key: "id",
      header: (
        <Checkbox
          size="$3"
          checked={rows.length > 0 && selectedIds.size === rows.length}
          onCheckedChange={(checked) =>
            setSelectedIds(checked ? new Set(rows.map((u) => u.id)) : new Set())
          }
        >
          <Checkbox.Indicator>
            <CheckIcon size={14} />
          </Checkbox.Indicator>
        </Checkbox>
      ),
      width: 48,
      render: (_value, row) => (
        <Checkbox
          size="$3"
          checked={selectedIds.has(row.id)}
          onCheckedChange={(checked) => toggleSelected(row.id, checked === true)}
        >
          <Checkbox.Indicator>
            <CheckIcon size={14} />
          </Checkbox.Indicator>
        </Checkbox>
      ),
    },
    {
      key: "display_name",
      header: "ユーザー名",
      width:200,
      render: (_value, row) => (
        <StyledInput
          value={getDraft(row).display_name}
          onChangeText={(value) => updateDraft(row, { display_name: value })}
          width={160}
        />
      ),
    },
    {
      key: "role",
      header: "ロール",
      width: 160,
      render: (_value, row) => (
        <SelectGroupWithLabel
          label=""
          labelWidth={0}
          width={140}
          items={ROLE_OPTIONS}
          value={getDraft(row).role}
          onValueChange={(value) => updateDraft(row, { role: value as UserRole })}
        />
      ),
    },
    {
      key: "save" as keyof Row,
      header: "",
      width: 100,
      render: (_value, row) => (
        <StyledButton
        size="$2"
        disabled={!drafts[row.id] || savingIds.has(row.id)}
        onPress={() => handleSaveRow(row)}
        >
          {savingIds.has(row.id) ? "保存中..." : "保存する"}
        </StyledButton>
      ),
    },
    {
      key: "password" as keyof Row,
      width: 100,
      header: "パスワード",
      render: (_value, row) => <UserPasswordCell userId={row.id} />,
    },
  ];

  return (
    <StyledCard padding="$2" $md={{ padding: "$6" }} gap="$6">
      <StyledHeader label="ユーザー管理" />

      <XStack alignItems="center" gap="$3">
        <Label>{selectedIds.size}件選択中</Label>
        <StyledButton
          theme="red"
          disabled={selectedIds.size === 0}
          onPress={() => setBulkDeleteOpen(true)}
        >
          選択したユーザーを削除
        </StyledButton>
      </XStack>

      {status === "loading" || status === "idle" ? (
        <Text>読み込み中...</Text>
      ) : status === "error" ? (
        <Text color="$red9">{error}</Text>
      ) : (
        <YStack maxWidth={800} >
          <LayoutTable data={rows} columns={columns} minWidth={ADMIN_USERS_TABLE_MIN_WIDTH} />
          {/* 行ごとの保存エラーをまとめて表示 */}
          {Object.entries(rowErrors)
            .filter(([, message]) => message)
            .map(([userId, message]) => (
              <Text key={userId} color="$red9">
                {message}
              </Text>
            ))}
        </YStack>
      )}

      <UserBulkDeleteConfirmDialog
        userIds={Array.from(selectedIds)}
        open={bulkDeleteOpen}
        onOpenChange={setBulkDeleteOpen}
        onDeleted={() => {
          setSelectedIds(new Set());
          fetchList();
        }}
      />
    </StyledCard>
  );
}
