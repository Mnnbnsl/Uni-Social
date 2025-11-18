import mongoose from "mongoose";
const { Schema } = mongoose;

const commentSchema = new Schema(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    post: {
      type: Schema.Types.ObjectId,
      ref: "Post",
      required: true,
      index: true,
    },
    content: {
      type: String,
      required: [true, "Comment content is required"],
      trim: true,
      maxlength: [500, "Comment cannot exceed 500 characters"],
    },
    likes: [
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
commentSchema.virtual("likeCount").get(function () {
  return this.likes?.length || 0;
});

commentSchema.virtual("timeAgo").get(function () {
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

// === toJSON TRANSFORM: Feed-ready ===
commentSchema.set("toJSON", {
  transform: (doc, ret) => {
    // Convert _id to id
    ret.id = ret._id;
    delete ret._id;

    // Hide post ID (not needed in UI)
    delete ret.post;

    return ret;
  },
});

// === INDEXES (Performance) ===
commentSchema.index({ post: 1, createdAt: -1 }); // Latest comments first
commentSchema.index({ author: 1 });
commentSchema.index({ likes: 1 });

const Comment = mongoose.model("Comment", commentSchema);
export default Comment;