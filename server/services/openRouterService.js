import axios from 'axios'

export const getAIResponse = async (messages) => {
  try {
    const lastMessage = messages[messages.length - 1].content

    const response = await axios.post(
      'http://127.0.0.1:11434/api/generate',
      {
        model: 'llama3',
        prompt: lastMessage,
        stream: false
      }
    )

    return response.data.response

  } catch (error) {
    console.error("OLLAMA ERROR:", error.response?.data || error.message)
    throw error
  }
}