// Utility function to safely parse JSON responses
export async function safeJsonParse(response: Response) {
  const text = await response.text()
  
  try {
    return JSON.parse(text)
  } catch (error) {
    // If parsing fails, it might be an HTML error page
    if (text.includes('<!DOCTYPE') || text.includes('<html>')) {
      throw new Error('Received HTML response instead of JSON. This usually indicates a server configuration issue or authentication problem.')
    }
    
    // For other parsing errors, provide the original text for debugging
    throw new Error(`Failed to parse JSON response: ${text.substring(0, 200)}...`)
  }
}

// Utility function to handle fetch requests with better error handling
export async function safeFetch(url: string, options?: RequestInit) {
  try {
    const response = await fetch(url, options)
    
    if (!response.ok) {
      const text = await response.text()
      throw new Error(`HTTP ${response.status}: ${text}`)
    }
    
    return response
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to the server. Please check your internet connection.')
    }
    throw error
  }
}