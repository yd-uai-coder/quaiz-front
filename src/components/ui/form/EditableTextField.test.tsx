import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TamaguiProvider } from "tamagui";
import tamaguiConfig from "../../../../tamagui.config";
import { EditableTextField } from "./EditableTextField";
import { StyledInput } from "@/components/ui/primitives/StyledInput";

function renderField(onValueChange: (value: string) => void) {
  return render(
    <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
      <EditableTextField defaultValue="はじめの値" onValueChange={onValueChange}>
        <StyledInput />
      </EditableTextField>
    </TamaguiProvider>,
  );
}

describe("EditableTextField", () => {
  it("shows the current value in display mode", () => {
    renderField(vi.fn());

    expect(screen.getByText("はじめの値")).toBeInTheDocument();
  });

  it("enters edit mode on click and shows an input with the current value", async () => {
    const user = userEvent.setup();
    renderField(vi.fn());

    await user.click(screen.getByText("はじめの値"));

    expect(screen.getByDisplayValue("はじめの値")).toBeInTheDocument();
  });

  it("commits the edited value via the confirm button", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderField(onValueChange);

    await user.click(screen.getByText("はじめの値"));
    const input = screen.getByDisplayValue("はじめの値");
    // 日本語入力のシミュレーションはTamaguiのPopoverが意図せず閉じてしまうため、
    // 1回のchangeイベントで値を書き換える。
    fireEvent.change(input, { target: { value: "あたらしい値" } });
    await user.click(screen.getByRole("button", { name: "確定" }));

    expect(onValueChange).toHaveBeenCalledWith("あたらしい値");
    expect(screen.getByText("あたらしい値")).toBeInTheDocument();
  });
});
