/* ==========================================================================
   AI-901 Prep Hub — 8 Syllabus-Wise Visual Tutorial Modules (EN / HI / GU)
   Includes interactive UI screenshot mockups, diagrams, Python SDK & traps
   ========================================================================== */

window.AI901_TUTORIALS = [
  /* ===================== MODULE 1 ===================== */
  {
    id: "m1",
    domain: 1,
    duration: "12 min",
    shortTitle: {
      en: "AI & ML Basics",
      hi: "AI और ML मूल बातें",
      gu: "AI અને ML મૂળભૂત"
    },
    title: {
      en: "Module 1: AI & Machine Learning Basics",
      hi: "मॉड्यूल 1: AI और मशीन लर्निंग के मूल सिद्धांत",
      gu: "મોડ્યુલ 1: AI અને મશીન લર્નિંગના મૂળભૂત સિદ્ધાંતો"
    },
    summary: {
      en: "Understand what Artificial Intelligence, Machine Learning, and Deep Learning are — and learn the critical difference between Training and Inference.",
      hi: "समझें कि AI, Machine Learning और Deep Learning क्या होते हैं — और Training तथा Inference के बीच का सबसे ज़रूरी अंतर जानें।",
      gu: "સમજો કે AI, Machine Learning અને Deep Learning શું છે — અને Training તથા Inference વચ્ચેનો સૌથી મહત્વનો તફાવત જાણો."
    },
    analogy: {
      en: "Think of Machine Learning like teaching a child to recognize mangoes. You show 1,000 labeled photos (Training). Later, when the child sees a brand-new mango at the market and says 'Mango!' (Inference), they don't re-study all 1,000 photos first.",
      hi: "Machine Learning को ऐसे समझें जैसे किसी बच्चे को आम पहचानना सिखाना। आप 1,000 फ़ोटो दिखाकर सिखाते हैं (Training)। बाद में बाज़ार में नया आम देखकर वह तुरंत 'आम!' बोलता है (Inference) — वह हर बार दोबारा किताब नहीं पढ़ता।",
      gu: "Machine Learning ને એવી રીતે સમજો કે બાળકને કેરી ઓળખતા શીખવવું. તમે 1,000 ફોટા બતાવી શીખવો છો (Training). પછી બજારમાં નવી કેરી જોઈને તે તરત 'કેરી!' કહે છે (Inference) — તે દર વખતે ફરીથી અભ્યાસ નથી કરતું."
    },
    mockupType: "ml-flow",
    sections: [
      {
        heading: {
          en: "1. AI vs Machine Learning vs Deep Learning",
          hi: "1. AI बनाम Machine Learning बनाम Deep Learning",
          gu: "1. AI વિ. Machine Learning વિ. Deep Learning"
        },
        cards: [
          {
            icon: "🧠",
            title: { en: "Artificial Intelligence (AI)", hi: "Artificial Intelligence (AI)", gu: "Artificial Intelligence (AI)" },
            text: {
              en: "The broad field of creating software that mimics human intelligence — reasoning, seeing, listening, and generating content.",
              hi: "ऐसा सॉफ़्टवेयर बनाना जो इंसान की तरह समझ सके, देख सके, सुन सके और नया कंटेंट बना सके।",
              gu: "એવું સોફ્ટવેર બનાવવું જે માણસની જેમ વિચારી, જોઈ, સાંભળી અને નવું કન્ટેન્ટ બનાવી શકે."
            }
          },
          {
            icon: "📈",
            title: { en: "Machine Learning (ML)", hi: "Machine Learning (ML)", gu: "Machine Learning (ML)" },
            text: {
              en: "A subset of AI where computers learn patterns from historical data (features & labels) instead of fixed if-else rules.",
              hi: "AI का हिस्सा जिसमें कंप्यूटर नियम लिखने के बजाय पुराने डेटा (features और labels) से पैटर्न सीखता है।",
              gu: "AI નો ભાગ જેમાં કમ્પ્યુટર નિયમો લખવાને બદલે જૂના ડેટા (features અને labels) માંથી પેટર્ન શીખે છે."
            }
          },
          {
            icon: "🕸️",
            title: { en: "Deep Learning & Neural Nets", hi: "Deep Learning और Neural Nets", gu: "Deep Learning અને Neural Nets" },
            text: {
              en: "Uses multi-layered artificial neural networks to learn complex patterns in images, audio, and language (powers LLMs!).",
              hi: "कई लेयर वाले neural networks का उपयोग करके इमेज, ऑडियो और भाषा के जटिल पैटर्न सीखता है (LLMs इसी पर चलते हैं)।",
              gu: "અનેક લેયરવાળા neural networks થી ઇમેજ, ઓડિયો અને ભાષાની જટિલ પેટર્ન શીખે છે (LLMs આના પર ચાલે છે)."
            }
          }
        ]
      },
      {
        heading: {
          en: "2. Three Types of Machine Learning",
          hi: "2. मशीन लर्निंग के 3 प्रकार",
          gu: "2. મશીન લર્નિંગના 3 પ્રકાર"
        },
        table: {
          headers: {
            en: ["Type", "How It Learns", "Classic Example"],
            hi: ["प्रकार", "कैसे सीखता है", "आसान उदाहरण"],
            gu: ["પ્રકાર", "કેવી રીતે શીખે છે", "સરળ ઉદાહરણ"]
          },
          rows: [
            {
              en: ["Supervised: Regression", "Labeled data → predicts a continuous number", "Predict house price or tomorrow's temperature"],
              hi: ["Supervised: Regression", "लेबल वाले डेटा से संख्या (number) का अनुमान", "घर की कीमत या कल का तापमान बताना"],
              gu: ["Supervised: Regression", "લેબલવાળા ડેટામાંથી સંખ્યાની આગાહી", "ઘરની કિંમત અથવા આવતીકાલનું તાપમાન"]
            },
            {
              en: ["Supervised: Classification", "Labeled data → predicts a category/class", "Spam vs Not Spam email, Fraud vs Safe"],
              hi: ["Supervised: Classification", "लेबल वाले डेटा से श्रेणी (category) पहचानना", "ईमेल स्पैम है या नहीं"],
              gu: ["Supervised: Classification", "લેબલવાળા ડેટામાંથી શ્રેણી (category) ઓળખવી", "ઈમેલ સ્પામ છે કે નહીં"]
            },
            {
              en: ["Unsupervised: Clustering", "Unlabeled data → groups similar items together", "Group shoppers by buying behavior"],
              hi: ["Unsupervised: Clustering", "बिना लेबल के डेटा को समान समूहों में बाँटना", "ग्राहकों को खरीदारी की आदत से बाँटना"],
              gu: ["Unsupervised: Clustering", "લેબલ વગરના ડેટાના સરખા જૂથ બનાવવા", "ગ્રાહકોને ખરીદીની આદત મુજબ જૂથમાં વહેંચવા"]
            },
            {
              en: ["Reinforcement Learning", "Trial & error using rewards and penalties", "Game-playing AI, robotics navigation"],
              hi: ["Reinforcement Learning", "इनाम और दंड (reward/penalty) से सीखना", "रोबोट या गेम खेलने वाला AI"],
              gu: ["Reinforcement Learning", "ઇનામ અને દંડ (reward/penalty) થી શીખવું", "રોબોટ અથવા ગેમ રમતો AI"]
            },
            {
              en: ["Anomaly Detection", "Detects unusual spikes or outliers over time", "Credit card fraud alert, factory sensor glitch"],
              hi: ["Anomaly Detection", "सामान्य से अलग असामान्य डेटा पकड़ना", "क्रेडिट कार्ड फ्रॉड अलर्ट या मशीन की खराबी"],
              gu: ["Anomaly Detection", "સામાન્યથી અલગ અસામાન્ય ઘટના પકડવી", "ક્રેડિટ કાર્ડ ફ્રોડ એલર્ટ અથવા મશીનની ખામી"]
            }
          ]
        }
      }
    ],
    traps: {
      en: [
        "Features = input columns (e.g., room count, city). Label = target answer you want to predict (e.g., house price).",
        "A deployed model handles user requests during the INFERENCE stage — its weights are frozen and it is NOT retrained for every prompt."
      ],
      hi: [
        "Features = इनपुट कॉलम (जैसे कमरों की संख्या)। Label = वह सही उत्तर जिसका अनुमान लगाना है (जैसे घर की कीमत)।",
        "डिप्लॉय किया गया मॉडल यूज़र के सवालों का जवाब INFERENCE चरण में देता है — हर सवाल पर मॉडल दोबारा train नहीं होता।"
      ],
      gu: [
        "Features = ઇનપુટ કોલમ (જેમ કે રૂમની સંખ્યા). Label = જે જવાબની આગાહી કરવી છે (જેમ કે ઘરની કિંમત).",
        "ડિપ્લોય કરેલું મોડલ યુઝરના પ્રશ્નનો જવાબ INFERENCE તબક્કામાં આપે છે — દરેક પ્રશ્ન પર મોડલ ફરી train નથી થતું."
      ]
    }
  },

  /* ===================== MODULE 2 ===================== */
  {
    id: "m2",
    domain: 1,
    duration: "15 min",
    shortTitle: {
      en: "Core AI Workloads",
      hi: "मुख्य AI वर्कलोड",
      gu: "મુખ્ય AI વર્કલોડ"
    },
    title: {
      en: "Module 2: Core AI Workloads & Capabilities",
      hi: "मॉड्यूल 2: मुख्य AI वर्कलोड और क्षमताएँ",
      gu: "મોડ્યુલ 2: મુખ્ય AI વર્કલોડ અને ક્ષમતાઓ"
    },
    summary: {
      en: "On AI-901, many scenario questions describe a business problem and ask: 'Which AI workload should you use?' This module makes choosing instant and accurate.",
      hi: "AI-901 में कई प्रश्न एक समस्या बताकर पूछते हैं: 'कौन-सा AI वर्कलोड चुनेंगे?' यह मॉड्यूल आपको तुरंत सही पहचान सिखाता है।",
      gu: "AI-901 માં ઘણા પ્રશ્નો પરિસ્થિતિ આપીને પૂછે છે: 'કયો AI વર્કલોડ વાપરશો?' આ મોડ્યુલથી તમે તરત સાચો જવાબ ઓળખી શકશો."
    },
    analogy: {
      en: "Think of AI workloads like human senses: Computer Vision = Eyes, Speech AI = Ears & Mouth, NLP = Reading & Understanding language, Information Extraction = Smart Clerk organizing forms, Generative AI = Creative Writer/Artist.",
      hi: "AI वर्कलोड को इंसान की इंद्रियों की तरह समझें: Computer Vision = आँखें, Speech AI = कान और मुँह, NLP = भाषा की समझ, Information Extraction = फ़ॉर्म भरने वाला स्मार्ट क्लर्क, Generative AI = रचनात्मक लेखक/कलाकार।",
      gu: "AI વર્કલોડને માનવ ઇન્દ્રિયોની જેમ સમજો: Computer Vision = આંખો, Speech AI = કાન અને મોઢું, NLP = ભાષાની સમજ, Information Extraction = ફોર્મ ગોઠવતો સ્માર્ટ ક્લાર્ક, Generative AI = સર્જનાત્મક લેખક/કલાકાર."
    },
    image: {
      src: "assets/workloads-map.jpg",
      caption: {
        en: "The 6 core AI workload families tested in Exam AI-901: Vision, Speech, NLP, Agents, Information Extraction, and Anomaly Detection.",
        hi: "AI-901 में पूछे जाने वाले 6 मुख्य AI वर्कलोड: Vision, Speech, NLP, Agents, Information Extraction और Anomaly Detection.",
        gu: "AI-901 માં પૂછાતા 6 મુખ્ય AI વર્કલોડ: Vision, Speech, NLP, Agents, Information Extraction અને Anomaly Detection."
      }
    },
    sections: [
      {
        heading: {
          en: "1. Vision, Speech & NLP Workload Quick Guide",
          hi: "1. Vision, Speech और NLP वर्कलोड गाइड",
          gu: "1. Vision, Speech અને NLP વર્કલોડ ગાઈડ"
        },
        table: {
          headers: {
            en: ["Scenario Keyword", "Exact Workload / Technique", "Not To Confuse With"],
            hi: ["प्रश्न का कीवर्ड", "सही वर्कलोड / तकनीक", "इससे भ्रमित न हों"],
            gu: ["પ્રશ્નનો કીવર્ડ", "સાચો વર્કલોડ / તકનીક", "આનાથી ગૂંચવાવું નહીં"]
          },
          rows: [
            {
              en: ["Read text in scanned documents/images", "OCR (sub-discipline of Computer Vision)", "Image Generation / Sentiment"],
              hi: ["स्कैन किए गए दस्तावेज़/इमेज से टेक्स्ट पढ़ना", "OCR (Computer Vision का हिस्सा)", "Image Generation / Sentiment"],
              gu: ["સ્કેન કરેલા દસ્તાવેજ/ઇમેજમાંથી ટેક્સ્ટ વાંચવું", "OCR (Computer Vision નો ભાગ)", "Image Generation / Sentiment"]
            },
            {
              en: ["Create NEW product images from text", "Image Generation (Text-to-Image GenAI)", "Image Analysis / Object Detection"],
              hi: ["टेक्स्ट से नई प्रोडक्ट इमेज बनाना", "Image Generation (GenAI)", "Image Analysis / Object Detection"],
              gu: ["ટેક્સ્ટમાંથી નવી પ્રોડક્ટ ઇમેજ બનાવવી", "Image Generation (GenAI)", "Image Analysis / Object Detection"]
            },
            {
              en: ["Find mentions of people, orgs, locations", "Named Entity Recognition (NER)", "Key Phrase Extraction"],
              hi: ["व्यक्ति, संस्था, स्थान के नाम निकालना", "Named Entity Recognition (NER)", "Key Phrase Extraction"],
              gu: ["વ્યક્તિ, સંસ્થા, સ્થળના નામ શોધવા", "Named Entity Recognition (NER)", "Key Phrase Extraction"]
            },
            {
              en: ["Check positive, negative, neutral tone", "Sentiment Analysis", "Summarization / NER"],
              hi: ["सकारात्मक, नकारात्मक या तटस्थ भाव जानना", "Sentiment Analysis", "Summarization / NER"],
              gu: ["હકારાત્મક, નકારાત્મક કે તટસ્થ ભાવ જાણવો", "Sentiment Analysis", "Summarization / NER"]
            },
            {
              en: ["Draft marketing emails from a short prompt", "Generative AI (content creation)", "Text Classification (labels only)"],
              hi: ["संक्षिप्त विवरण से मार्केटिंग ईमेल ड्राफ्ट करना", "Generative AI (नया कंटेंट बनाना)", "Text Classification"],
              gu: ["ટૂંકા વર્ણન પરથી માર્કેટિંગ ઈમેલ બનાવવો", "Generative AI (નવું કન્ટેન્ટ)", "Text Classification"]
            },
            {
              en: ["Convert written notice to spoken phone audio", "Speech Synthesis (Text-to-Speech / TTS)", "Speech Recognition (STT)"],
              hi: ["लिखित संदेश को प्राकृतिक आवाज़ में बदलना", "Speech Synthesis (Text-to-Speech)", "Speech Recognition (STT)"],
              gu: ["લેખિત સંદેશને કુદરતી અવાજમાં બદલવો", "Speech Synthesis (Text-to-Speech)", "Speech Recognition (STT)"]
            },
            {
              en: ["Convert audio voicemail to written text", "Transcription / Speech Recognition (STT)", "OCR (visual only)"],
              hi: ["वॉइसमेल ऑडियो को लिखित टेक्स्ट में बदलना", "Transcription / Speech Recognition (STT)", "OCR (सिर्फ़ इमेज के लिए)"],
              gu: ["વોઇસમેલ ઓડિયોને લેખિત ટેક્સ્ટમાં બદલવો", "Transcription / Speech Recognition (STT)", "OCR (ફક્ત ઇમેજ માટે)"]
            }
          ]
        }
      }
    ],
    traps: {
      en: [
        "OCR goes IMAGE → TEXT. Image Generation goes TEXT → NEW IMAGE. Don't flip them!",
        "Text Classification ONLY puts existing text into labels (e.g., spam/not spam). Generative AI CREATES brand-new text, code, or images.",
        "NER finds specific named categories (Person, Organization, Location). Key Phrase Extraction grabs general important words/topics."
      ],
      hi: [
        "OCR = इमेज → टेक्स्ट। Image Generation = टेक्स्ट → नई इमेज। उल्टा न समझें!",
        "Text Classification केवल पुराने टेक्स्ट को श्रेणी देता है। Generative AI बिल्कुल नया कंटेंट बनाता है।",
        "NER खास नाम (व्यक्ति, कंपनी, शहर) पहचानता है, जबकि Key Phrase Extraction केवल मुख्य शब्द चुनता है।"
      ],
      gu: [
        "OCR = ઇમેજ → ટેક્સ્ટ. Image Generation = ટેક્સ્ટ → નવી ઇમેજ. ઊલટું ન સમજશો!",
        "Text Classification ફક્ત જૂના ટેક્સ્ટને લેબલ આપે છે. Generative AI એકદમ નવું કન્ટેન્ટ બનાવે છે.",
        "NER ખાસ નામ (વ્યક્તિ, સંસ્થા, શહેર) ઓળખે છે, જ્યારે Key Phrase Extraction ફક્ત મુખ્ય શબ્દો કાઢે છે."
      ]
    }
  },

  /* ===================== MODULE 3 ===================== */
  {
    id: "m3",
    domain: 1,
    duration: "16 min",
    shortTitle: {
      en: "GenAI, LLMs & RAG",
      hi: "GenAI, LLM और RAG",
      gu: "GenAI, LLM અને RAG"
    },
    title: {
      en: "Module 3: Generative AI, LLMs, Parameters & RAG",
      hi: "मॉड्यूल 3: जनरेटिव AI, LLM, पैरामीटर और RAG",
      gu: "મોડ્યુલ 3: જનરેટિવ AI, LLM, પેરામીટર અને RAG"
    },
    summary: {
      en: "Learn how Large Language Models actually generate answers (token-by-token probability), what Temperature and Max Completion Tokens control, and how RAG grounds responses.",
      hi: "जानें कि LLM वास्तव में जवाब कैसे बनाते हैं (एक-एक टोकन की संभावना), Temperature और Max Completion Tokens क्या कंट्रोल करते हैं, और RAG कैसे सटीक उत्तर देता है।",
      gu: "જાણો કે LLM ખરેખર જવાબ કેવી રીતે બનાવે છે (એક-એક ટોકનની સંભાવના), Temperature અને Max Completion Tokens શું નિયંત્રિત કરે છે, અને RAG કેવી રીતે સાચા જવાબ આપે છે."
    },
    analogy: {
      en: "An LLM is like super-smart autocomplete — it predicts the next token based on patterns learned during training. It does NOT copy-paste documents from a hidden folder. RAG gives it an open textbook right before it answers!",
      hi: "LLM एक बेहद स्मार्ट ऑटो-कम्प्लीट जैसा है — यह पिछले पैटर्न देखकर अगला सबसे सही शब्द (token) अनुमान लगाता है। यह किसी डेटाबेस से जवाब कॉपी-पेस्ट नहीं करता। RAG इसे जवाब देने से पहले एक खुली किताब (reference) देता है!",
      gu: "LLM એક અત્યંત સ્માર્ટ ઓટો-કમ્પ્લીટ જેવું છે — તે શીખેલી પેટર્નના આધારે આગળનો શબ્દ (token) અનુમાનિત કરે છે. તે કોઈ ડેટાબેઝમાંથી કોપી-પેસ્ટ નથી કરતું. RAG તેને જવાબ પહેલાં ખુલ્લી ચોપડી (સંદર્ભ) આપે છે!"
    },
    mockupType: "playground-sim",
    sections: [
      {
        heading: {
          en: "1. Key LLM Building Blocks",
          hi: "1. LLM के मुख्य हिस्से",
          gu: "1. LLM ના મુખ્ય ભાગો"
        },
        cards: [
          {
            icon: "🧩",
            title: { en: "Tokens", hi: "टोकन (Tokens)", gu: "ટોકન (Tokens)" },
            text: {
              en: "Text is split into small pieces (words or sub-words). Pricing and rate limits (TPM = Tokens Per Minute) are measured in tokens.",
              hi: "टेक्स्ट को छोटे टुकड़ों (शब्द या उप-शब्द) में तोड़ा जाता है। लागत और स्पीड सीमा (TPM) टोकन में गिनी जाती है।",
              gu: "ટેક્સ્ટને નાના ટુકડાઓમાં (શબ્દ કે ઉપ-શબ્દ) વહેંચવામાં આવે છે. ખર્ચ અને લિમિટ (TPM) ટોકનમાં મપાય છે."
            }
          },
          {
            icon: "🧭",
            title: { en: "Embeddings", hi: "एम्बेडिंग्स (Embeddings)", gu: "એમ્બેડિંગ્સ (Embeddings)" },
            text: {
              en: "Numbers (vectors) representing the meaning of text so AI can find semantically similar documents during search.",
              hi: "टेक्स्ट के अर्थ को संख्याओं (vectors) में बदलना, जिससे समान अर्थ वाले दस्तावेज़ आसानी से मिल सकें।",
              gu: "ટેક્સ્ટના અર્થને સંખ્યાઓ (vectors) માં ફેરવવું, જેથી સમાન અર્થવાળા દસ્તાવેજો ઝડપથી મળે."
            }
          },
          {
            icon: "📚",
            title: { en: "RAG (Retrieval-Augmented Gen)", hi: "RAG (सही डेटा जोड़ना)", gu: "RAG (સાચો ડેટા જોડવો)" },
            text: {
              en: "Retrieves trusted company docs (e.g., via Foundry IQ / Azure AI Search) and puts them inside the prompt to reduce hallucinations.",
              hi: "कंपनी के असली डॉक्यूमेंट्स ढूँढकर प्रॉम्प्ट में जोड़ता है, जिससे गलत जवाब (hallucinations) कम हों।",
              gu: "કંપનીના અસલ દસ્તાવેજો શોધીને પ્રોમ્પ્ટમાં ઉમેરે છે, જેથી ખોટા જવાબો (hallucinations) ઓછા થાય."
            }
          }
        ]
      },
      {
        heading: {
          en: "2. Runtime Parameters You Must Know",
          hi: "2. सबसे ज़रूरी रनटाइम पैरामीटर",
          gu: "2. સૌથી મહત્વના રનટાઈમ પેરામીટર"
        },
        table: {
          headers: {
            en: ["Parameter", "What It Controls", "Exam Keyword"],
            hi: ["पैरामीटर", "क्या नियंत्रित करता है", "परीक्षा कीवर्ड"],
            gu: ["પેરામીટર", "શું નિયંત્રિત કરે છે", "પરીક્ષા કીવર્ડ"]
          },
          rows: [
            {
              en: ["Temperature", "Randomness / creativity (0 = predictable, 1+ = creative)", "Inference runtime (NOT set before deploy)"],
              hi: ["Temperature", "रचनात्मकता/यादृच्छिकता (0 = स्थिर, 1+ = रचनात्मक)", "डिप्लॉय के बाद runtime पर सेट"],
              gu: ["Temperature", "સર્જનાત્મકતા (0 = સ્થિર, 1+ = સર્જનાત્મક)", "ડિપ્લોય પછી runtime પર સેટ"]
            },
            {
              en: ["Top P", "Probability mass sampling diversity (alternative to temp)", "Diversity — does NOT cap cost/length"],
              hi: ["Top P", "संभावना आधारित विविधता (Temperature का विकल्प)", "लंबाई या खर्च सीमा नहीं है"],
              gu: ["Top P", "સંભાવના આધારિત વિવિધતા", "લંબાઈ કે ખર્ચ મર્યાદા નથી"]
            },
            {
              en: ["Max Completion Tokens", "Hard cap on output response length", "Minimize COST & keep defined LENGTH"],
              hi: ["Max Completion Tokens", "आउटपुट उत्तर की अधिकतम लंबाई की सीमा", "लागत (COST) और लंबाई कम करना"],
              gu: ["Max Completion Tokens", "જવાબની મહત્તમ લંબાઈની મર્યાદા", "ખર્ચ (COST) અને લંબાઈ ઘટાડવી"]
            },
            {
              en: ["TPM (Tokens Per Minute)", "Infrastructure rate limit / throughput quota", "Platform limit — NOT set by prompts!"],
              hi: ["TPM (Tokens Per Minute)", "API की स्पीड / थ्रूपुट सीमा", "प्लेटफ़ॉर्म सीमा — प्रॉम्प्ट से नहीं बदलती"],
              gu: ["TPM (Tokens Per Minute)", "API ની સ્પીડ / થ્રુપુટ મર્યાદા", "પ્લેટફોર્મ મર્યાદા — પ્રોમ્પ્ટથી ન બદલાય"]
            }
          ]
        }
      }
    ],
    traps: {
      en: [
        "Generating a response occurs during INFERENCE by predicting the next token — it does NOT copy stored training documents.",
        "Want to minimize cost and limit reply length? Always choose Max Completion Tokens (NOT Temperature or Top P).",
        "Temperature is a RUNTIME inference parameter sent with requests — NOT configured before deploying a model."
      ],
      hi: [
        "उत्तर देना INFERENCE चरण में अगला टोकन प्रिडिक्ट करके होता है — मॉडल ट्रेनिंग दस्तावेज़ कॉपी नहीं करता।",
        "खर्च कम करने और उत्तर छोटा रखने के लिए हमेशा Max Completion Tokens चुनें (Temperature या Top P नहीं)।",
        "Temperature को मॉडल डिप्लॉय करने के बाद रिक्वेस्ट के समय सेट किया जाता है।"
      ],
      gu: [
        "જવાબ આપવો INFERENCE તબક્કામાં આગલું ટોકન પ્રિડિક્ટ કરીને થાય છે — મોડલ દસ્તાવેજો કોપી નથી કરતું.",
        "ખર્ચ ઘટાડવા અને જવાબ ટૂંકો રાખવા હંમેશા Max Completion Tokens પસંદ કરો (Temperature કે Top P નહીં).",
        "Temperature એ રનટાઈમ પેરામીટર છે — ડિપ્લોય કર્યા પછી રિક્વેસ્ટ સાથે અપાય છે."
      ]
    }
  },

  /* ===================== MODULE 4 ===================== */
  {
    id: "m4",
    domain: 1,
    duration: "14 min",
    shortTitle: {
      en: "Responsible AI",
      hi: "Responsible AI",
      gu: "Responsible AI"
    },
    title: {
      en: "Module 4: Microsoft's 6 Responsible AI Principles",
      hi: "मॉड्यूल 4: Microsoft के 6 Responsible AI सिद्धांत",
      gu: "મોડ્યુલ 4: Microsoft ના 6 Responsible AI સિદ્ધાંતો"
    },
    summary: {
      en: "Guaranteed 4–8 questions on every AI-901 exam! Learn the exact keywords that separate Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, and Accountability.",
      hi: "हर AI-901 परीक्षा में 4–8 प्रश्न पक्के! इन 6 सिद्धांतों के सटीक कीवर्ड याद कर लें ताकि एक भी अंक न कटे।",
      gu: "દરેક AI-901 પરીક્ષામાં 4–8 પ્રશ્નો પાક્કા! આ 6 સિદ્ધાંતોના ચોક્કસ કીવર્ડ યાદ રાખી લો."
    },
    analogy: {
      en: "Think of launching a self-driving car: Fairness = stops safely for everyone equally; Reliability = tested in rain & fog; Privacy = dashcam data encrypted; Inclusiveness = wheelchair & voice support; Transparency = tells passengers how autopilot works; Accountability = human driver stays legally responsible.",
      hi: "इसे एक सेल्फ-ड्राइविंग कार की तरह सोचें: Fairness = सबके लिए बराबर सुरक्षा; Reliability = बारिश/धुंध में भी टेस्टिंग; Privacy = डेटा एन्क्रिप्शन; Inclusiveness = दिव्यांगों व हर भाषा के लिए सुविधा; Transparency = यात्री को स्पष्ट जानकारी; Accountability = मानव चालक/टीम जिम्मेदार।",
      gu: "સેલ્ફ-ડ્રાઇવિંગ કારની જેમ વિચારો: Fairness = બધા માટે સમાન સુરક્ષા; Reliability = વરસાદ/ધુમ્મસમાં પણ ટેસ્ટિંગ; Privacy = ડેટા એન્ક્રિપ્શન; Inclusiveness = દરેક ભાષા અને દિવ્યાંગ માટે સુલભ; Transparency = મુસાફરને સ્પષ્ટ માહિતી; Accountability = માનવ નિરીક્ષક જવાબદાર."
    },
    mockupType: "rai-pillars",
    sections: [],
    traps: {
      en: [
        "Fairness ≠ 'every user gets the exact same output' and ≠ 'just improve overall accuracy'. Fairness means evaluating & reducing bias across demographic groups!",
        "Accountability = Human-in-the-loop oversight. Simply publishing the names of the engineers is Transparency, NOT Accountability.",
        "Deploying to production does NOT end monitoring — continuous monitoring is required to catch drift, bias, and safety failures."
      ],
      hi: [
        "Fairness का मतलब 'सबको एक जैसा उत्तर देना' या 'सिर्फ़ overall accuracy बढ़ाना' नहीं है। इसका मतलब हर समूह के लिए पक्षपात हटाना है!",
        "Accountability = Human-in-the-loop (मानव समीक्षा और जिम्मेदारी)। सिर्फ़ इंजीनियरों के नाम बताना Transparency है।",
        "प्रोडक्शन में डिप्लॉय करने के बाद भी लगातार निगरानी (monitoring) ज़रूरी है।"
      ],
      gu: [
        "Fairness નો અર્થ 'બધાને એકસરખો જવાબ આપવો' કે 'ફક્ત overall accuracy વધારવી' નથી. તેનો અર્થ દરેક જૂથમાં પક્ષપાત દૂર કરવો છે!",
        "Accountability = Human-in-the-loop (માનવ દેખરેખ અને જવાબદારી). ફક્ત એન્જિનિયરોના નામ જણાવવા એ Transparency છે.",
        "પ્રોડક્શનમાં ડિપ્લોય કર્યા પછી પણ સતત મોનિટરિંગ જરૂરી છે."
      ]
    }
  },

  /* ===================== MODULE 5 ===================== */
  {
    id: "m5",
    domain: 2,
    duration: "16 min",
    shortTitle: {
      en: "Foundry & Deploy",
      hi: "Foundry और डिप्लॉय",
      gu: "Foundry અને ડિપ્લોય"
    },
    title: {
      en: "Module 5: Microsoft Foundry Portal & Model Deployment",
      hi: "मॉड्यूल 5: Microsoft Foundry पोर्टल और मॉडल डिप्लॉयमेंट",
      gu: "મોડ્યુલ 5: Microsoft Foundry પોર્ટલ અને મોડલ ડિપ્લોયમેન્ટ"
    },
    summary: {
      en: "Domain 2 is 55–60% of the exam! Master how Microsoft Foundry organizes resources and projects, how to deploy a model from the catalog, and the exact Python connection URL & deployment name rule.",
      hi: "डोमेन 2 परीक्षा का 55–60% है! सीखें कि Microsoft Foundry कैसे काम करता है, मॉडल कैसे डिप्लॉय होता है और Python कोड में कौन-सा नाम कहाँ जाता है।",
      gu: "ડોમેન 2 પરીક્ષાનો 55–60% હિસ્સો છે! શીખો કે Microsoft Foundry કેવી રીતે કામ કરે છે, મોડલ કેવી રીતે ડિપ્લોય થાય છે અને Python કોડમાં કયું નામ ક્યાં આવે છે."
    },
    analogy: {
      en: "Think of a Foundry Resource like a restaurant building (its street address = base_url). Your Foundry Project is your team's kitchen workspace. A Model Deployment (`my-mini-gpt`) is the specific chef you hired to serve orders from that address!",
      hi: "Foundry Resource को एक रेस्टोरेंट बिल्डिंग समझें (उसका पता = base_url)। Foundry Project आपकी टीम की रसोई है। Model Deployment (`my-mini-gpt`) वह ख़ास शेफ़ है जिसे आपका ऐप ऑर्डर भेजता है!",
      gu: "Foundry Resource ને એક રેસ્ટોરન્ટ બિલ્ડિંગ સમજો (તેનું સરનામું = base_url). Foundry Project તમારી ટીમનું રસોડું છે. Model Deployment (`my-mini-gpt`) એ ખાસ શેફ છે જેને તમારી એપ ઓર્ડર મોકલે છે!"
    },
    mockupType: "foundry-portal",
    sections: [
      {
        heading: {
          en: "1. Connecting to a Deployed Model in Python",
          hi: "1. Python से डिप्लॉय किए गए मॉडल से जुड़ना",
          gu: "1. Python થી ડિપ્લોય કરેલા મોડલ સાથે જોડાવું"
        },
        code: {
          title: "Python — OpenAI Client for Microsoft Foundry / Azure OpenAI",
          text: `<span class="code-comment"># Suppose Project = "project1", Resource = "resource1"</span>
<span class="code-comment"># Base Model = "gpt-4.1-mini", Deployment Name = "my-mini-gpt"</span>
<span class="code-key">from</span> openai <span class="code-key">import</span> OpenAI

client = <span class="code-fn">OpenAI</span>(
    api_key=<span class="code-str">"YOUR_API_KEY"</span>,
<span class="code-hl">    base_url=<span class="code-str">"https://resource1.openai.azure.com/openai/v1/"</span>  <span class="code-comment"># ← RESOURCE name!</span></span>
)

response = client.responses.<span class="code-fn">create</span>(
<span class="code-hl">    model=<span class="code-str">"my-mini-gpt"</span>,   <span class="code-comment"># ← DEPLOYMENT name, NOT gpt-4.1-mini!</span></span>
    input=<span class="code-str">"Explain cloud AI in one sentence."</span>
)`
        }
      },
      {
        heading: {
          en: "2. What an App Needs to Call a Deployed Model",
          hi: "2. ऐप से मॉडल कॉल करने के लिए ज़रूरी चीज़ें",
          gu: "2. એપથી મોડલ કોલ કરવા માટે જરૂરી વસ્તુઓ"
        },
        cards: [
          {
            icon: "🔗",
            title: { en: "1. Model Endpoint URL", hi: "1. मॉडल एंडपॉइंट URL", gu: "1. મોડલ એન્ડપોઇન્ટ URL" },
            text: {
              en: "Where to send HTTP/SDK requests (NOT the playground URL, NOT the project display name).",
              hi: "HTTP/SDK रिक्वेस्ट भेजने का पता (Playground या प्रोजेक्ट का नाम नहीं)।",
              gu: "HTTP/SDK રિક્વેસ્ટ મોકલવાનું સરનામું (Playground કે પ્રોજેક્ટનું નામ નહીં)."
            }
          },
          {
            icon: "🔑",
            title: { en: "2. Authentication Credentials", hi: "2. ऑथेंटिकेशन क्रेडेंशियल", gu: "2. ઓથેન્ટિકેશન ક્રેડેન્શિયલ" },
            text: {
              en: "API key, bearer token, or Microsoft Entra ID managed identity proving your app is authorized.",
              hi: "API key, टोकन या Microsoft Entra ID जो साबित करे कि ऐप को अनुमति है।",
              gu: "API key, ટોકન અથવા Microsoft Entra ID જે સાબિત કરે કે એપને મંજૂરી છે."
            }
          },
          {
            icon: "🧪",
            title: { en: "3. Code + Testing Tools", hi: "3. कोड + टेस्टिंग टूल्स", gu: "3. કોડ + ટેસ્ટિંગ ટૂલ્સ" },
            text: {
              en: "After deployment, you can test interactively in Foundry Playground AND call via Python/C# SDK.",
              hi: "डिप्लॉय करने के बाद आप Foundry Playground और Python/C# SDK दोनों से टेस्ट कर सकते हैं।",
              gu: "ડિપ્લોય કર્યા પછી તમે Foundry Playground અને Python/C# SDK બંનેથી ટેસ્ટ કરી શકો છો."
            }
          }
        ]
      }
    ],
    traps: {
      en: [
        "In `base_url`, put the Azure OpenAI RESOURCE name (NOT project name or base model name).",
        "In `model=`, put your custom DEPLOYMENT name (`my-mini-gpt`), NOT the generic base model name (`gpt-4.1-mini`).",
        "In the Foundry Model Catalog, you do NOT have to fine-tune or retrain a model before deploying it — BUT you MUST deploy a model before testing it in the playground."
      ],
      hi: [
        "`base_url` में Azure OpenAI RESOURCE का नाम डालें (प्रोजेक्ट का नाम नहीं)।",
        "`model=` में अपना कस्टम DEPLOYMENT name डालें (जैसे `my-mini-gpt`), बेस मॉडल का नाम नहीं।",
        "मॉडल डिप्लॉय से पहले fine-tune करना ज़रूरी नहीं है — लेकिन Playground में टेस्ट करने से पहले डिप्लॉय करना ज़रूरी है।"
      ],
      gu: [
        "`base_url` માં Azure OpenAI RESOURCE નું નામ મૂકો (પ્રોજેક્ટનું નામ નહીં).",
        "`model=` માં તમારું કસ્ટમ DEPLOYMENT name મૂકો (જેમ કે `my-mini-gpt`), બેઝ મોડલનું નામ નહીં.",
        "મોડલ ડિપ્લોય પહેલાં fine-tune જરૂરી નથી — પરંતુ Playground માં ટેસ્ટ કરતા પહેલાં ડિપ્લોય કરવું જરૂરી છે."
      ]
    }
  },

  /* ===================== MODULE 6 ===================== */
  {
    id: "m6",
    domain: 2,
    duration: "14 min",
    shortTitle: {
      en: "Agents & tool_choice",
      hi: "एजेंट्स और टूल कॉल",
      gu: "એજન્ટ્સ અને ટૂલ કોલ"
    },
    title: {
      en: "Module 6: AI Agents, System Instructions & tool_choice",
      hi: "मॉड्यूल 6: AI एजेंट्स, सिस्टम निर्देश और tool_choice",
      gu: "મોડ્યુલ 6: AI એજન્ટ્સ, સિસ્ટમ સૂચનાઓ અને tool_choice"
    },
    summary: {
      en: "Learn how Microsoft Foundry Agent Service uses an LLM as a 'brain' to choose actions, how System Prompts shape role & rules, and the exact difference between auto, none, and required.",
      hi: "सीखें कि AI एजेंट LLM को 'दिमाग' की तरह उपयोग करके काम कैसे करते हैं, System Prompt क्या तय करता है और tool_choice (auto/none/required) का सही अर्थ क्या है।",
      gu: "શીખો કે AI એજન્ટ LLM ને 'મગજ' ની જેમ વાપરીને કામ કેવી રીતે કરે છે, System Prompt શું નક્કી કરે છે અને tool_choice (auto/none/required) નો સાચો અર્થ શું છે."
    },
    analogy: {
      en: "A normal chatbot only talks. An AI Agent is like a smart office assistant with a phone, calculator, and database access — you give it job instructions (System Prompt) and tell it whether using tools is optional (`auto`), forbidden (`none`), or mandatory (`required`).",
      hi: "सामान्य चैटबॉट सिर्फ़ बात करता है। AI एजेंट एक स्मार्ट असिस्टेंट है जिसके पास टूल्स (फ़ोन, कैलकुलेटर, API) हैं। आप उसे काम के नियम (System Prompt) देते हैं और तय करते हैं कि टूल चलाना वैकल्पिक (`auto`), बंद (`none`), या अनिवार्य (`required`) है।",
      gu: "સામાન્ય ચેટબોટ ફક્ત વાત કરે છે. AI એજન્ટ એક સ્માર્ટ આસિસ્ટન્ટ છે જેની પાસે ટૂલ્સ (API, કેલ્ક્યુલેટર) છે. તમે તેને કામના નિયમો (System Prompt) આપો છો અને નક્કી કરો છો કે ટૂલ વાપરવું મરજિયાત (`auto`), બંધ (`none`), કે ફરજિયાત (`required`) છે."
    },
    image: {
      src: "assets/agent-flow.jpg",
      caption: {
        en: "Agentic workflow: User prompt → LLM reasoning core (guided by System Instructions) → Bounded tools (Azure Functions, Search, Code) → Actionable response.",
        hi: "एजेंट वर्कफ़्लो: यूज़र प्रॉम्प्ट → LLM दिमाग (System Instructions के अनुसार) → टूल्स (Azure Functions, Search, Code) → अंतिम उत्तर।",
        gu: "એજન્ટ વર્કફ્લો: યુઝર પ્રોમ્પ્ટ → LLM મગજ (System Instructions મુજબ) → ટૂલ્સ (Azure Functions, Search, Code) → અંતિમ જવાબ."
      }
    },
    mockupType: "tool-choice-sim",
    sections: [
      {
        heading: {
          en: "1. What System Prompts DO vs DO NOT Do",
          hi: "1. System Prompt क्या करता है और क्या नहीं",
          gu: "1. System Prompt શું કરે છે અને શું નથી કરતું"
        },
        table: {
          headers: {
            en: ["Statement", "True / False", "Why"],
            hi: ["कथन", "सही / गलत", "क्यों"],
            gu: ["વિધાન", "સાચું / ખોટું", "શા માટે"]
          },
          rows: [
            {
              en: ["Defines agent's role, persona & behavior", "YES ✓", "Core job of system instructions"],
              hi: ["एजेंट की भूमिका और व्यवहार तय करता है", "हाँ ✓", "यही सिस्टम प्रॉम्प्ट का मुख्य काम है"],
              gu: ["એજન્ટની ભૂમિકા અને વર્તન નક્કી કરે છે", "હા ✓", "આ જ સિસ્ટમ પ્રોમ્પ્ટનું મુખ્ય કામ છે"]
            },
            {
              en: ["Defines constraints / limits on responses", "YES ✓", "Tone, format, topic boundaries"],
              hi: ["उत्तर की सीमाएँ / नियम तय करता है", "हाँ ✓", "टोन, फॉर्मेट और विषय की सीमा"],
              gu: ["જવાબની મર્યાદાઓ / નિયમો નક્કી કરે છે", "હા ✓", "ટોન, ફોર્મેટ અને વિષયની મર્યાદા"]
            },
            {
              en: ["Can securely authorize or authenticate users", "NO ✗", "Use IAM / OAuth / Entra ID — never text prompts!"],
              hi: ["यूज़र को सुरक्षित रूप से ऑथराइज़ कर सकता है", "नहीं ✗", "इसके लिए IAM / Entra ID लगता है, प्रॉम्प्ट नहीं"],
              gu: ["યુઝરને સુરક્ષિત રીતે ઓથોરાઇઝ કરી શકે છે", "ના ✗", "આ માટે IAM / Entra ID વપરાય, પ્રોમ્પ્ટ નહીં"]
            },
            {
              en: ["Reduces TPM (Tokens Per Minute) allocation", "NO ✗", "TPM is a backend infrastructure rate limit"],
              hi: ["TPM (Tokens Per Minute) घटा सकता है", "नहीं ✗", "TPM सर्वर/डिप्लॉयमेंट स्तर की सीमा है"],
              gu: ["TPM (Tokens Per Minute) ઘટાડી શકે છે", "ના ✗", "TPM એ સર્વર/ડિપ્લોયમેન્ટ લેવલની લિમિટ છે"]
            }
          ]
        }
      }
    ],
    traps: {
      en: [
        "Exam question: 'Ensure Agent1 ALWAYS calls an Azure Function' → set `tool_choice = \"required\"`.",
        "System prompts guide behavior and constraints — they do NOT select the model, region, TPM, or authorize users."
      ],
      hi: [
        "परीक्षा प्रश्न: 'Agent1 हर बार Azure Function कॉल करे' → `tool_choice = \"required\"` सेट करें।",
        "System prompt व्यवहार तय करता है — यह मॉडल, रीजन, TPM या यूज़र ऑथराइज़ेशन नहीं करता।"
      ],
      gu: [
        "પરીક્ષા પ્રશ્ન: 'Agent1 હંમેશા Azure Function કોલ કરે' → `tool_choice = \"required\"` સેટ કરો.",
        "System prompt વર્તન નક્કી કરે છે — તે મોડલ, રીજન, TPM કે યુઝર ઓથોરાઇઝેશન નથી કરતું."
      ]
    }
  },

  /* ===================== MODULE 7 ===================== */
  {
    id: "m7",
    domain: 2,
    duration: "15 min",
    shortTitle: {
      en: "Speech & Voice Live",
      hi: "स्पीच और Voice Live",
      gu: "સ્પીચ અને Voice Live"
    },
    title: {
      en: "Module 7: Azure Speech SDK & Voice Live API",
      hi: "मॉड्यूल 7: Azure Speech SDK और Voice Live API",
      gu: "મોડ્યુલ 7: Azure Speech SDK અને Voice Live API"
    },
    summary: {
      en: "Master the 4 Azure Speech SDK classes tested in Python code questions (`SpeechConfig`, `AudioConfig`, `AudioOutputConfig`, `SpeechSynthesizer`) plus the unified Voice Live API.",
      hi: "Python कोड प्रश्नों में आने वाली Azure Speech SDK की 4 मुख्य क्लासेस और Voice Live API को पूरी तरह समझें।",
      gu: "Python કોડ પ્રશ્નોમાં આવતા Azure Speech SDK ના 4 મુખ્ય ક્લાસ અને Voice Live API ને પૂરી રીતે સમજો."
    },
    analogy: {
      en: "Imagine calling Azure Speech on a phone: `SpeechConfig` is your SIM card/connection key & region. `AudioConfig` is your microphone (input). `AudioOutputConfig` is your speaker/recorder (output file). And `Voice Live API` is an all-in-one live human translator who listens, thinks, AND replies!",
      hi: "Azure Speech को फ़ोन कॉल की तरह समझें: `SpeechConfig` = आपका SIM कार्ड/कनेक्शन (key व region)। `AudioConfig` = माइक (इनपुट)। `AudioOutputConfig` = स्पीकर या रिकॉर्डर (आउटपुट फ़ाइल)। और `Voice Live API` = ऑल-इन-वन स्मार्ट असिस्टेंट जो सुनता है, सोचता है और बोलता है!",
      gu: "Azure Speech ને ફોન કોલની જેમ સમજો: `SpeechConfig` = તમારું SIM કાર્ડ/કનેક્શન (key અને region). `AudioConfig` = માઇક (ઇનપુટ). `AudioOutputConfig` = સ્પીકર કે રેકોર્ડર (આઉટપુટ ફાઇલ). અને `Voice Live API` = ઓલ-ઇન-વન સ્માર્ટ આસિસ્ટન્ટ જે સાંભળે, વિચારે અને બોલે છે!"
    },
    mockupType: "speech-flow",
    sections: [
      {
        heading: {
          en: "1. Speech-to-Text (STT) — Listen for a Spoken Command",
          hi: "1. Speech-to-Text (STT) — बोली हुई कमांड सुनना",
          gu: "1. Speech-to-Text (STT) — બોલેલી કમાન્ડ સાંભળવી"
        },
        code: {
          title: "Python — SpeechRecognizer (Single Short Utterance)",
          text: `<span class="code-key">import</span> azure.cognitiveservices.speech <span class="code-key">as</span> speechsdk

<span class="code-comment"># 1. Connection setup (key + region)</span>
<span class="code-hl">speech_config = speechsdk.<span class="code-fn">SpeechConfig</span>(subscription=key, region=region)</span>

<span class="code-comment"># 2. Create recognizer & capture ONE spoken command (up to 15s)</span>
recognizer = speechsdk.<span class="code-fn">SpeechRecognizer</span>(speech_config=speech_config)
<span class="code-hl">result = recognizer.<span class="code-fn">recognize_once</span>()</span>
print(result.text)`
        }
      },
      {
        heading: {
          en: "2. Text-to-Speech (TTS) — Save Spoken Audio to File",
          hi: "2. Text-to-Speech (TTS) — आवाज़ को फ़ाइल में सेव करना",
          gu: "2. Text-to-Speech (TTS) — અવાજને ફાઇલમાં સેવ કરવો"
        },
        code: {
          title: "Python — SpeechSynthesizer + AudioOutputConfig",
          text: `<span class="code-key">import</span> azure.cognitiveservices.speech <span class="code-key">as</span> speechsdk

speech_config = speechsdk.<span class="code-fn">SpeechConfig</span>(subscription=key, region=region)
<span class="code-comment"># Route synthesized audio directly into output.wav</span>
<span class="code-hl">audio_config = speechsdk.audio.<span class="code-fn">AudioOutputConfig</span>(filename=<span class="code-str">"output.wav"</span>)</span>

synthesizer = speechsdk.<span class="code-fn">SpeechSynthesizer</span>(
    speech_config=speech_config,
    audio_config=audio_config
)
synthesizer.<span class="code-fn">speak_text_async</span>(<span class="code-str">"Your order has shipped!"</span>)`
        }
      }
    ],
    traps: {
      en: [
        "Service connection setup = `SpeechConfig` (NOT `AudioConfig` or `SpeechSynthesizer`).",
        "Saving TTS to a WAV file = `AudioOutputConfig(filename=\"output.wav\")`.",
        "Voice Live API does NOT return only transcribed text, and does NOT force you to wire separate STT + LLM + TTS services — it combines all three in ONE conversational experience."
      ],
      hi: [
        "कनेक्शन सेटअप के लिए `SpeechConfig` (न कि `AudioConfig` या `SpeechSynthesizer`)।",
        "TTS ऑडियो को WAV फ़ाइल में सेव करने के लिए `AudioOutputConfig(filename=\"output.wav\")`।",
        "Voice Live API केवल टेक्स्ट नहीं लौटाता — यह STT + LLM Reasoning + TTS तीनों को एक ही सेवा में जोड़ता है।"
      ],
      gu: [
        "કનેક્શન સેટઅપ માટે `SpeechConfig` (નહીં કે `AudioConfig` કે `SpeechSynthesizer`).",
        "TTS ઓડિયોને WAV ફાઇલમાં સેવ કરવા `AudioOutputConfig(filename=\"output.wav\")`.",
        "Voice Live API ફક્ત ટેક્સ્ટ નથી આપતું — તે STT + LLM Reasoning + TTS ત્રણેયને એક જ સેવામાં જોડે છે."
      ]
    }
  },

  /* ===================== MODULE 8 ===================== */
  {
    id: "m8",
    domain: 2,
    duration: "18 min",
    shortTitle: {
      en: "Vision & Content Extract",
      hi: "विज़न और एक्सट्रैक्शन",
      gu: "વિઝન અને એક્સટ્રેક્શન"
    },
    title: {
      en: "Module 8: Vision Responses API & Azure Content Understanding",
      hi: "मॉड्यूल 8: विज़न Responses API और Azure Content Understanding",
      gu: "મોડ્યુલ 8: વિઝન Responses API અને Azure Content Understanding"
    },
    summary: {
      en: "One of the MOST heavily tested areas in AI-901! Learn how to send images to multimodal models using the OpenAI Responses API and how to extract structured JSON from invoices & voicemails with Content Understanding.",
      hi: "AI-901 में सबसे ज़्यादा पूछे जाने वाला टॉपिक! सीखें कि OpenAI Responses API में इमेज कैसे भेजते हैं और Content Understanding से इनवॉइस/वॉइसमेल का JSON डेटा कैसे निकालते हैं।",
      gu: "AI-901 માં સૌથી વધુ પૂછાતો ટોપિક! શીખો કે OpenAI Responses API માં ઇમેજ કેવી રીતે મોકલાય છે અને Content Understanding થી ઇન્વોઇસ/વોઇસમેલનો JSON ડેટા કેવી રીતે કઢાય છે."
    },
    analogy: {
      en: "OCR only reads letters off a receipt like a photocopier. Azure Content Understanding is like an accountant who reads the receipt, matches every number to your Schema (Vendor, Tax, Total, Line Items), and hands you neat structured JSON!",
      hi: "OCR केवल रसीद के अक्षर पढ़ता है। Azure Content Understanding एक अकाउंटेंट की तरह रसीद पढ़कर आपके Schema के अनुसार (Vendor, Tax, Total) साफ़ JSON डेटा देता है!",
      gu: "OCR ફક્ત રસીદના અક્ષરો વાંચે છે. Azure Content Understanding એક એકાઉન્ટન્ટની જેમ રસીદ વાંચીને તમારા Schema મુજબ (Vendor, Tax, Total) સુઘડ JSON ડેટા આપે છે!"
    },
    image: {
      src: "assets/multimodal-extract.jpg",
      caption: {
        en: "Azure Content Understanding processes 4 modalities — Documents, Images, Audio, and Video — into clean, schema-driven structured JSON.",
        hi: "Azure Content Understanding 4 प्रकार के डेटा — Document, Image, Audio और Video — को व्यवस्थित JSON में बदलता है।",
        gu: "Azure Content Understanding 4 પ્રકારના ડેટા — Document, Image, Audio અને Video — ને સુઘડ JSON માં ફેરવે છે."
      }
    },
    mockupType: "content-studio",
    sections: [
      {
        heading: {
          en: "1. Sending Text + Image with OpenAI Responses API",
          hi: "1. OpenAI Responses API में टेक्स्ट + इमेज भेजना",
          gu: "1. OpenAI Responses API માં ટેક્સ્ટ + ઇમેજ મોકલવી"
        },
        code: {
          title: "Python — Single User Message (Fastest Response Time!)",
          text: `response = client.responses.<span class="code-fn">create</span>(
    model=os.getenv(<span class="code-str">"MODEL1"</span>),
    input=[
        {
            <span class="code-str">"role"</span>: <span class="code-str">"user"</span>,   <span class="code-comment"># ← ONE user message = lowest latency!</span>
            <span class="code-str">"content"</span>: [
<span class="code-hl">                {<span class="code-str">"type"</span>: <span class="code-str">"input_text"</span>, <span class="code-str">"text"</span>: <span class="code-str">"What is in this image?"</span>},</span>
<span class="code-hl">                {<span class="code-str">"type"</span>: <span class="code-str">"input_image"</span>, <span class="code-str">"image_url"</span>: image_url}</span>
            ]
        }
    ]
)
print(response.output_text)
<span class="code-comment"># image_url can be:</span>
<span class="code-comment"># 1) Public URL: "https://example.com/photo.jpg"</span>
<span class="code-comment"># 2) Base64 Data URL: "data:image/jpeg;base64,&lt;binary_image_data&gt;"</span>`
        }
      },
      {
        heading: {
          en: "2. Azure Content Understanding — Async LRO Pattern",
          hi: "2. Azure Content Understanding — Asynchronous कोड पैटर्न",
          gu: "2. Azure Content Understanding — Asynchronous કોડ પેટર્ન"
        },
        code: {
          title: "Python — begin_analyze() + poller.result()",
          text: `<span class="code-comment"># Content Understanding runs ASYNCHRONOUSLY (Long-Running Operation)</span>
<span class="code-hl">poller = client.<span class="code-fn">begin_analyze</span>(</span>
    analyzer_id=<span class="code-str">"invoice"</span>,
    input_url=url
)

<span class="code-comment"># Wait until complete AND return the structured JSON result:</span>
<span class="code-hl">result = poller.<span class="code-fn">result</span>()</span>  <span class="code-comment"># ← NOT get_results(), NOT status, NOT wait()!</span>`
        }
      }
    ],
    traps: {
      en: [
        "Local file paths like `C:\\images\\photo.jpg` or `file:///...` FAIL because the cloud model can't read your laptop! Use a public HTTPS URL or `data:image/jpeg;base64,...`.",
        "Always use `input_text` and `input_image` inside a single `user` message (NOT `input_url` or `output_image`).",
        "To use Content Understanding, provision a **Microsoft Foundry resource**. It analyzes Documents, Images, Audio & Video (NOT PDF-only) and returns **JSON** asynchronously via `poller.result()`."
      ],
      hi: [
        "`C:\\images\\photo.jpg` या `file:///...` काम नहीं करते! पब्लिक HTTPS URL या `data:image/jpeg;base64,...` ही भेजें।",
        "हमेशा एक ही `user` मैसेज में `input_text` और `input_image` का प्रयोग करें (`input_url` नहीं)।",
        "Content Understanding के लिए **Microsoft Foundry resource** बनाएँ। यह चारों प्रकार (Doc, Image, Audio, Video) को प्रोसेस करके `poller.result()` से **JSON** लौटाता है।"
      ],
      gu: [
        "`C:\\images\\photo.jpg` કે `file:///...` કામ નહીં કરે! પબ્લિક HTTPS URL અથવા `data:image/jpeg;base64,...` જ વાપરો.",
        "હંમેશા એક જ `user` મેસેજમાં `input_text` અને `input_image` વાપરો (`input_url` નહીં).",
        "Content Understanding માટે **Microsoft Foundry resource** બનાવો. તે ચારેય પ્રકાર (Doc, Image, Audio, Video) પ્રોસેસ કરીને `poller.result()` થી **JSON** આપે છે."
      ]
    }
  }
];
