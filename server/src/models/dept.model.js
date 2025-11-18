import mongoose from "mongoose";
const { Schema } = mongoose;

const deptSchema = new Schema(
  {
    deptCode: {
      type: String,
      required: [true, "Department code is required"],
      unique: true,
      trim: true,
      uppercase: true,
      minlength: [2, "Code must be at least 2 characters"],
      maxlength: [10, "Code cannot exceed 10 characters"],
    },
    deptName: {
      type: String,
      required: [true, "Department name is required"],
      trim: true,
      maxlength: [100, "Name too long"],
    },
    hod: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "HOD is required"],
    },
    students: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description too long"],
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
deptSchema.virtual("studentCount").get(function () {
  return this.students?.length || 0;
});

// === toJSON TRANSFORM: Clean & admin-ready ===
deptSchema.set("toJSON", {
  transform: (doc, ret) => {
    // Convert _id to id
    ret.id = ret._id;
    delete ret._id;

    // Remove empty fields
    if (!ret.description) delete ret.description;

    return ret;
  },
});

// === INDEXES (Performance & Search) ===
deptSchema.index({ deptCode: 1 }); // Unique already indexed
deptSchema.index({ deptName: "text" }); // For search
deptSchema.index({ hod: 1 });
deptSchema.index({ students: 1 });

const Dept = mongoose.model("Dept", deptSchema);
export default Dept;