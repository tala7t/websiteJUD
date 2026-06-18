import React from 'react';

const MessageParser = ({ children, actions }) => {
  const parse = (message) => {
    const lowerCaseMessage = message.trim().toLowerCase();

    // 1. شروط التسجيل والقبول
    if (
      lowerCaseMessage.includes('تسجيل') || lowerCaseMessage.includes('قبول') || 
      lowerCaseMessage.includes('قدم') || lowerCaseMessage.includes('التقديم') ||
      lowerCaseMessage.includes('admission') || lowerCaseMessage.includes('register')
    ) {
      actions.handleAdmission();
    } 
    
    // 2. الكليات والتخصصات والأقسام
    else if (
      lowerCaseMessage.includes('كلية') || lowerCaseMessage.includes('كليات') || 
      lowerCaseMessage.includes('تخصص') || lowerCaseMessage.includes('الأقسام') || 
      lowerCaseMessage.includes('faculty') || lowerCaseMessage.includes('college') || lowerCaseMessage.includes('major')
    ) {
      if (lowerCaseMessage.includes('صيدلة') || lowerCaseMessage.includes('pharmacy')) {
        actions.handlePharmacyCollege(); 
      } 
      else if (lowerCaseMessage.includes('معلومات') || lowerCaseMessage.includes('برمجة') || lowerCaseMessage.includes('it') || lowerCaseMessage.includes('software')) {
        actions.handleInformationEngineering(); 
      } 
      else if (lowerCaseMessage.includes('مدني') || lowerCaseMessage.includes('civil')) {
        actions.handleCivilEngineering(); 
      } 
      else if (lowerCaseMessage.includes('إدارة') || lowerCaseMessage.includes('اعمال') || lowerCaseMessage.includes('business')) {
        actions.handleBusinessAdministration(); 
      } 
      else if (lowerCaseMessage.includes('عمارة') || lowerCaseMessage.includes('architecture')) {
        actions.handleArchitecturalEngineering(); 
      } 
      else {
        actions.handleFaculties(); 
      }
    } 

    // 3. من نحن والتعريف بالجامعة
    else if (
      lowerCaseMessage.includes('من نحن') || lowerCaseMessage.includes('عن الجامعة') || 
      lowerCaseMessage.includes('about us') || lowerCaseMessage.includes('about university')
    ) {
      actions.handleAboutUs();
    }

    // 4. الرؤية والرسالة والأهداف الاستراتيجية
    else if (
      lowerCaseMessage.includes('رؤية') || lowerCaseMessage.includes('رسالة') || 
      lowerCaseMessage.includes('أهداف') || lowerCaseMessage.includes('vision') || lowerCaseMessage.includes('mission')
    ) {
      actions.handleVisionAndMission();
    }

    // 5. مجلس الجامعة والقيادات والأعضاء
    else if (
      lowerCaseMessage.includes('مجلس') || lowerCaseMessage.includes('رئيس الجامعة') || 
      lowerCaseMessage.includes('العميد') || lowerCaseMessage.includes('عمداء') || 
      lowerCaseMessage.includes('council') || lowerCaseMessage.includes('president') || lowerCaseMessage.includes('dean')
    ) {
      actions.handleUniversityCouncil();
    }

    // 6. خدمات الطلاب والأنشطة والسكن
    else if (
      lowerCaseMessage.includes('خدمات') || lowerCaseMessage.includes('سكن') || 
      lowerCaseMessage.includes('أنشطة') || lowerCaseMessage.includes('services') || lowerCaseMessage.includes('housing')
    ) {
      actions.handleStudentServices();
    }

    // 7. دليل الطالب واللوائح الداخلية حقوق/واجبات
    else if (
      lowerCaseMessage.includes('دليل الطالب') || lowerCaseMessage.includes('كتيب') || 
      lowerCaseMessage.includes('لوائح') || lowerCaseMessage.includes('handbook') || lowerCaseMessage.includes('guide')
    ) {
      actions.handleStudentGuide();
    }

    // 8. البرامج الأكاديمية والخطط الدراسية والمكتبة الرقمية والوظائف الشاغرة والامتحانات
    else if (lowerCaseMessage.includes('برنامج') || lowerCaseMessage.includes('برامج') || lowerCaseMessage.includes('program')) {
      actions.handlePrograms();
    }
    else if (lowerCaseMessage.includes('مكتبة') || lowerCaseMessage.includes('library') || lowerCaseMessage.includes('كتاب')) {
      actions.handleDigitalLibrary();
    }
    else if (lowerCaseMessage.includes('وظيفة') || lowerCaseMessage.includes('وظائف') || lowerCaseMessage.includes('job') || lowerCaseMessage.includes('career')) {
      actions.handleJobPostings();
    }
    else if (lowerCaseMessage.includes('امتحان') || lowerCaseMessage.includes('امتحانات') || lowerCaseMessage.includes('exam')) {
      actions.handleExamInstructions();
    }

    // 9. الرسوم والمصاريف المالية
    else if (
      lowerCaseMessage.includes('مصاريف') || lowerCaseMessage.includes('رسوم') || 
      lowerCaseMessage.includes('تكلفة') || lowerCaseMessage.includes('fees') || lowerCaseMessage.includes('cost')
    ) {
      actions.handleFees();
    } 
    
    // 10. في حال عدم التعرف على الرسالة
    else {
      actions.handleUnknown();
    }
  };

  return (
    <div>
      {React.Children.map(children, (child) => {
        return React.cloneElement(child, {
          parse: parse,
          actions: actions,
        });
      })}
    </div>
  );
};

export default MessageParser;