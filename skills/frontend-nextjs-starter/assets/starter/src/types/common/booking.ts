import type { SelectOption } from "@/components/common/form/Select";

export type BookingFormContent = {
  title: string;
  subTitle: string;
  description: string;
  fields: {
    name: string;
    email: string;
    service: string;
    date: string;
    time: string;
    notes: string;
  };
  serviceOptions: SelectOption[];
  timeOptions: SelectOption[];
  /** weekdays that cannot be booked (0 = Sunday) */
  closedDays: number[];
  /** how far ahead people can book, e.g. "+60" */
  bookAhead: string;
  submit: string;
  submitting: string;
  success: string;
};
