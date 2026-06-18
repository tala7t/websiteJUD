import React from 'react';

const ActionProvider = ({ createChatBotMessage, setState, children }) => {

  // دالة مساعدة لمعرفة هل المستخدم يتحدث الإنجليزية بناءً على آخر رسالة له
  const detectLanguage = (prevUtterance) => {
    const text = prevUtterance?.message || "";
    // فحص إذا كان النص يحتوي على حروف إنجليزية
    return /[a-zA-Z]/.test(text);
  };

  // 1. رد القبول والتسجيل
  const handleAdmission = () => {
    setState((prev) => {
      const isEnglish = detectLanguage(prev.messages[prev.messages.length - 1]);
      const messageText = isEnglish
        ? "To register at the university, you must submit your original high school certificate along with a copy of your ID to the Admission and Registration Department. Admission is currently open!"
        : "للتسجيل في الجامعة، يجب تقديم الشهادة الثانوية الأصلية مع صورة الهوية إلى قسم القبول والتسجيل. التقديم متاح حالياً!";
      
      const message = createChatBotMessage(messageText);
      return { ...prev, messages: [...prev.messages, message] };
    });
  };

  // 2. رد الكليات
  const handleFaculties = () => {
    setState((prev) => {
      const isEnglish = detectLanguage(prev.messages[prev.messages.length - 1]);
      const messageText = isEnglish
        ? "The university includes distinguished faculties such as: Engineering & IT, Business Administration, and Medical Sciences."
        : "تضم الجامعة كليات متميزة مثل: الهندسة وتقنية المعلومات، إدارة الأعمال، والعلوم الطبية.";
      
      const message = createChatBotMessage(messageText);
      return { ...prev, messages: [...prev.messages, message] };
    });
  };

  // 3. رد الرسوم والمصاريف
  const handleFees = () => {
    setState((prev) => {
      const isEnglish = detectLanguage(prev.messages[prev.messages.length - 1]);
      const messageText = isEnglish
        ? "Fees vary depending on the selected college and major. You can download the full fees guide from the Financial Affairs page on our website."
        : "تختلف الرسوم بحسب الكلية والتخصص المختار. يمكنك تحميل دليل الرسوم الكامل من صفحة الشؤون المالية على الموقع.";
      
      const message = createChatBotMessage(messageText);
      return { ...prev, messages: [...prev.messages, message] };
    });
  };

  // 4. رد في حال لم يفهم البوت الكلمة
  const handleUnknown = () => {
    setState((prev) => {
      const isEnglish = detectLanguage(prev.messages[prev.messages.length - 1]);
      const messageText = isEnglish
        ? "Sorry, I didn't quite understand your inquiry. Please type one of the following keywords: (admission, faculties, fees)."
        : "عذراً، لم أفهم استفسارك بدقة. يرجى كتابة إحدى الكلمات المفتاحية التالية: (تسجيل، كليات، مصاريف).";
      
      const message = createChatBotMessage(messageText);
      return { ...prev, messages: [...prev.messages, message] };
    });
  };

  return (
    <div>
      {React.Children.map(children, (child) => {
        return React.cloneElement(child, {
          actions: {
            handleAdmission,
            handleFaculties,
            handleFees,
            handleUnknown
          },
        });
      })}
    </div>
  );
};

export default ActionProvider;