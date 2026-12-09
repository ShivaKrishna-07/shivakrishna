import { Dispatch, SetStateAction } from "react";

import { CircleCheckIcon, TriangleAlertIcon } from "lucide-react";

import CustomToast from "@/components/utility/custom-toast";
import { classNames } from "@/utility/classNames";

type ToastType = "success" | "failure" | "warning" | null;
export type MailSentToastState = {
  type: ToastType;
  value: boolean;
  message: string;
};

export interface MailSentToastProps {
  showToast: Dispatch<SetStateAction<MailSentToastState>>;
  toastState: MailSentToastState;
}

export default function ContactMailToast({
  toastState,
  showToast,
}: MailSentToastProps) {
  return toastState.value ? (
    <CustomToast
      open={toastState.value}
      duration={3000}
      onClose={() => showToast((prev) => ({ ...prev, value: false }))}
      className={classNames(
        "fixed right-4 top-6 z-[9999] rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 font-semibold text-white shadow-2xl",
        toastState.type === "success"
          ? "border-emerald-500/40"
          : toastState.type === "warning"
          ? "border-amber-400/40"
          : "border-red-400/40",
      )}
    >
      <div className="flex w-full max-w-xs items-center gap-2">
        {toastState.type === "success" ? (
          <CircleCheckIcon className="h-6 w-6 text-emerald-400 md:h-8 md:w-8" />
        ) : (
          <TriangleAlertIcon className={`h-6 w-6 md:h-8 md:w-8 ${toastState.type === "warning" ? "text-amber-300" : "text-red-300"}`} />
        )}

        <span className="text-sm md:text-base">{toastState.message}</span>
      </div>
    </CustomToast>
  ) : null;
}
