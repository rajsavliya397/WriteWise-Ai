import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true
    },

    prompt: {
      type: String,
      required: true
    },

    result: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const History = mongoose.model("History", historySchema);

export default History;
