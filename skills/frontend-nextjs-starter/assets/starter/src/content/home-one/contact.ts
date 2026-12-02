import type { BookingFormContent } from "@/types/common/booking";

// Replace with the niche's real services, opening times and closed days.
export const bookingFormContent: BookingFormContent = {
  subTitle: "Book a time",
  title: "__BOOKING_HEADLINE__",
  description: "__BOOKING_DESCRIPTION__",
  fields: {
    name: "Name",
    email: "Email",
    service: "Service",
    date: "Date",
    time: "Time",
    notes: "Notes",
  },
  serviceOptions: [
    { value: "consultation", label: "First consultation (30 min)" },
    { value: "session", label: "Standard session (60 min)" },
    { value: "workshop", label: "Team workshop (half day)" },
  ],
  timeOptions: [
    { value: "09:00", label: "09:00" },
    { value: "10:30", label: "10:30" },
    { value: "13:00", label: "13:00" },
    { value: "14:30", label: "14:30" },
    { value: "16:00", label: "16:00", disabled: true },
  ],
  closedDays: [0],
  bookAhead: "+60",
  submit: "Request booking",
  submitting: "Sending…",
  success: "Booking requested — we confirm by email within one working day",
};
