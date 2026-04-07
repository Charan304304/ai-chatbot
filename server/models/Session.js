import mongoose from 'mongoose'

const sessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    default: 'New Chat'
  },
  model: {
    type: String,
    default: 'mistralai/mistral-7b-instruct:free'
  }
}, { timestamps: true })

export default mongoose.model('Session', sessionSchema)