import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@nitj\.ac\.in$/,
        "Please use your university email address",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      // Note: We don't use `select: false` — we remove it in `toJSON` instead
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    profile: {
      bio: {
        type: String,
        maxlength: [250, "Bio must be 250 characters or less"],
      },
      profilePictureUrl: {
        type: String,
        trim: true,
      },
      major: {
        type: String,
        trim: true,
      },
      year: {
        type: Number,
      },
    },
    courses: [
      {
        type: Schema.Types.ObjectId,
        ref: "Course",
      },
    ],
    clubs: [
      {
        type: Schema.Types.ObjectId,
        ref: "Club",
      },
    ],
    friends: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
    versionKey: false, // Remove __v
    toJSON: { virtuals: true }, // Enable virtuals
    toObject: { virtuals: true },
  }
);

// === VIRTUALS ===
userSchema.virtual("friendCount").get(function () {
  return this.friends?.length || 0;
});

userSchema.virtual("courseCount").get(function () {
  return this.courses?.length || 0;
});

userSchema.virtual("clubCount").get(function () {
  return this.clubs?.length || 0;
});

// === toJSON TRANSFORM: Clean output ===
userSchema.set("toJSON", {
  transform: (doc, ret) => {
    // Convert _id to id
    ret.id = ret._id;
    delete ret._id;

    // Remove sensitive data
    delete ret.password;

    // Optional: clean up empty objects
    if (ret.profile && Object.values(ret.profile).every((v) => v == null)) {
      delete ret.profile;
    }

    return ret;
  },
});

// === INDEXES (Optional but recommended) ===
userSchema.index({ "friends.user": 1 });

const User = mongoose.model("User", userSchema);
export default User;