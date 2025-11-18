import mongoose from "mongoose";
const { Schema } = mongoose;

const clubSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Club name is required"],
      unique: true,
      trim: true,
      maxlength: [100, "Club name too long"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1000, "Description too long"],
    },
    coverImageUrl: {
      type: String,
      trim: true,
    },
    admin: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Club admin is required"],
    },
    members: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// === VIRTUALS ===
clubSchema.virtual("memberCount").get(function () {
  return this.members?.length || 0;
});

// Optional: isCurrentUserAdmin – set in controller
clubSchema.virtual("isAdmin").get(function () {
  return false; // Placeholder – set dynamically
});

// === toJSON TRANSFORM: Clean & UI-ready ===
clubSchema.set("toJSON", {
  transform: (doc, ret) => {
    // Convert _id to id
    ret.id = ret._id;
    delete ret._id;

    // Remove empty cover image
    if (!ret.coverImageUrl) {
      delete ret.coverImageUrl;
    }

    return ret;
  },
});

// === INDEXES (Performance & Search) ===
clubSchema.index({ name: "text", description: "text" }); // Full-text search
clubSchema.index({ admin: 1 });
clubSchema.index({ members: 1 });
clubSchema.index({ createdAt: -1 }); // Newest clubs first

const Club = mongoose.model("Club", clubSchema);
export default Club;