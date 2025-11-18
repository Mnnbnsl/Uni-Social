import mongoose from "mongoose";
const { Schema } = mongoose;

const conversationSchema = new Schema(
  {
    participants: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "User",
        },
      ],
      required: true,
      validate: {
        validator: (arr) => arr.length === 2, // Enforce 1:1 chat
        message: "Conversation must have exactly 2 participants",
      },
    },
    lastMessage: {
      type: Schema.Types.ObjectId,
      ref: "Message",
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// === VIRTUALS ===
conversationSchema.virtual("unreadCount").get(function () {
  // Placeholder — compute in service layer using Message.readBy
  return 0;
});

conversationSchema.virtual("timeAgo").get(function () {
  const date = this.updatedAt || this.createdAt;
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "now";
  if (diffMins < 60) return `${diffMins}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  return date.toLocaleDateString();
});

// === toJSON TRANSFORM: Chat inbox ready ===
conversationSchema.set("toJSON", {
  transform: (doc, ret) => {
    // Convert _id to id
    ret.id = ret._id;
    delete ret._id;

    // Extract other participant (requires current user context)
    // This will be set in controller: ret.otherParticipant = ...
    ret.otherParticipant = null;

    // Preview from lastMessage (will be populated in controller)
    ret.preview = "";
    ret.previewTime = ret.timeAgo;

    delete ret.participants;
    delete ret.lastMessage;

    return ret;
  },
});

// === COMPOUND INDEX: Fast lookup by participants ===
conversationSchema.index(
  {
    "participants.0": 1,
    "participants.1": 1,
  },
  { unique: true }
);

conversationSchema.index({ updatedAt: -1 }); // Sort inbox by recent

const Conversation = mongoose.model("Conversation", conversationSchema);
export default Conversation;