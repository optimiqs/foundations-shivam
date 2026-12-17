/**
 * Appointment lifecycle  ·  Medium
 *
 * An appointment moves through a fixed life: scheduled, then checked-in, then completed.
 * It can be cancelled any time before it is completed. Any other move is a bug, so refuse it.
 *
 * Examples
 *
 *   const a = new Appointment("a1")   status: "scheduled"
 *   a.checkIn(); a.complete()          status: "completed"
 *   a.history                          ["scheduled", "checked-in", "completed"]
 *   a.complete() before checkIn()      throws InvalidTransitionError
 *
 * Rules
 *
 *   - Allowed moves: scheduled -> checked-in -> completed, and scheduled or checked-in -> cancelled.
 *   - Every other move throws InvalidTransitionError.
 *   - history lists every status in order. Changing the returned array must not change the appointment.
 *
 * Check your answer:  pnpm learn   or   pnpm test appointment-lifecycle
 * Stuck? Open HINTS.md in this folder, one hint at a time.
 */
export type AppointmentStatus = "scheduled" | "checked-in" | "completed" | "cancelled";

export class InvalidTransitionError extends Error {}

export class Appointment {
  private currentStatus: AppointmentStatus = "scheduled";
  private statusHistory: AppointmentStatus[] = ["scheduled"];

  constructor(readonly id: string) {}

  get status(): AppointmentStatus {
    return this.currentStatus;
  }

  get history(): AppointmentStatus[] {
    // Give back a copy so the original history stays safe
    return this.statusHistory.slice();
  }

  checkIn(): void {
    if (this.currentStatus !== "scheduled") {
      throw new InvalidTransitionError("Appointment cannot check in now");
    }

    this.currentStatus = "checked-in";
    this.statusHistory.push("checked-in");
  }

  complete(): void {
    if (this.currentStatus !== "checked-in") {
      throw new InvalidTransitionError("Appointment cannot be completed now");
    }

    this.currentStatus = "completed";
    this.statusHistory.push("completed");
  }

  cancel(_reason: string): void {
    if (
      this.currentStatus !== "scheduled" &&
      this.currentStatus !== "checked-in"
    ) {
      throw new InvalidTransitionError("Appointment cannot be cancelled now");
    }

    this.currentStatus = "cancelled";
    this.statusHistory.push("cancelled");
  }
}
