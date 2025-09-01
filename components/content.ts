
import React from 'react';

const faqDataEn = [
    {
        question: "What is Tamil?",
        answer: "Tamil is one of the world’s oldest classical languages, with a literary history spanning over two millennia. It is the primary language spoken in Tamil Nadu, India, and is also widely spoken in countries such as Sri Lanka, Singapore, and Malaysia."
    },
    {
        question: "Why learn Tamil online?",
        // FIX: Replaced JSX with React.createElement to be valid in a .ts file
        answer: React.createElement(
            'ul',
            { className: "list-disc list-inside space-y-2" },
            React.createElement('li', null, React.createElement('strong', null, 'Flexibility:'), ' Study at your own pace and convenience.'),
            React.createElement('li', null, React.createElement('strong', null, 'Accessibility:'), ' Learn from anywhere with an internet connection.'),
            React.createElement('li', null, React.createElement('strong', null, 'Interactive Tools:'), ' Use engaging resources, videos, and printable worksheets.')
        )
    },
    {
        question: "How does online Tamil language learning work?",
        // FIX: Replaced JSX with React.createElement to be valid in a .ts file
        answer: React.createElement(
             'ul',
             { className: "list-disc list-inside space-y-2" },
             React.createElement('li', null, 'Interactive lessons with multimedia support.'),
             React.createElement('li', null, 'Printable worksheets for practice.'),
             React.createElement('li', null, 'Activities that build skills in reading, writing, listening, and speaking.'),
             React.createElement('li', null, 'Tailored exercises for different proficiency levels.')
        )
    },
    {
        question: "What are the benefits of learning Tamil online?",
        // FIX: Replaced JSX with React.createElement to be valid in a .ts file
        answer: React.createElement(
             'ul',
             { className: "list-disc list-inside space-y-2" },
             React.createElement('li', null, React.createElement('strong', null, 'Flexibility:'), ' Learn anytime, anywhere.'),
             React.createElement('li', null, React.createElement('strong', null, 'Accessibility:'), ' Access a wide range of study materials and resources.'),
             React.createElement('li', null, React.createElement('strong', null, 'Interactive Learning:'), ' Quizzes, multimedia content, and engaging activities.'),
             React.createElement('li', null, React.createElement('strong', null, 'Progress Tracking:'), ' Monitor your learning milestones.'),
             React.createElement('li', null, React.createElement('strong', null, 'Easy Payments:'), ' Monthly and yearly subscription options available.')
        )
    },
    {
        question: "Is learning Tamil on MyTamilSchool.com suitable for beginners?",
        answer: "Yes. Our courses are designed for all levels, including beginners. Students start with basics such as vocabulary, grammar, and pronunciation, then gradually move on to more advanced lessons as they gain confidence."
    },
    {
        question: "What equipment and software do I need?",
        // FIX: Replaced JSX with React.createElement and React.Fragment to be valid in a .ts file
        answer: React.createElement(
             React.Fragment,
             null,
             React.createElement('p', { className: "mb-2" }, 'At minimum, you’ll need:'),
             React.createElement(
                 'ul',
                 { className: "list-disc list-inside space-y-2" },
                 React.createElement('li', null, 'A computer or tablet with internet access.'),
                 React.createElement('li', null, 'A Tamil keyboard layout or input method for typing practice.'),
                 React.createElement('li', null, 'Some courses may recommend apps or software for interactive activities.')
             )
        )
    },
    {
        question: "How do I stay motivated while learning Tamil online?",
        answer: "Take advantage of weekly lessons and progress-tracking features. Build Tamil into your daily routine. Practice regularly with Tamil movies, songs, and books. Even if your child is enrolled in a local Tamil school, My Tamil School helps them reinforce skills interactively and improve conversational ability, reading comprehension, and academic proficiency."
    },
];

const faqDataTa = [
    {
        question: "தமிழ் என்றால் என்ன?",
        answer: "தமிழ் உலகின் மிகப் பழமையான செம்மொழிகளில் ஒன்று. இரண்டாயிரம் ஆண்டுகளுக்கும் மேலான இலக்கிய பாரம்பரியம் கொண்டது. இது முதன்மையாக இந்தியாவின் தமிழ்நாட்டில் பேசப்படுகிறது. மேலும் இலங்கை, சிங்கப்பூர், மலேசியா போன்ற நாடுகளிலும் பரவலாக பேசப்படுகிறது."
    },
    {
        question: "ஏன் ஆன்லைனில் தமிழ் கற்க வேண்டும்?",
        // FIX: Replaced JSX with React.createElement to be valid in a .ts file
        answer: React.createElement(
            'ul',
            { className: "list-disc list-inside space-y-2" },
            React.createElement('li', null, React.createElement('strong', null, 'வசதி:'), ' உங்கள் நேரத்துக்கு ஏற்ப படிக்கலாம்.'),
            React.createElement('li', null, React.createElement('strong', null, 'அணுகல் எளிது:'), ' எங்கிருந்தும் இணையத்தின் மூலம் கற்கலாம்.'),
            React.createElement('li', null, React.createElement('strong', null, 'உற்சாகமான கற்றல்:'), ' வீடியோக்கள், பயிற்சிகள், பிரிண்ட்டபிள் worksheet-கள் போன்ற கருவிகள் கிடைக்கும்.')
        )
    },
    {
        question: "ஆன்லைன் தமிழ் கற்றல் எப்படி செயல்படுகிறது?",
        // FIX: Replaced JSX with React.createElement to be valid in a .ts file
        answer: React.createElement(
             'ul',
             { className: "list-disc list-inside space-y-2" },
             React.createElement('li', null, 'பல்மீடியா (multimedia) ஆதரவு கொண்ட பாடங்கள்.'),
             React.createElement('li', null, 'அச்சிடக்கூடிய worksheet-கள்.'),
             React.createElement('li', null, 'படித்தல், எழுதுதல், கேட்பது, பேசுதல் ஆகிய நான்கு திறன்களுக்கான பயிற்சிகள்.'),
             React.createElement('li', null, 'மாணவர்களின் திறனுக்கு ஏற்ப தனிப்பயன் செயல்பாடுகள்.')
        )
    },
    {
        question: "ஆன்லைன் தமிழ் கற்கும் நன்மைகள் என்ன?",
        // FIX: Replaced JSX with React.createElement to be valid in a .ts file
        answer: React.createElement(
             'ul',
             { className: "list-disc list-inside space-y-2" },
             React.createElement('li', null, React.createElement('strong', null, 'வசதி:'), ' எப்போது வேண்டுமானாலும், எங்கிருந்தாலும் கற்கலாம்.'),
             React.createElement('li', null, React.createElement('strong', null, 'அணுகல் எளிது:'), ' பரந்தளவிலான கற்றல் வளங்களை அணுகலாம்.'),
             React.createElement('li', null, React.createElement('strong', null, 'உற்சாகமான கற்றல்:'), ' வினாடி வினா, வீடியோக்கள், செயல்பாடுகள்.'),
             React.createElement('li', null, React.createElement('strong', null, 'முன்னேற்றம் கண்காணிப்பு:'), ' நீங்கள் எவ்வளவு முன்னேறுகிறீர்கள் என்பதை பார்க்கலாம்.'),
             React.createElement('li', null, React.createElement('strong', null, 'எளிய கட்டணம்:'), ' மாதந்தோறும் அல்லது ஆண்டுதோறும் சந்தா கட்டணம் செலுத்தலாம்.')
        )
    },
    {
        question: "MyTamilSchool.com இல் தொடக்கநிலை மாணவர்கள் கற்க முடியுமா?",
        answer: "மிகவும் முடியும். எங்கள் பாடத்திட்டம் அனைத்து நிலை மாணவர்களுக்கும் பொருந்தும். தொடக்கநிலை மாணவர்கள் சொற்கள், இலக்கணம், உச்சரிப்பு போன்ற அடிப்படைப் பாடங்களிலிருந்து தொடங்குவார்கள். பின்னர் படிப்படியாக மேம்பட்ட பாடங்களுக்குச் செல்லலாம்."
    },
    {
        question: "என்னென்ன சாதனங்கள் அல்லது மென்பொருட்கள் தேவை?",
        // FIX: Replaced JSX with React.createElement and React.Fragment to be valid in a .ts file
        answer: React.createElement(
             React.Fragment,
             null,
             React.createElement('p', { className: "mb-2" }, 'குறைந்தபட்சமாக உங்களுக்கு தேவை:'),
             React.createElement(
                 'ul',
                 { className: "list-disc list-inside space-y-2" },
                 React.createElement('li', null, 'இணைய இணைப்பு கொண்ட கணினி அல்லது டேப்லெட்.'),
                 React.createElement('li', null, 'தமிழ் எழுதுவதற்கான தமிழ் விசைப்பலகை (keyboard layout) அல்லது input method.'),
                 React.createElement('li', null, 'சில பாடங்களுக்கு குறிப்பிட்ட app-கள் அல்லது மென்பொருட்கள் தேவைப்படலாம்.')
             )
        )
    },
    {
        question: "ஆன்லைனில் தமிழ் கற்கும்போது உற்சாகமாக இருக்க என்ன செய்யலாம்?",
        answer: "வாரந்தோறும் வழங்கப்படும் பாடங்களைப் பயன்படுத்தி உங்கள் முன்னேற்றத்தை கண்காணிக்கவும். தினசரி பழக்கத்தில் தமிழை சேர்த்துக் கொள்ளுங்கள். தமிழ் திரைப்படங்கள், பாடல்கள், புத்தகங்கள் போன்றவற்றின் மூலம் பழகுங்கள். உங்கள் குழந்தை ஏற்கனவே உள்ளூர் தமிழ் பள்ளியில் படித்தாலும், My Tamil School மூலமாக அவர்கள் உரையாடல் திறன், வாசிப்பு திறன் மற்றும் கல்வி முன்னேற்றத்தை மேலும் மேம்படுத்திக்கொள்ளலாம்."
    },
];

export const content = {
    en: {
        // Nav
        navHome: 'Home',
        navAbout: 'About',
        navFeatures: 'Features',
        navTestimonials: 'Testimonials',
        navFaq: 'FAQ',
        navContact: 'Contact',
        enrollNow: 'Enroll Now',

        // Hero
        heroTitle: 'Learning Tamil Made Easy',
        heroSubtitle1: 'Learn the Tamil language',
        heroSubtitle2: 'with modern technology',
        heroDescription: 'Learn Tamil from anywhere in the world. Experienced teachers, modern learning methods, and certification.',
        heroBtnPrimary: 'Enroll Now',
        heroBtnSecondary: 'Learn More',

        // About
        aboutTitle: 'About Us',
        aboutDescription: 'MyTamilSchool is an educational institution dedicated to spreading the Tamil language throughout the world.',
        aboutMissionTitle: 'Our Mission',
        aboutMissionText: 'To bring the richness and beauty of the Tamil language to the next generation. To provide the best education by combining traditional learning methods with modern technology.',
        aboutVisionTitle: 'Our Vision',
        aboutVisionText: 'To create Tamil speakers all over the world. To preserve and develop Tamil culture and language.',
        aboutStudents: 'Students',
        aboutTeachers: 'Teachers',
        aboutCountries: 'Countries',

        // Features
        featuresTitle: 'Our Features',
        featuresDescription: 'Modern features that make learning Tamil easier.',
        feature1Title: 'Modern Learning Method',
        feature1Desc: 'Modern Tamil learning methods combined with technology',
        feature2Title: 'Experienced Teachers',
        feature2Desc: 'Qualified teachers with expertise in the Tamil language',
        feature3Title: 'Certification',
        feature3Desc: 'Recognized Tamil language certifications',
        feature4Title: 'Online Classes',
        feature4Desc: 'Online facility to learn from anywhere in the world',
        feature5Title: 'Tamil Culture',
        feature5Desc: 'Learn the culture along with the Tamil language',
        feature6Title: 'Interactive Learning',
        feature6Desc: 'Learning with games and activities',
        featureAlert: '🚧 This feature is not yet implemented. You can ask for it in your next request! 🚀',

        // Testimonials
        testimonialsTitle: 'Student Testimonials',
        testimonialsDescription: 'What our students are saying.',
        testimonials: [
            { name: "Arun Kumar", role: "Student", content: "Learning Tamil at this school changed my life. The teachers are very kind.", rating: 5 },
            { name: "Priya Raj", role: "Parent", content: "My child is very happy learning Tamil here. Excellent teaching method.", rating: 5 },
            { name: "Rajesh Murugan", role: "Alumnus", content: "I realized the beauty of the Tamil language here. I will be grateful for the rest of my life.", rating: 5 }
        ],

        // FAQ
        faqTitle: 'Frequently Asked Questions',
        faqIntro: 'Welcome to our FAQ page dedicated to answering common queries about learning Tamil on My Tamil School—a portal exclusively designed for children in the USA.',
        faqData: faqDataEn,
        faqOutro: '✅ We hope this FAQ has provided helpful insights into learning Tamil online. If you have further questions or need assistance, please contact our support team. Happy Learning! 🌸',

        // Contact
        contactTitle: 'Contact Us',
        contactDescription: 'Start your Tamil learning journey today.',
        contactEmail: 'Email',
        contactFormName: 'Name',
        contactFormNamePlaceholder: 'Enter your name',
        contactFormEmail: 'Email',
        contactFormEmailPlaceholder: 'Enter your email',
        contactFormPhone: 'Phone',
        contactFormPhonePlaceholder: 'Enter your phone number',
        contactFormMessage: 'Message',
        contactFormMessagePlaceholder: 'Enter your message',
        contactFormSubmit: 'Send Message',
        contactAlert: "Redirecting to your email client to send the message.",

        // Footer
        footerBrandSlogan: 'A new generation of Tamil.',
        footerQuickLinks: 'Quick Links',
        footerContact: 'Contact',
        footerRights: 'All Rights Reserved.',

        // Enroll Modal
        enrollModalTitle: 'Join Us',
        enrollModalText: 'Just like a child learns to walk, like learning to ride a bicycle, come to My Tamil School to learn our Tamil language very easily!',
        enrollModalBtn: 'Sign Up Now',

        // Mobile Nav
        mobileNavHome: 'Home',
        mobileNavEnroll: 'Enroll Now',
        mobileNavChat: 'Chat',
        
        // Chat
        chatTitle: 'Chat with AI Assistant',
        chatGreeting: 'Hello! Welcome to My Tamil School. I am your AI assistant. How can I help you?',
        chatSuggestions: ['Tell me about the classes', 'How much does it cost?'],

    },
    ta: {
        // Nav
        navHome: 'முகப்பு',
        navAbout: 'எங்களைப் பற்றி',
        navFeatures: 'சிறப்புகள்',
        navTestimonials: 'கருத்துகள்',
        navFaq: 'கேள்விகள்',
        navContact: 'தொடர்பு',
        enrollNow: 'இப்போதே சேருங்கள்',

        // Hero
        heroTitle: 'தமிழ் கற்றல் எளிதாக',
        heroSubtitle1: 'நவீன தொழில்நுட்பத்துடன்',
        heroSubtitle2: 'தமிழ் மொழியை கற்றுக்கொள்ளுங்கள்',
        heroDescription: 'உலகின் எந்த மூலையில் இருந்தும் தமிழ் மொழியை கற்றுக்கொள்ளுங்கள். அனுபவமிக்க ஆசிரியர்கள், நவீன கற்றல் முறைகள், மற்றும் சான்றிதழ் வழங்கல்.',
        heroBtnPrimary: 'இப்போதே சேருங்கள்',
        heroBtnSecondary: 'மேலும் அறிய',

        // About
        aboutPoints: [
      "Visually appealing",
      "Updated content",
      "Develops cognitive skill",
      "Effective learning",
      "Creates curiosity",
      "Flexible and accessible",
      "Holistic approach in education",
      "Widens knowledge horizon",
      "Improves personality skills",
      "Repeatable and affordable",
      "Self-paced/learner-centered",
      "Collaborative e-learning system"
    ],
        aboutTitle: 'எங்களைப் பற்றி',
        aboutDescription: 'MyTamilSchool தமிழ் மொழியை உலகம் முழுவதும் பரப்புவதற்காக அர்ப்பணிக்கப்பட்ட ஒரு கல்வி நிறுவனம்',
        aboutMissionTitle: 'எங்கள் நோக்கம்',
        aboutMissionText: 'தமிழ் மொழியின் செழுமையையும் அழகையும் அடுத்த தலைமுறைக்கு கொண்டு செல்வது. நவீன தொழில்நுட்பத்துடன் பாரம்பரிய கற்றல் முறைகளை இணைத்து சிறந்த கல்வியை வழங்குவது.',
        aboutVisionTitle: 'எங்கள் பார்வை',
        aboutVisionText: 'உலகம் முழுவதும் தமிழ் மொழி பேசுபவர்களை உருவாக்குவது. தமிழ் கலாச்சாரத்தையும் மொழியையும் பாதுகாத்து வளர்ப்பது.',
        aboutStudents: 'மாணவர்கள்',
        aboutTeachers: 'ஆசிரியர்கள்',
        aboutCountries: 'நாடுகள்',
        
        // Features
        featuresTitle: 'எங்கள் அம்சங்கள்',
        featuresDescription: 'தமிழ் கற்றலை எளிதாக்கும் நவீன அம்சங்கள்',
        feature1Title: "நவீன கற்றல் முறை",
        feature1Desc: "தொழில்நுட்பத்துடன் இணைந்த நவீன தமிழ் கற்றல் முறைகள்",
        feature2Title: "அனுபவமிக்க ஆசிரியர்கள்",
        feature2Desc: "தமிழ் மொழியில் நிபுணத்துவம் பெற்ற தகுதியான ஆசிரியர்கள்",
        feature3Title: "சான்றிதழ் வழங்கல்",
        feature3Desc: "அங்கீகரிக்கப்பட்ட தமிழ் மொழி சான்றிதழ்கள்",
        feature4Title: "ஆன்லைன் வகுப்புகள்",
        feature4Desc: "உலகம் முழுவதும் இருந்து கற்கக்கூடிய ஆன்லைன் வசதி",
        feature5Title: "தமிழ் கலாச்சாரம்",
        feature5Desc: "தமிழ் மொழியுடன் கலாச்சாரத்தையும் கற்றுக்கொள்ளுங்கள்",
        feature6Title: "இன்டராக்டிவ் கற்றல்",
        feature6Desc: "விளையாட்டு மற்றும் செயல்பாடுகளுடன் கூடிய கற்றல்",
        featureAlert: '🚧 இந்த அம்சம் இன்னும் செயல்படுத்தப்படவில்லை. உங்கள் அடுத்த கோரிக்கையில் நீங்கள் அதைக் கேட்கலாம்! 🚀',
        
        // Testimonials
        testimonialsTitle: 'மாணவர் கருத்துகள்',
        testimonialsDescription: 'எங்கள் மாணவர்கள் என்ன சொல்கிறார்கள்',
        testimonials: [
          { name: "அருண் குமார்", role: "மாணவர்", content: "இந்த பள்ளியில் தமிழ் கற்றது என் வாழ்க்கையை மாற்றியது. ஆசிரியர்கள் மிகவும் அன்பானவர்கள்.", rating: 5 },
          { name: "பிரியா ராஜ்", role: "பெற்றோர்", content: "என் குழந்தை இங்கே தமிழ் கற்று மிகவும் மகிழ்ச்சியாக இருக்கிறது. சிறந்த கற்றல் முறை.", rating: 5 },
          { name: "ராஜேஷ் முருகன்", role: "முன்னாள் மாணவர்", content: "தமிழ் மொழியின் அழகை இங்கே தான் உணர்ந்தேன். வாழ்நாள் முழுவதும் நன்றியுடன் இருப்பேன்.", rating: 5 }
        ],

        // FAQ
        faqTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
        faqIntro: 'My Tamil School – அமெரிக்காவில் உள்ள குழந்தைகளுக்காக சிறப்பாக வடிவமைக்கப்பட்ட போர்ட்டல். இங்கு தமிழ் கற்க தொடர்பான அடிக்கடி கேட்கப்படும் கேள்விகளுக்கான பதில்களை வழங்குகிறோம். உங்கள் குழந்தை தொடக்க நிலையில் இருந்தாலும், அல்லது தமிழ் அறிவை மேம்படுத்த நினைத்தாலும், இந்த FAQ வழிகாட்டியாக இருக்கும்.',
        faqData: faqDataTa,
        faqOutro: '✅ இந்த FAQ உங்களுக்கு தமிழ் கற்றலுக்கான பயனுள்ள தகவல்களை வழங்கியிருக்கும் என நம்புகிறோம். மேலும் கேள்விகள் இருந்தால் எங்கள் support குழுவை தொடர்பு கொள்ளுங்கள். இனிய கற்றல் பயணம் வாழ்த்துகள்! 🌸',

        // Contact
        contactTitle: 'எங்களை தொடர்பு கொள்ளுங்கள்',
        contactDescription: 'தமிழ் கற்றல் பயணத்தை இன்றே தொடங்குங்கள்',
        contactEmail: 'மின்னஞ்சல்',
        contactFormName: 'பெயர்',
        contactFormNamePlaceholder: 'உங்கள் பெயரை உள்ளிடுங்கள்',
        contactFormEmail: 'மின்னஞ்சல்',
        contactFormEmailPlaceholder: 'உங்கள் மின்னஞ்சலை உள்ளிடுங்கள்',
        contactFormPhone: 'தொலைபேசி',
        contactFormPhonePlaceholder: 'உங்கள் தொலைபேசி எண்ணை உள்ளிடுங்கள்',
        contactFormMessage: 'செய்தி',
        contactFormMessagePlaceholder: 'உங்கள் செய்தியை உள்ளிடுங்கள்',
        contactFormSubmit: 'செய்தி அனுப்பு',
        contactAlert: "செய்தியை அனுப்ப உங்கள் மின்னஞ்சல் செயலிக்கு திருப்பி விடப்படுகிறது.",

        // Footer
        footerBrandSlogan: 'புத்தம் புதியதொரு தமிழ்த்தலைமுறை.',
        footerQuickLinks: 'விரைவு இணைப்புகள்',
        footerContact: 'தொடர்பு',
        footerRights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',

        // Enroll Modal
        enrollModalTitle: 'எங்களுடன் இணையுங்கள்',
        enrollModalText: 'ஒரு குழந்தை நடக்கக் கற்றுக் கொள்வதைப் போல, ஒரு மிதிவண்டி ஓட்டிப் பழகுவதைப் போல, நம் தமிழ்மொழியை மிக எளிதாகக் கற்றுக் கொள்ள வாருங்கள் என் தமிழ்ப் பள்ளிக்கு!',
        enrollModalBtn: 'இப்போதே பதிவு செய்க',
        
        // Mobile Nav
        mobileNavHome: 'முகப்பு',
        mobileNavEnroll: 'சேருங்கள்',
        mobileNavChat: 'உரையாடல்',

        // Chat
        chatTitle: 'AI உதவியாளருடன் அரட்டை',
        chatGreeting: 'வணக்கம்! My Tamil School-க்கு வரவேற்கிறோம். நான் உங்கள் AI உதவியாளர். உங்களுக்கு எப்படி உதவ முடியும்?',
        chatSuggestions: ['வகுப்புகளைப் பற்றி சொல்லுங்கள்', 'கட்டணம் எவ்வளவு?'],
    }
};
