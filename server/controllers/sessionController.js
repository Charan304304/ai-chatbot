import Session from '../models/Session.js'
import Message from '../models/Message.js'

export const getSessions = async (req, res, next) => {
  try {
    const sessions = await Session.find({ userId: req.user._id }).sort({ updatedAt: -1 })
    res.json(sessions)
  } catch (error) {
    next(error)
  }
}

export const createSession = async (req, res, next) => {
  try {
    const { title, model } = req.body
    const session = await Session.create({
      userId: req.user._id,
      title: title || 'New Chat',
      model: model || 'mistralai/mistral-7b-instruct:free'
    })
    res.status(201).json(session)
  } catch (error) {
    next(error)
  }
}

export const deleteSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id)
    if (!session || session.userId.toString() !== req.user._id.toString()) {
      res.status(404)
      throw new Error('Session not found')
    }
    await Message.deleteMany({ sessionId: req.params.id })
    await session.deleteOne()
    res.json({ message: 'Session deleted' })
  } catch (error) {
    next(error)
  }
}

export const renameSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id)
    if (!session || session.userId.toString() !== req.user._id.toString()) {
      res.status(404)
      throw new Error('Session not found')
    }
    session.title = req.body.title || session.title
    await session.save()
    res.json(session)
  } catch (error) {
    next(error)
  }
}