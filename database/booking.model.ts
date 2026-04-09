import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

import { Event } from "./event.model";

export type BookingDocument = {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

const bookingSchema = new Schema<BookingDocument>(
  {
    eventId: { type: Schema.Types.ObjectId, ref: "Event", required: true, index: true },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: isValidEmail,
        message: "Invalid email format.",
      },
    },
  },
  { timestamps: true }
);

bookingSchema.index({ eventId: 1 });

bookingSchema.pre("save", async function bookingPreSave(this: HydratedDocument<BookingDocument>) {
  // Protect referential integrity by ensuring the target event exists.
  const eventExists = await Event.exists({ _id: this.eventId });
  if (!eventExists) {
    throw new Error("Referenced event does not exist.");
  }
});

type BookingModel = Model<BookingDocument>;

export const Booking: BookingModel =
  (models.Booking as BookingModel) || model<BookingDocument>("Booking", bookingSchema);
