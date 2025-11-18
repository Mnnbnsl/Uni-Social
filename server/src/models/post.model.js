import mongoose from "mongoose";
const { Schema } = mongoose;

const postSchema = new mongoose.Schema(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // Fast lookup by author
    },
    content: {
      type: String,
      required: true,
      maxlength: [2000, "Post content cannot exceed 2000 characters"],
      trim: true,
    },
    mediaUrl: {
      type: String,
      trim: true,
    },
    mediaType: {
      type: String,
      enum: ["Image", "Video"],
    },
    scope: {
      type: {
        type: String,
        required: true,
        enum: ["Global", "Course", "Club"],
      },
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    comments: [
      {
        type: Schema.Types.ObjectId,
        ref: "Comment",
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false, // Remove __v
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// === VIRTUALS ===
postSchema.virtual("likeCount").get(function () {
  return this.likes?.length || 0;
});

postSchema.virtual("commentCount").get(function () {
  return this.comments?.length || 0;
});

// === toJSON TRANSFORM: Clean & safe output ===
postSchema.set("toJSON", {
  transform: (doc, ret) => {
    // Convert _id to id
    ret.id = ret._id;
    delete ret._id;

    // Remove empty media fields
    if (!ret.mediaUrl) {
      delete ret.mediaUrl;
      delete ret.mediaType;
    }

    // Optional: flatten scope
    if (ret.scope && ret.scope.type) {
      ret.scope = ret.scope.type; // "Global" instead of { type: "Global" }
    }

    return ret;
  },
});

// === INDEXES (Performance) ===
postSchema.index({ "scope.type": 1 }); // For filtering by scope
postSchema.index({ createdAt: -1 }); // For feed sorting
postSchema.index({ likes: 1 }); // For popular posts

const Post = mongoose.model("Post", postSchema);
export default Post;