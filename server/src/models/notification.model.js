import mongoose from "mongoose";
const { Schema } = mongoose;

const notificationSchema = new Schema(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["like", "comment", "friend_request"],
    },
    relatedEntity: {
      id: {
        type: Schema.Types.ObjectId,
        required: true,
        refPath: "relatedEntity.model",
      },
      model: {
        type: String,
        required: true,
        enum: ["Post", "User"],
      },
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false, // Remove __v
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// === VIRTUALS ===
notificationSchema.virtual("timeAgo").get(function () {
  const now = new Date();
  const diffMs = now - this.createdAt;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return this.createdAt.toLocaleDateString();
});

// === toJSON TRANSFORM: Clean & frontend-ready ===
notificationSchema.set("toJSON", {
  transform: (doc, ret) => {
    // Convert _id to id
    ret.id = ret._id;
    delete ret._id;

    // Simplify relatedEntity
    ret.related = {
      id: ret.relatedEntity.id,
      model: ret.relatedEntity.model,
    };
    delete ret.relatedEntity;

    // Optional: add human-readable type
    ret.action = {
      like: "liked your post",
      comment: "commented on your post",
      friend_request: "sent you a friend request",
    }[ret.type];

    return ret;
  },
});

// === INDEXES (Performance) ===
notificationSchema.index({ recipient: 1, createdAt: -1 }); // For user inbox
notificationSchema.index({ isRead: 1 });
notificationSchema.index({ type: 1 });

const Notification = mongoose.model("Notification", notificationSchema);
export default Notification;