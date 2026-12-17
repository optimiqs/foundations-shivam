/**
 * Parse an appointment  ·  Medium
 *
 * Appointments arrive as JSON from outside systems, and outside data can be anything.
 * Check the input and either return a typed Appointment or say exactly which field is wrong.
 *
 * Examples
 *
 *   parseAppointment({ id: "a1", patientName: "Test Patient", startsAt: "2027-01-05T10:00:00.000Z", durationMinutes: 30 })
 *     ->  { ok: true, value: { ...with startsAt as a Date } }
 *   parseAppointment({ ...valid, durationMinutes: 300 })
 *     ->  { ok: false, error: "durationMinutes must be ..." }
 *   parseAppointment(null)  ->  { ok: false, error: "input must be an object" }
 *
 * Rules
 *
 *   - id and patientName are non-empty strings.
 *   - startsAt is a string that turns into a real date.
 *   - durationMinutes is a whole number from 5 to 240.
 *   - The error message names the field that is wrong; anything that is not an object is reported as input.
 *
 * Check your answer:  pnpm learn   or   pnpm test parse-appointment
 * Stuck? Open HINTS.md in this folder, one hint at a time.
 */
export interface Appointment {
  id: string;
  patientName: string;
  startsAt: Date;
  durationMinutes: number;
}

export type ParseResult = { ok: true; value: Appointment } | { ok: false; error: string };

export function parseAppointment(input: unknown): ParseResult {
  // Check that the input is an object
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, error: "input must be an object" };
  }

  // Now check the fields inside the object
  const appointmentInfo = input as Record<string, unknown>;

  if (
    typeof appointmentInfo.id !== "string" ||
    appointmentInfo.id.trim() === ""
  ) {
    return { ok: false, error: "id must be a non-empty string" };
  }

  if (
    typeof appointmentInfo.patientName !== "string" ||
    appointmentInfo.patientName.trim() === ""
  ) {
    return { ok: false, error: "patientName must be a non-empty string" };
  }

  if (typeof appointmentInfo.startsAt !== "string") {
    return { ok: false, error: "startsAt must be a valid date string" };
  }

  // Turn the date string into a Date
  const appointmentDate = new Date(appointmentInfo.startsAt);

  if (Number.isNaN(appointmentDate.getTime())) {
    return { ok: false, error: "startsAt must be a valid date string" };
  }

  if (
    typeof appointmentInfo.durationMinutes !== "number" ||
    !Number.isInteger(appointmentInfo.durationMinutes) ||
    appointmentInfo.durationMinutes < 5 ||
    appointmentInfo.durationMinutes > 240
  ) {
    return {
      ok: false,
      error: "durationMinutes must be a whole number from 5 to 240",
    };
  }

  // All the fields are valid, so return the appointment
  return {
    ok: true,
    value: {
      id: appointmentInfo.id,
      patientName: appointmentInfo.patientName,
      startsAt: appointmentDate,
      durationMinutes: appointmentInfo.durationMinutes,
    },
  };
}
