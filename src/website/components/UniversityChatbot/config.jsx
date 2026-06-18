import { createChatBotMessage } from 'react-chatbot-kit';

const config = {
  botName: "مساعد الجامعة الآلي / University Bot",
  initialMessages: [
    createChatBotMessage("مرحباً بك في بوابة الجامعة! 🎓 كيف يمكنني مساعدتك؟ يرجى كتابة (تسجيل، كليات، مصاريف).\n\nWelcome to the University portal! 🎓 How can I help you today? Please type (admission, faculties, fees).")
  ],
  customStyles: {
    botMessageBox: {
      backgroundColor: '#003366', // اللون الكحلي الجامعي
    },
    chatButton: {
      backgroundColor: '#003366',
    },
  },
};

export default config;