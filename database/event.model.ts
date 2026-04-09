import { model, models, Schema, type HydratedDocument, type Model } from "mongoose";

export type EventDocument = {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
};

function isNonEmpty(value: string): boolean {
  return value.trim().length > 0;
}

function toSlug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function normalizeDate(input: string): string {
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid event date.");
  }
  return date.toISOString();
}

function normalizeTime(input: string): string {
  const value = input.trim().toUpperCase();
  const twelveHour = /^(\d{1,2}):(\d{2})\s?(AM|PM)$/;
  const twentyFourHour = /^([01]?\d|2[0-3]):([0-5]\d)$/;

  const twelveMatch = value.match(twelveHour);
  if (twelveMatch) {
    let hours = Number.parseInt(twelveMatch[1], 10);
    const minutes = twelveMatch[2];
    const period = twelveMatch[3];

    if (hours < 1 || hours > 12) {
      throw new Error("Invalid event time.");
    }

    if (period === "PM" && hours !== 12) {
      hours += 12;
    } else if (period === "AM" && hours === 12) {
      hours = 0;
    }

    return `${hours.toString().padStart(2, "0")}:${minutes}`;
  }

  const twentyFourMatch = value.match(twentyFourHour);
  if (twentyFourMatch) {
    return `${twentyFourMatch[1].padStart(2, "0")}:${twentyFourMatch[2]}`;
  }

  throw new Error("Invalid event time.");
}

const eventSchema = new Schema<EventDocument>(
  {
    title: { type: String, required: true, trim: true, validate: isNonEmpty },
    slug: { type: String, unique: true, index: true },
    description: { type: String, required: true, trim: true, validate: isNonEmpty },
    overview: { type: String, required: true, trim: true, validate: isNonEmpty },
    image: { type: String, required: true, trim: true, validate: isNonEmpty },
    venue: { type: String, required: true, trim: true, validate: isNonEmpty },
    location: { type: String, required: true, trim: true, validate: isNonEmpty },
    date: { type: String, required: true, trim: true, validate: isNonEmpty },
    time: { type: String, required: true, trim: true, validate: isNonEmpty },
    mode: { type: String, required: true, trim: true, validate: isNonEmpty },
    audience: { type: String, required: true, trim: true, validate: isNonEmpty },
    agenda: {
      type: [String],
      required: true,
      validate: (values: string[]) => values.length > 0 && values.every((value) => isNonEmpty(value)),
    },
    organizer: { type: String, required: true, trim: true, validate: isNonEmpty },
    tags: {
      type: [String],
      required: true,
      validate: (values: string[]) => values.length > 0 && values.every((value) => isNonEmpty(value)),
    },
  },
  { timestamps: true }
);

eventSchema.index({ slug: 1 }, { unique: true });

eventSchema.pre("save", function eventPreSave(this: HydratedDocument<EventDocument>) {
  // Keep stored values canonical for querying/filtering.
  this.date = normalizeDate(this.date);
  this.time = normalizeTime(this.time);

  // Regenerate slug only when title is created/changed.
  if (this.isModified("title") || this.isNew) {
    this.slug = toSlug(this.title);
  }
});

type EventModel = Model<EventDocument>;

export const Event: EventModel = (models.Event as EventModel) || model<EventDocument>("Event", eventSchema);
