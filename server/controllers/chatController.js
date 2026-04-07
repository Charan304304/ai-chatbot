import Message from '../models/Message.js'
import Session from '../models/Session.js'
import { getAIResponse } from '../services/openRouterService.js'

export const getMessages = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.sessionId)
    if (!session || session.userId.toString() !== req.user._id.toString()) {
      res.status(404)
      throw new Error('Session not found')
    }
    const messages = await Message.find({ sessionId: req.params.sessionId }).sort({ createdAt: 1 })
    res.json(messages)
  } catch (error) {
    next(error)
  }
}

export const sendMessage = async (req, res, next) => {
  try {
    const { content } = req.body
    const { sessionId } = req.params

    const session = await Session.findById(sessionId)
    if (!session || session.userId.toString() !== req.user._id.toString()) {
      res.status(404)
      throw new Error('Session not found')
    }

    // Save user message
    const userMessage = await Message.create({ sessionId, role: 'user', content })

    // Get full conversation history for context
    const history = await Message.find({ sessionId }).sort({ createdAt: 1 })
    const formattedHistory = history.map(m => ({ role: m.role, content: m.content }))

    // Call AI
    const aiContent = await getAIResponse(formattedHistory, session.model)

    // Save AI response
    const aiMessage = await Message.create({ sessionId, role: 'assistant', content: aiContent })

    // Auto-title the session after first message
    if (history.length === 1) {
      session.title = content.slice(0, 40)
      await session.save()
    }

    res.json({ userMessage, aiMessage })
  } catch (error) {
    next(error)
  }
}