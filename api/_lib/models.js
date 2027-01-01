import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    author: { type: String, default: "Anonymous Reader", trim: true },
    date: { type: String, required: true },
    text: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const LetterSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "", trim: true },
    excerpt: { type: String, default: "", trim: true },
    category: { type: String, default: "Essays", trim: true, index: true },
    author: { type: String, default: "Shashikant Sharma", trim: true },
    date: { type: String, required: true },
    readTime: { type: String, default: "3 min read" },
    coverImage: { type: String, default: "" },
    coverPublicId: { type: String, default: "" },
    isFeatured: { type: Boolean, default: false },
    isPopular: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
      index: true,
    },
    likes: { type: Number, default: 0, min: 0 },
    views: { type: Number, default: 0, min: 0 },
    comments: { type: [CommentSchema], default: [] },
    content: { type: String, default: "" },
  },
  { timestamps: true }
);

LetterSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = String(ret._id);
    delete ret._id;
    return ret;
  },
});

const SubscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    joinedAt: { type: String, required: true },
  },
  { timestamps: true }
);

SubscriberSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = String(ret._id);
    delete ret._id;
    return ret;
  },
});

const SettingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    value: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const Letter =
  mongoose.models.Letter || mongoose.model("Letter", LetterSchema);
export const Subscriber =
  mongoose.models.Subscriber || mongoose.model("Subscriber", SubscriberSchema);
export const Setting =
  mongoose.models.Setting || mongoose.model("Setting", SettingSchema);

