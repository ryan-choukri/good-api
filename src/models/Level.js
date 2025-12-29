import mongoose from "mongoose";

const characterSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: "character",
    },
    position: {
      type: String,
      enum: ["left", "right", "center"],
      required: false,
    },
  },
  { _id: false }
);

const locationSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: "location",
    },
    slots: {
      maxCharacters: {
        type: Number,
        required: true,
      },
      positions: [
        {
          type: String,
          enum: ["left", "right", "center"],
        },
      ],
      rules: {
        type: String,
        required: true,
      },
    },
  },
  { _id: false }
);

const cellStateSchema = new mongoose.Schema(
  {
    location: {
      type: String,
      required: true,
    },
    characters: [characterSchema],
  },
  { _id: false }
);

const levelSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
  },
  shortTitle: {
    type: String,
    required: true,
    trim: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  cells: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
  },
  cardsCaracter: [characterSchema],
  cardsPlace: [locationSchema],
  victoryStates: [
    {
      type: Map,
      of: cellStateSchema,
    },
  ],
  isUserCreated: {
    type: Boolean,
    default: false,
  },
  createdBy: {
    type: String,
    required: false,
  },
  difficulty: {
    type: String,
    enum: ["easy", "medium", "hard"],
    default: "medium",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field on save
levelSchema.pre("save", function () {
  this.updatedAt = Date.now();
});

export const Level = mongoose.model("Level", levelSchema);
