import type { FieldErrors, FieldValues } from "react-hook-form";
import toast from "react-hot-toast";

/** House form kit: react-hook-form (mode "onTouched", noValidate) + react-hot-toast, no backend. */

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** true when the value has something other than whitespace */
export const filled = (v: unknown) => typeof v === "string" && v.trim().length > 0;

/** at least seven digits, ignoring spaces, dashes, dots, brackets and a leading + */
export const isPhone = (v: string) => /^[+\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 7;

/** demo forms have no backend: simulate the request */
export const fakeRequest = (ms = 700) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** form-control class with the invalid state */
export const fieldClass = (invalid: unknown, extra?: string) =>
  ["form-control", extra, invalid ? "is-invalid" : undefined].filter(Boolean).join(" ");

const MISSING = new Set(["required", "filled"]);

export function formErrorMessage<T extends FieldValues>(errs: FieldErrors<T>) {
  const list = Object.values(errs).filter(Boolean) as { type?: string; message?: string }[];
  const missing = list.filter((e) => e.type && MISSING.has(e.type) && e.message).map((e) => e.message);
  if (missing.length) return `Please fill in: ${missing.join(", ")}`;
  return list.find((e) => e.message)?.message || "Please check the highlighted fields.";
}

/** One error toast per failed submit, in a fixed slot: repeated clicks replace it instead of stacking. */
export function toastFormErrorsIn<T extends FieldValues>(id: string, errs: FieldErrors<T>) {
  toast.error(formErrorMessage(errs), { id });
}

/** loading → success / error in the same toast slot */
export function submitWithToast<T>(
  id: string,
  run: () => Promise<T>,
  messages: { loading: string; success: string; error?: string },
) {
  toast.dismiss(`${id}-invalid`);
  return toast.promise(
    run(),
    { loading: messages.loading, success: messages.success, error: messages.error ?? "Something went wrong. Please try again." },
    { id },
  );
}
