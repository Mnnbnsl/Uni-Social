import mongoose from "mongoose";
const { Schema } = mongoose;

const messageSchema = new Schema(
  {
    conversationId: {
      type: Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
      index: true,
    },
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: [5000, "Message too long"],
    },
    readBy: [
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
messageSchema.virtual("isRead").get(function () {
  // Requires `req.user` context — use in middleware or populate
  // This is a placeholder; actual logic should be in service layer
  return false; // Will be overridden dynamically
});

messageSchema.virtual("readCount").get(function () {
  return this.readBy?.length || 0;
});

messageSchema.virtual("timeAgo").get(function () {
  const now = new Date();
  const diffMs = now - this.createdAt;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  return this.createdAt.toLocaleDateString();
});

// === toJSON TRANSFORM: Clean & chat-ready ===
messageSchema.set("toJSON", {
  transform: (doc, ret) => {
    // Convert _id to id
    ret.id = ret._id;
    delete ret._id;

    // Simplify readBy → just count (users populated separately if needed)
    ret.readCount = ret.readBy?.length || 0;
    delete ret.readBy;

    // Optional: add message type indicator
    ret.type = "text";

    return ret;
  },
});

// === INDEXES (Performance) ===
messageSchema.index({ conversationId: 1, createdAt: -1 }); // Chat history
messageSchema.index({ sender: 1 });
messageSchema.index({ "readBy.user": 1 }); // Unread count queries

const Message = mongoose.model("Message", messageSchema);
export default Message;