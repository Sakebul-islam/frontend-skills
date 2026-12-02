# Forms — react-hook-form, custom Select, custom DatePicker, toasts

House rules (from the developer's own rules file): **react-hook-form for every form**
(`mode: "onTouched"`, `noValidate`), **never a bare native `<select>` or `<input type="date">`**
— use the custom components through `Controller` — and **react-hot-toast only** for feedback.

Files (already in every starter project):
- `src/components/common/form/Select.tsx` — WAI-ARIA select-only combobox
- `src/components/common/form/DatePicker.tsx` — calendar popover, ISO value
- `src/components/common/form/BookingForm.tsx` — the reference form (copy its patterns)
- `src/lib/formKit.ts` — `filled`, `EMAIL`, `isPhone`, `fakeRequest`, `fieldClass`,
  `toastFormErrorsIn`, `submitWithToast`
- `src/lib/date.ts` — `toISO`, `fromISO`, `addDays`, `parseLimit`
- `src/sass/components/_form.scss` — shared styles with the HTML templates

## 1. Pattern (from BookingForm)

```tsx
"use client";
import { Controller, useForm } from "react-hook-form";
import Select from "@/components/common/form/Select";
import DatePicker from "@/components/common/form/DatePicker";
import { EMAIL, fakeRequest, fieldClass, filled, submitWithToast, toastFormErrorsIn } from "@/lib/formKit";

type Values = { name: string; email: string; guests: string; date: string };
const EMPTY: Values = { name: "", email: "", guests: "", date: "" };

const ReservationForm = ({ content }: { content: ReservationContent }) => {
  const { register, control, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<Values>({ mode: "onTouched", defaultValues: EMPTY });

  const onSubmit = handleSubmit(
    () => submitWithToast("reservation", () => fakeRequest(), { loading: "Sending…", success: content.success })
      .then(() => reset(EMPTY)).catch(() => {}),
    (errs) => toastFormErrorsIn("reservation-invalid", errs),   // the onError ARGUMENT, not formState
  );

  return (
    <form noValidate onSubmit={onSubmit}>
      {/* text field */}
      <div className="form-field">
        <label className="form-label" htmlFor="res-name">Name</label>
        <input id="res-name" autoComplete="name" className={fieldClass(errors.name)}
          aria-invalid={errors.name ? "true" : undefined}
          aria-describedby={errors.name ? "res-name-error" : undefined}
          {...register("name", { validate: { filled: (v) => filled(v) || "Name" } })} />
        {errors.name && <p className="field-error" id="res-name-error">Name is required</p>}
      </div>

      {/* custom dropdown — Select renders its own <label> */}
      <div className="form-field">
        <Controller name="guests" control={control}
          rules={{ validate: { filled: (v) => filled(v) || "Guests" } }}
          render={({ field }) => (
            <Select id="res-guests" label="Guests" options={content.guestOptions}
              value={field.value} onChange={field.onChange} onBlur={field.onBlur}
              placeholder="Choose party size" invalid={Boolean(errors.guests)}
              describedBy={errors.guests ? "res-guests-error" : undefined} />
          )} />
        {errors.guests && <p className="field-error" id="res-guests-error">Guests is required</p>}
      </div>

      {/* custom date picker — value is "yyyy-mm-dd" */}
      <div className="form-field">
        <Controller name="date" control={control}
          rules={{ validate: { filled: (v) => filled(v) || "Date" } }}
          render={({ field }) => (
            <DatePicker id="res-date" label="Date" value={field.value}
              onChange={field.onChange} onBlur={field.onBlur}
              min="today" max="+60" disabledDays={[1]} invalid={Boolean(errors.date)}
              describedBy={errors.date ? "res-date-error" : undefined} />
          )} />
        {errors.date && <p className="field-error" id="res-date-error">Date is required</p>}
      </div>

      <button type="submit" className="common-btn" disabled={isSubmitting}>
        <span className="btn-text">{isSubmitting ? "Sending…" : "Request a table"}</span>
      </button>
    </form>
  );
};
```

## 2. Rules

- Labels, options, messages, closed days and booking window come from `content/<demo>/*.ts`
  (types in `types/`), never hardcoded in the form.
- `filled` rules carry the field label (toast: "Please fill in: Name, Date"); show
  "`<Label>` is required" under the field (BookingForm's `err()` helper does this).
- One toast slot per form for errors (`<form>-invalid`) and one for the request
  (`submitWithToast`); no inline success paragraph that repeats the toast.
- Submit button: `disabled={isSubmitting}` with a busy label. `reset(EMPTY)` after success
  resets the custom fields too (they are controlled).
- ids only for label/aria wiring; repeated forms on one page derive ids with `useId()`.
- No backend: `fakeRequest()`; document in the docs where to call a real API.
- Never `react-select`, `react-datepicker`, `react-flatpickr`, `<select>` or
  `type="date"` for new work — the custom components match the template tokens and have no
  dependency.

## 3. Component API

`Select`: `id`, `label`, `options: { value, label, disabled? }[]`, `value`, `onChange`,
`onBlur?`, `placeholder?`, `invalid?`, `describedBy?`, `disabled?`, `name?` (adds a hidden
input). Keyboard: ↓ ↑ Enter Space open · ↑ ↓ Home End PageUp PageDown move · type-ahead ·
Enter Space Tab choose · Esc close. Outside click closes.

`DatePicker`: `id`, `label`, `value` (ISO or ""), `onChange(iso)`, `onBlur?`, `min?` / `max?`
(`"today"`, `"+60"`, ISO), `disabledDays?` (0 = Sun), `weekStart?` (1 Mon default),
`placeholder?`, `invalid?`, `describedBy?`, `locale?` ("en"), `name?`. The calendar renders
only while open (no hydration mismatch from time zones). Keyboard: input ↓/Enter/Space open,
Backspace clears; grid arrows / PageUp / PageDown / Home / End / Enter / Space / Esc.

## 4. Older projects without these components

If `src/components/common/form/` is missing, copy `Select.tsx`, `DatePicker.tsx` (and
`BookingForm.tsx` as a reference) from `<frontend-nextjs-starter>/assets/starter/src/components/common/form/`,
plus `src/lib/date.ts`, `src/lib/formKit.ts` (if absent) and `src/sass/components/_form.scss`
(register it in `src/sass/style.scss`). Replace react-select / react-datepicker / react-flatpickr
in the forms you touch.
