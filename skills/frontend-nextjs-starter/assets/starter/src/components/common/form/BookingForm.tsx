"use client";

import { Controller, useForm } from "react-hook-form";
import Select from "@/components/common/form/Select";
import DatePicker from "@/components/common/form/DatePicker";
import { EMAIL, fakeRequest, fieldClass, filled, submitWithToast, toastFormErrorsIn } from "@/lib/formKit";
import type { BookingFormContent } from "@/types/common/booking";

type Values = { name: string; email: string; service: string; date: string; time: string; notes: string };

const EMPTY: Values = { name: "", email: "", service: "", date: "", time: "", notes: "" };

/**
 * House form pattern: react-hook-form (mode "onTouched", noValidate), custom Select + DatePicker
 * through Controller, errors under each field with aria-describedby, one toast slot for failures,
 * toast.promise for the request, reset after success. No backend: fakeRequest().
 */
const BookingForm = ({ content }: { content: BookingFormContent }) => {
  const { fields } = content;
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ mode: "onTouched", defaultValues: EMPTY });

  const onSubmit = handleSubmit(
    () =>
      submitWithToast("booking", () => fakeRequest(), { loading: content.submitting, success: content.success })
        .then(() => reset(EMPTY))
        .catch(() => {}),
    (errs) => toastFormErrorsIn("booking-invalid", errs),
  );

  // "filled" rules carry just the label (so the toast can say "Please fill in: Name, Email");
  // under the field that becomes a sentence.
  const err = (key: keyof Values) => {
    const e = errors[key];
    if (!e) return null;
    return (
      <p className="field-error" id={`booking-${key}-error`}>
        {e.type === "filled" ? `${e.message} is required` : e.message}
      </p>
    );
  };
  const describedBy = (key: keyof Values) => (errors[key] ? `booking-${key}-error` : undefined);

  return (
    <form className="booking__form" noValidate onSubmit={onSubmit}>
      <div className="row g-3">
        <div className="col-md-6 form-field">
          <label className="form-label" htmlFor="booking-name">
            {fields.name}
          </label>
          <input
            id="booking-name"
            autoComplete="name"
            className={fieldClass(errors.name)}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={describedBy("name")}
            {...register("name", { validate: { filled: (v) => filled(v) || fields.name } })}
          />
          {err("name")}
        </div>

        <div className="col-md-6 form-field">
          <label className="form-label" htmlFor="booking-email">
            {fields.email}
          </label>
          <input
            id="booking-email"
            type="email"
            autoComplete="email"
            className={fieldClass(errors.email)}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={describedBy("email")}
            {...register("email", {
              validate: {
                filled: (v) => filled(v) || fields.email,
                email: (v) => EMAIL.test(v.trim()) || "Enter an email address like name@example.com",
              },
            })}
          />
          {err("email")}
        </div>

        <div className="col-12 form-field">
          <Controller
            name="service"
            control={control}
            rules={{ validate: { filled: (v) => filled(v) || fields.service } }}
            render={({ field }) => (
              <Select
                id="booking-service"
                label={fields.service}
                options={content.serviceOptions}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                placeholder="Choose a service"
                invalid={Boolean(errors.service)}
                describedBy={describedBy("service")}
              />
            )}
          />
          {err("service")}
        </div>

        <div className="col-md-6 form-field">
          <Controller
            name="date"
            control={control}
            rules={{ validate: { filled: (v) => filled(v) || fields.date } }}
            render={({ field }) => (
              <DatePicker
                id="booking-date"
                label={fields.date}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                min="today"
                max={content.bookAhead}
                disabledDays={content.closedDays}
                invalid={Boolean(errors.date)}
                describedBy={describedBy("date")}
              />
            )}
          />
          {err("date")}
        </div>

        <div className="col-md-6 form-field">
          <Controller
            name="time"
            control={control}
            rules={{ validate: { filled: (v) => filled(v) || fields.time } }}
            render={({ field }) => (
              <Select
                id="booking-time"
                label={fields.time}
                options={content.timeOptions}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                placeholder="Choose a time"
                invalid={Boolean(errors.time)}
                describedBy={describedBy("time")}
              />
            )}
          />
          {err("time")}
        </div>

        <div className="col-12 form-field">
          <label className="form-label" htmlFor="booking-notes">
            {fields.notes} <span className="optional">(optional)</span>
          </label>
          <textarea id="booking-notes" rows={4} className="form-control" {...register("notes")} />
        </div>

        <div className="col-12">
          <button type="submit" className="common-btn" disabled={isSubmitting}>
            <span className="btn-text">{isSubmitting ? content.submitting : content.submit}</span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default BookingForm;
