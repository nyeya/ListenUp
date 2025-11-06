// ==================== AI Chat Service ====================
class AIChatService {
  constructor() {
    this.conversationHistory = [];
    this.userProfile = {
      moodHistory: [],
      sessionCount: 0
    };
    
    this.emotionKeywords = {
      happy: ['happy', 'joy', 'excited', 'great', 'wonderful', 'amazing', 'fantastic', 'cheerful', 'delighted'],
      sad: ['sad', 'depressed', 'down', 'blue', 'unhappy', 'miserable', 'gloomy', 'melancholy'],
      anxious: ['anxious', 'worried', 'nervous', 'stressed', 'panic', 'fear', 'overwhelmed', 'tense'],
      angry: ['angry', 'mad', 'furious', 'irritated', 'frustrated', 'annoyed', 'rage', 'upset'],
      calm: ['calm', 'peaceful', 'relaxed', 'serene', 'tranquil', 'centered', 'balanced'],
      confused: ['confused', 'lost', 'uncertain', 'unclear', 'puzzled', 'bewildered'],
      grateful: ['grateful', 'thankful', 'blessed', 'appreciative', 'fortunate'],
      lonely: ['lonely', 'alone', 'isolated', 'disconnected', 'abandoned']
    };
    
    this.responseTemplates = {
      happy: [
        "That's wonderful to hear! Your positive energy is contagious. What's been bringing you the most joy lately?",
        "I love hearing about your happiness! It sounds like you're in a really good place right now.",
        "Your joy is beautiful! Would you like to explore what's contributing to these positive feelings?"
      ],
      sad: [
        "I hear that you're going through a difficult time. It's okay to feel sad - your feelings are valid. Would you like to talk about what's weighing on your heart?",
        "Thank you for sharing something so personal with me. Sadness can be really heavy to carry. I'm here to listen.",
        "It takes courage to acknowledge when we're struggling. What would feel most supportive for you right now?"
      ],
      anxious: [
        "Anxiety can feel overwhelming. Let's take this one step at a time. Would you like to try a quick breathing exercise together?",
        "I understand that anxious feelings can be really intense. You're not alone in this. What's been triggering these feelings lately?",
        "It sounds like your mind might be racing right now. Sometimes it helps to ground ourselves in the present moment."
      ],
      angry: [
        "It sounds like something has really upset you. Anger often comes from feeling hurt or frustrated. Would you like to tell me more?",
        "Your anger is telling you something important. It's okay to feel this way. What boundary might have been crossed?",
        "I can sense your frustration. Sometimes anger is our way of protecting ourselves. What do you need right now?"
      ],
      calm: [
        "It's beautiful to hear that you're feeling peaceful. What's helping you maintain this sense of calm?",
        "That sounds like a wonderful state to be in. How can we help you carry this feeling throughout your day?",
        "Inner peace is such a gift. Would you like to explore what practices help you find this calm?"
      ],
      confused: [
        "Feeling uncertain can be uncomfortable. It's okay not to have all the answers. What's the main thing that's puzzling you?",
        "Confusion often means we're processing something complex. Let's break this down together.",
        "It's normal to feel lost sometimes. What would help bring some clarity to your situation?"
      ],
      grateful: [
        "Gratitude is such a powerful emotion. It's wonderful that you're recognizing the good in your life.",
        "Your appreciation for life's gifts is beautiful. How does practicing gratitude change how you feel?",
        "Thank you for sharing your gratitude with me. What small thing brought you joy today?"
      ],
      lonely: [
        "Loneliness can feel so heavy. Please know that you're not truly alone - I'm here with you right now.",
        "I hear how isolated you're feeling. That must be really difficult. What's one small step you could take to reach out?",
        "Feeling disconnected is one of the hardest human experiences. You matter, and your feelings matter."
      ]
    };

    this.supportiveResponses = [
      "I'm here to listen and support you through whatever you're experiencing.",
      "Your feelings are completely valid. Thank you for trusting me with them.",
      "It sounds like you're dealing with a lot right now. How can I best support you?",
      "You're showing real strength by reaching out and talking about this."
    ];

    this.copingTips = {
      anxious: 'Remember: You can handle whatever comes your way, one breath at a time.',
      sad: 'It\'s okay to not be okay. Healing isn\'t linear, and you\'re doing the best you can.',
      angry: 'Your anger is information. What is it trying to tell you about your needs?',
      lonely: 'You are worthy of connection and love, starting with the connection you have with yourself.',
      confused: 'Not knowing is uncomfortable, but it\'s also the beginning of discovery.',
      happy: 'Joy shared is joy doubled. Your happiness can inspire others too.',
      grateful: 'Gratitude turns what we have into enough, and more.',
      calm: 'This peace you feel is always available to you, even in difficult moments.'
    };

    this.suggestions = {
      happy: ['Share your joy', 'Practice gratitude', 'Celebrate this moment'],
      sad: ['Try journaling', 'Reach out to a friend', 'Practice self-compassion'],
      anxious: ['Try breathing exercises', 'Go for a walk', 'Practice mindfulness'],
      angry: ['Take deep breaths', 'Exercise', 'Talk to someone'],
      calm: ['Maintain this peace', 'Practice meditation', 'Enjoy the moment'],
      confused: ['Break down the problem', 'Ask for help', 'Take time to reflect'],
      grateful: ['Write in gratitude journal', 'Share appreciation', 'Practice mindfulness'],
      lonely: ['Reach out to someone', 'Join a community', 'Practice self-care']
    };
  }

  detectEmotion(message) {
    const lowerMessage = message.toLowerCase();
    
    for (const [emotion, keywords] of Object.entries(this.emotionKeywords)) {
      if (keywords.some(keyword => lowerMessage.includes(keyword))) {
        return emotion;
      }
    }
    
    return 'neutral';
  }

  generateResponse(userMessage) {
    const emotion = this.detectEmotion(userMessage);
    
    this.conversationHistory.push({ message: userMessage, emotion, timestamp: new Date() });
    this.userProfile.sessionCount++;
    this.userProfile.moodHistory.push({ emotion, timestamp: new Date() });

    const templates = this.responseTemplates[emotion];
    const response = templates 
      ? templates[Math.floor(Math.random() * templates.length)]
      : this.supportiveResponses[Math.floor(Math.random() * this.supportiveResponses.length)];

    return {
      text: response,
      emotion,
      suggestions: this.suggestions[emotion] || ['Take care of yourself', 'Be kind to yourself', 'You matter'],
      copingTip: this.copingTips[emotion] || 'Be gentle with yourself. You\'re doing better than you think.'
    };
  }
}

export default new AIChatService();
