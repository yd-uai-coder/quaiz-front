import { create } from "zustand";
import { sampleFormSubmissionSchema } from "./sample-form-schema";
import type { SampleFormSubmission, SampleFormValues } from "./sample-form-schema";

export type { SampleFormSubmission, SampleFormValues };

type SampleFormStore = {
  submission: SampleFormSubmission | null;
  setSubmission: (values: SampleFormValues) => void;
};

export const useSampleFormStore = create<SampleFormStore>((set) => ({
  submission: null,
  // 送信内容を検証・変換して保存する
  setSubmission: (values) => set({ submission: sampleFormSubmissionSchema.parse(values) }),
}));
