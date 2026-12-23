/* ==========================================================================
   AI-901 Prep Hub — 48 Original Syllabus-Aligned Practice Questions
   Formats: single, multi, matrix (Yes/No), code, match (Drag-Drop)
   Languages: English (en), Hindi (hi), Gujarati (gu)
   Modeled on official AI-901 Study Guide & all concepts from attached sample
   ========================================================================== */

window.AI901_QUESTIONS = [
  // Q1: SpeechConfig
  {
    id: 1, domain: 2, type: "single",
    q: {
      en: "You are building a Python app with the Azure Speech SDK for real-time voice conversations. Which class configures the connection (key, region, or token) to the Azure Speech service?",
      hi: "आप Azure Speech SDK के साथ Python ऐप बना रहे हैं। Azure Speech सर्विस से कनेक्शन (key, region, token) सेट करने के लिए किस क्लास का उपयोग करेंगे?",
      gu: "તમે Azure Speech SDK સાથે Python એપ બનાવી રહ્યા છો. Azure Speech સેવા સાથે કનેક્શન (key, region, token) સેટ કરવા કયા ક્લાસનો ઉપયોગ કરશો?"
    },
    options: [
      { en: "AudioOutputConfig", hi: "AudioOutputConfig", gu: "AudioOutputConfig" },
      { en: "SpeechSynthesizer", hi: "SpeechSynthesizer", gu: "SpeechSynthesizer" },
      { en: "AudioConfig", hi: "AudioConfig", gu: "AudioConfig" },
      { en: "SpeechConfig", hi: "SpeechConfig", gu: "SpeechConfig" }
    ],
    answer: 3,
    exp: {
      en: "SpeechConfig directly sets up the subscription key, region, or authorization token needed to connect to Azure Speech. AudioConfig handles input audio, AudioOutputConfig handles output audio routing, and SpeechSynthesizer performs Text-to-Speech.",
      hi: "SpeechConfig सीधे Azure Speech से जुड़ने के लिए key, region या token सेट करता है। AudioConfig इनपुट के लिए, AudioOutputConfig आउटपुट के लिए और SpeechSynthesizer Text-to-Speech के लिए है।",
      gu: "SpeechConfig સીધું Azure Speech સાથે જોડાવા key, region કે token સેટ કરે છે. AudioConfig ઇનપુટ માટે, AudioOutputConfig આઉટપુટ માટે અને SpeechSynthesizer Text-to-Speech માટે છે."
    }
  },
  // Q2: Responses API image format
  {
    id: 2, domain: 2, type: "single",
    q: {
      en: "When calling the OpenAI Responses API with a vision-enabled model, which option lets you embed an image directly inside the request payload?",
      hi: "OpenAI Responses API और vision-enabled मॉडल का उपयोग करते समय, रिक्वेस्ट के अंदर सीधे इमेज भेजने का सही तरीका क्या है?",
      gu: "OpenAI Responses API અને vision-enabled મોડલ વાપરતી વખતે, રિક્વેસ્ટમાં સીધી ઇમેજ મોકલવાની સાચી રીત કઈ છે?"
    },
    options: [
      { en: "A base64-encoded image data string", hi: "base64-encoded इमेज डेटा स्ट्रिंग", gu: "base64-encoded ઇમેજ ડેટા સ્ટ્રિંગ" },
      { en: "A CSV file attachment", hi: "CSV फ़ाइल अटैचमेंट", gu: "CSV ફાઇલ એટેચમેન્ટ" },
      { en: "An MP4 video stream", hi: "MP4 वीडियो स्ट्रीम", gu: "MP4 વીડિયો સ્ટ્રીમ" },
      { en: "An Azure Storage SAS token alone", hi: "केवल Azure Storage SAS टोकन", gu: "ફક્ત Azure Storage SAS ટોકન" }
    ],
    answer: 0,
    exp: {
      en: "Vision-enabled OpenAI APIs accept images either as a publicly accessible HTTP(S) URL or inline as a base64-encoded Data URL (e.g., data:image/jpeg;base64,...). CSV, raw MP4 streams, and bare SAS tokens are not valid image inputs.",
      hi: "विज़न मॉडल दो तरह से इमेज लेते हैं: पब्लिक HTTP(S) URL या base64-encoded Data URL (data:image/jpeg;base64,...)। CSV, MP4 और अकेला SAS टोकन मान्य नहीं हैं।",
      gu: "વિઝન મોડલ બે રીતે ઇમેજ સ્વીકારે છે: પબ્લિક HTTP(S) URL અથવા base64-encoded Data URL (data:image/jpeg;base64,...). CSV, MP4 અને એકલો SAS ટોકન માન્ય નથી."
    }
  },
  // Q3: Agent system instructions
  {
    id: 3, domain: 2, type: "single",
    q: {
      en: "You need an AI agent in Microsoft Foundry to always act as a polite hotel concierge and follow specific response rules. What should you configure?",
      hi: "आप चाहते हैं कि Microsoft Foundry में आपका AI एजेंट हमेशा एक विनम्र होटल कंसीयर्ज की तरह व्यवहार करे। आपको क्या कॉन्फ़िगर करना चाहिए?",
      gu: "તમે ઇચ્છો છો કે Microsoft Foundry માં તમારો AI એજન્ટ હંમેશા નમ્ર હોટેલ આસિસ્ટન્ટની જેમ વર્તે. તમારે શું કોન્ફિગર કરવું જોઈએ?"
    },
    options: [
      { en: "System instructions", hi: "System instructions (सिस्टम निर्देश)", gu: "System instructions (સિસ્ટમ સૂચનાઓ)" },
      { en: "Temperature", hi: "Temperature", gu: "Temperature" },
      { en: "Tokens per minute (TPM)", hi: "Tokens per minute (TPM)", gu: "Tokens per minute (TPM)" },
      { en: "Max completion tokens", hi: "Max completion tokens", gu: "Max completion tokens" }
    ],
    answer: 0,
    exp: {
      en: "System instructions (system prompt) directly define the agent's role, persona, and behavioral rules. Temperature adjusts randomness, TPM controls API throughput, and max completion tokens caps reply length.",
      hi: "System instructions सीधे एजेंट की भूमिका, व्यवहार और नियम तय करते हैं। Temperature केवल रचनात्मकता, TPM स्पीड सीमा और max completion tokens उत्तर की लंबाई नियंत्रित करता है।",
      gu: "System instructions સીધી એજન્ટની ભૂમિકા, વર્તન અને નિયમો નક્કી કરે છે. Temperature સર્જનાત્મકતા, TPM સ્પીડ મર્યાદા અને max completion tokens જવાબની લંબાઈ નક્કી કરે છે."
    }
  },
  // Q4: System prompt matrix
  {
    id: 4, domain: 2, type: "matrix",
    q: {
      en: "For each statement about system prompts, select Yes if it is true or No if it is false.",
      hi: "सिस्टम प्रॉम्प्ट के बारे में प्रत्येक कथन के लिए हाँ या नहीं चुनें।",
      gu: "સિસ્ટમ પ્રોમ્પ્ટ વિશેના દરેક વિધાન માટે હા અથવા ના પસંદ કરો."
    },
    statements: [
      { en: "System prompts can be used to securely authorize users.", hi: "सिस्टम प्रॉम्प्ट से यूज़र को सुरक्षित रूप से ऑथराइज़ किया जा सकता है।", gu: "સિસ્ટમ પ્રોમ્પ્ટથી યુઝરને સુરક્ષિત રીતે ઓથોરાઇઝ કરી શકાય છે." },
      { en: "A system prompt is used to lower a deployment's tokens per minute (TPM) limit.", hi: "सिस्टम प्रॉम्प्ट का उपयोग TPM सीमा घटाने के लिए होता है।", gu: "સિસ્ટમ પ્રોમ્પ્ટનો ઉપયોગ TPM મર્યાદા ઘટાડવા થાય છે." },
      { en: "A system prompt guides the behavior of a generative AI model.", hi: "सिस्टम प्रॉम्प्ट जनरेटिव AI मॉडल के व्यवहार को निर्देशित करता है।", gu: "સિસ્ટમ પ્રોમ્પ્ટ જનરેટિવ AI મોડલના વર્તનને માર્ગદર્શન આપે છે." }
    ],
    answer: [false, false, true],
    exp: {
      en: "No — Authorization is handled by IAM/OAuth/Entra ID, never plain text prompts. No — TPM is an infrastructure rate limit. Yes — guiding persona, tone, and rules is the exact purpose of a system prompt.",
      hi: "नहीं — ऑथराइज़ेशन IAM/OAuth से होता है। नहीं — TPM सर्वर स्तर की सीमा है। हाँ — मॉडल का व्यवहार और नियम तय करना ही सिस्टम प्रॉम्प्ट का असली काम है।",
      gu: "ના — ઓથોરાઇઝેશન IAM/OAuth થી થાય છે. ના — TPM સર્વર લેવલની લિમિટ છે. હા — મોડલનું વર્તન અને નિયમો નક્કી કરવા એ જ સિસ્ટમ પ્રોમ્પ્ટનું કામ છે."
    }
  },
  // Q5: Content Understanding invoices
  {
    id: 5, domain: 2, type: "single",
    q: {
      en: "Your web app processes supplier invoices and must extract structured fields, including nested line items, using a defined schema. Which service should you use?",
      hi: "आपका ऐप इनवॉइस से निश्चित स्कीमा का उपयोग करके structured और nested फ़ील्ड निकालना चाहता है। आप क्या चुनेंगे?",
      gu: "તમારી એપ ઇન્વોઇસમાંથી નિશ્ચિત સ્કીમા વડે structured અને nested ફિલ્ડ્સ કાઢવા માંગે છે. તમે શું પસંદ કરશો?"
    },
    options: [
      { en: "An OCR-only text extraction pipeline", hi: "केवल OCR-आधारित टेक्स्ट पाइपलाइन", gu: "ફક્ત OCR આધારિત ટેક્સ્ટ પાઇપલાઇન" },
      { en: "An audio transcription workflow in Azure Speech", hi: "Azure Speech ट्रांसक्रिप्शन वर्कफ़्लो", gu: "Azure Speech ટ્રાન્સક્રિપ્શન વર્કફ્લો" },
      { en: "An analyzer in Azure Content Understanding in Foundry Tools", hi: "Azure Content Understanding (Foundry Tools) में एक एनालाइज़र", gu: "Azure Content Understanding (Foundry Tools) માં એનાલાઈઝર" },
      { en: "An Azure AI Search index alone", hi: "केवल Azure AI Search इंडेक्स", gu: "ફક્ત Azure AI Search ઇન્ડેક્સ" }
    ],
    answer: 2,
    exp: {
      en: "Azure Content Understanding analyzers combine OCR with generative AI and a custom schema to extract structured key-value pairs and nested tables/items directly into JSON.",
      hi: "Azure Content Understanding के एनालाइज़र OCR और जेनरेटिव AI को स्कीमा के साथ मिलाकर सीधे JSON में structured और nested डेटा निकालते हैं।",
      gu: "Azure Content Understanding ના એનાલાઈઝર OCR અને જનરેટિવ AI ને સ્કીમા સાથે જોડીને સીધા JSON માં structured અને nested ડેટા કાઢે છે."
    }
  },
  // Q6: Voice Live matrix
  {
    id: 6, domain: 2, type: "matrix",
    q: {
      en: "Evaluate each statement about the Voice Live API in Microsoft Foundry:",
      hi: "Microsoft Foundry में Voice Live API के बारे में प्रत्येक कथन जाँचें:",
      gu: "Microsoft Foundry માં Voice Live API વિશેનું દરેક વિધાન ચકાસો:"
    },
    statements: [
      { en: "Voice Live returns only transcribed plain text.", hi: "Voice Live केवल ट्रांसक्राइब किया हुआ साधारण टेक्स्ट लौटाता है।", gu: "Voice Live ફક્ત ટ્રાન્સક્રાઇબ કરેલું સાદું ટેક્સ્ટ આપે છે." },
      { en: "Voice Live requires you to separately build and wire STT and TTS services.", hi: "Voice Live में आपको अलग से STT और TTS सर्विस जोड़नी पड़ती है।", gu: "Voice Live માં તમારે અલગથી STT અને TTS સેવા જોડવી પડે છે." },
      { en: "Voice Live combines speech-to-text, reasoning, and text-to-speech in one conversational experience.", hi: "Voice Live एक ही अनुभव में STT, रीजनिंग और TTS को जोड़ता है।", gu: "Voice Live એક જ અનુભવમાં STT, રીઝનિંગ અને TTS ને જોડે છે." }
    ],
    answer: [false, false, true],
    exp: {
      en: "No — Voice Live outputs real-time streaming audio, not just text. No — it is fully managed so you don't need separate middleware pipelines. Yes — it unifies STT, LLM reasoning, and low-latency TTS.",
      hi: "नहीं — यह लाइव ऑडियो भी देता है। नहीं — अलग पाइपलाइन जोड़ने की ज़रूरत नहीं। हाँ — यह STT, LLM और TTS तीनों को एक ही सेवा में मिलाता है।",
      gu: "ના — તે લાઈવ ઓડિયો પણ આપે છે. ના — અલગ પાઇપલાઇન જોડવી પડતી નથી. હા — તે STT, LLM અને TTS ત્રણેયને એક જ સેવામાં જોડે છે."
    }
  },
  // Q7: recognize_once() code completion
  {
    id: 7, domain: 2, type: "code",
    q: {
      en: "Complete the Python code to listen for a single short spoken command and convert it into text using Azure Speech:",
      hi: "एक छोटी बोली हुई कमांड को सुनकर टेक्स्ट में बदलने के लिए Python कोड पूरा करें:",
      gu: "એક ટૂંકી બોલેલી કમાન્ડ સાંભળીને ટેક્સ્ટમાં ફેરવવા Python કોડ પૂરો કરો:"
    },
    codeSnippet: `import azure.cognitiveservices.speech as speechsdk\nspeech_config = speechsdk.SpeechConfig(subscription=key, region=region)\nrecognizer = speechsdk.SpeechRecognizer(speech_config=speech_config)\n[  BLANK  ]`,
    options: [
      { en: "recognizer.recognize_once()", hi: "recognizer.recognize_once()", gu: "recognizer.recognize_once()" },
      { en: "recognizer.speak_text_async(\"Ready\")", hi: "recognizer.speak_text_async(\"Ready\")", gu: "recognizer.speak_text_async(\"Ready\")" },
      { en: "recognizer.start_continuous_recognition()", hi: "recognizer.start_continuous_recognition()", gu: "recognizer.start_continuous_recognition()" },
      { en: "recognizer.start_keyword_recognition()", hi: "recognizer.start_keyword_recognition()", gu: "recognizer.start_keyword_recognition()" }
    ],
    answer: 0,
    exp: {
      en: "recognize_once() performs synchronous single-shot recognition (up to 15 seconds or first pause). speak_text_async() belongs to SpeechSynthesizer. Continuous recognition requires event callbacks, and keyword recognition needs a KeywordRecognitionModel.",
      hi: "recognize_once() एक छोटे वाक्य (15 सेकंड तक) को तुरंत टेक्स्ट में बदलता है। speak_text_async() TTS के लिए है, continuous में callbacks लगते हैं और keyword में अलग मॉडल फ़ाइल चाहिए।",
      gu: "recognize_once() એક ટૂંકા વાક્ય (15 સેકન્ડ સુધી) ને તરત ટેક્સ્ટમાં બદલે છે. speak_text_async() TTS માટે છે, continuous માં callbacks જોઈએ અને keyword માં અલગ મોડલ ફાઇલ જોઈએ."
    }
  },
  // Q8: Multi-select two purposes of instructions
  {
    id: 8, domain: 2, type: "multi",
    q: {
      en: "What are TWO valid purposes of instructions when prompting a generative AI model? (Choose 2)",
      hi: "जनरेटिव AI मॉडल को निर्देश (instructions) देने के दो सही उद्देश्य कौन-से हैं? (2 चुनें)",
      gu: "જનરેટિવ AI મોડલને સૂચનાઓ (instructions) આપવાના બે સાચા હેતુઓ કયા છે? (2 પસંદ કરો)"
    },
    options: [
      { en: "Defines the agent's role and behavior", hi: "एजेंट की भूमिका और व्यवहार तय करना", gu: "એજન્ટની ભૂમિકા અને વર્તન નક્કી કરવું" },
      { en: "Selects which deployed base model to use", hi: "कौन-सा बेस मॉडल उपयोग हो यह चुनना", gu: "કયું બેઝ મોડલ વાપરવું તે પસંદ કરવું" },
      { en: "Sets the Azure region where inference runs", hi: "Azure रीजन तय करना", gu: "Azure રીજન નક્કી કરવું" },
      { en: "Allocates tokens per minute (TPM) capacity", hi: "TPM क्षमता आवंटित करना", gu: "TPM ક્ષમતા ફાળવવી" },
      { en: "Defines constraints and boundaries on responses", hi: "उत्तर पर सीमाएँ और नियम तय करना", gu: "જવાબ પર મર્યાદાઓ અને નિયમો નક્કી કરવા" }
    ],
    answer: [0, 4],
    exp: {
      en: "Instructions shape role/behavior and response constraints (format, safety, tone). Model selection, Azure region, and TPM quota are deployment/infrastructure settings — not prompt text.",
      hi: "निर्देश भूमिका/व्यवहार और उत्तर की सीमाएँ तय करते हैं। मॉडल चुनना, Azure रीजन और TPM सब डिप्लॉयमेंट सेटिंग्स हैं।",
      gu: "સૂચનાઓ ભૂમિકા/વર્તન અને જવાબની મર્યાદા નક્કી કરે છે. મોડલ પસંદગી, Azure રીજન અને TPM એ ડિપ્લોયમેન્ટ સેટિંગ્સ છે."
    }
  },
  // Q9: AudioOutputConfig code
  {
    id: 9, domain: 2, type: "code",
    q: {
      en: "Complete the Python code to convert text into spoken audio and save it to 'output.wav':",
      hi: "टेक्स्ट को आवाज़ में बदलकर 'output.wav' फ़ाइल में सेव करने के लिए Python कोड पूरा करें:",
      gu: "ટેક્સ્ટને અવાજમાં બદલીને 'output.wav' ફાઇલમાં સેવ કરવા Python કોડ પૂરો કરો:"
    },
    codeSnippet: `audio_config = speechsdk.audio.[  BLANK  ]\nsynthesizer = speechsdk.SpeechSynthesizer(speech_config=speech_config, audio_config=audio_config)`,
    options: [
      { en: "AudioOutputConfig(filename=\"output.wav\")", hi: "AudioOutputConfig(filename=\"output.wav\")", gu: "AudioOutputConfig(filename=\"output.wav\")" },
      { en: "AudioOutputConfig(stream)", hi: "AudioOutputConfig(stream)", gu: "AudioOutputConfig(stream)" },
      { en: "AudioStreamFormat(wave_stream_format=AudioStreamWaveFormat.PCM)", hi: "AudioStreamFormat(wave_stream_format=AudioStreamWaveFormat.PCM)", gu: "AudioStreamFormat(wave_stream_format=AudioStreamWaveFormat.PCM)" }
    ],
    answer: 0,
    exp: {
      en: "Use AudioOutputConfig(filename=\"output.wav\") to write synthesized TTS audio directly to a local file. AudioStreamFormat only describes raw audio encoding metadata.",
      hi: "AudioOutputConfig(filename=\"output.wav\") से आवाज़ सीधे WAV फ़ाइल में सेव होती है।",
      gu: "AudioOutputConfig(filename=\"output.wav\") થી અવાજ સીધો WAV ફાઇલમાં સેવ થાય છે."
    }
  },
  // Q10: Defining agent role
  {
    id: 10, domain: 2, type: "single",
    q: {
      en: "To define an AI agent's role and behaviors, you must configure a _______ for the agent.",
      hi: "किसी AI एजेंट की भूमिका और व्यवहार तय करने के लिए आपको उसके लिए एक _______ कॉन्फ़िगर करना होगा।",
      gu: "કોઈ AI એજન્ટની ભૂમિકા અને વર્તન નક્કી કરવા તમારે તેના માટે _______ કોન્ફિગર કરવું પડે."
    },
    options: [
      { en: "deployment slot", hi: "deployment slot", gu: "deployment slot" },
      { en: "embedding index", hi: "embedding index", gu: "embedding index" },
      { en: "fine-tuning job", hi: "fine-tuning job", gu: "fine-tuning job" },
      { en: "system prompt", hi: "system prompt", gu: "system prompt" }
    ],
    answer: 3,
    exp: {
      en: "A system prompt dynamically defines persona, tone, and behavioral rules. Embedding indexes ground facts (RAG), fine-tuning permanently adjusts model weights offline, and deployment slots belong to App Service.",
      hi: "system prompt एजेंट की भूमिका और व्यवहार तय करता है। embedding index RAG के लिए और fine-tuning वेट्स बदलने के लिए होता है।",
      gu: "system prompt એજન્ટની ભૂમિકા અને વર્તન નક્કી કરે છે. embedding index RAG માટે અને fine-tuning વજન બદલવા માટે છે."
    }
  },
  // Q11: poller.result() code
  {
    id: 11, domain: 2, type: "code",
    q: {
      en: "You analyze invoices using Azure Content Understanding. Complete the Python line to wait for completion and retrieve the structured extraction payload:",
      hi: "Azure Content Understanding में प्रोसेसिंग पूरी होने का इंतज़ार कर रिज़ल्ट पाने के लिए कौन-सा मेथड कॉल करेंगे?",
      gu: "Azure Content Understanding માં પ્રોસેસિંગ પૂર્ણ થયા પછી પરિણામ મેળવવા કઈ મેથડ કોલ કરશો?"
    },
    codeSnippet: `poller = client.begin_analyze(analyzer_id="invoice", input_url=url)\nresult = poller.[  BLANK  ]()`,
    options: [
      { en: "get_results", hi: "get_results", gu: "get_results" },
      { en: "result", hi: "result", gu: "result" },
      { en: "status", hi: "status", gu: "status" },
      { en: "wait", hi: "wait", gu: "wait" }
    ],
    answer: 1,
    exp: {
      en: "Azure SDK LROPoller objects use .result() to block until done AND return the AnalyzeResult data. .wait() returns None, .status is a string property, and .get_results() doesn't exist on LROPoller.",
      hi: "Azure LROPoller में .result() काम पूरा होने तक रुककर पूरा JSON रिज़ल्ट लौटाता है। .wait() कुछ नहीं लौटाता (None) और .status केवल स्थिति बताता है।",
      gu: "Azure LROPoller માં .result() કામ પૂરું થતાં સુધી રાહ જોઈને પરિણામ આપે છે. .wait() None આપે છે અને .status ફક્ત સ્થિતિ બતાવે છે."
    }
  },
  // Q12: base_url & deployment name match
  {
    id: 12, domain: 2, type: "match",
    q: {
      en: "You have Foundry project `project1` containing Azure OpenAI resource `resource1`. You deploy base model `gpt-4.1-mini` with deployment name `my-mini-gpt`. Match each code slot to the correct value:",
      hi: "आपके प्रोजेक्ट `project1` में रिसोर्स `resource1` है। आपने मॉडल `gpt-4.1-mini` को `my-mini-gpt` नाम से डिप्लॉय किया। कोड में सही मान मिलाएँ:",
      gu: "તમારા પ્રોજેક્ટ `project1` માં રિસોર્સ `resource1` છે. તમે મોડલ `gpt-4.1-mini` ને `my-mini-gpt` નામે ડિપ્લોય કર્યું. સાચી કિંમત જોડો:"
    },
    choices: [
      { en: "gpt-4.1-mini", hi: "gpt-4.1-mini", gu: "gpt-4.1-mini" },
      { en: "my-mini-gpt", hi: "my-mini-gpt", gu: "my-mini-gpt" },
      { en: "project1", hi: "project1", gu: "project1" },
      { en: "resource1", hi: "resource1", gu: "resource1" }
    ],
    pairs: [
      { left: { en: "base_url=\"https://[____].openai.azure.com/openai/v1/\"", hi: "base_url=\"https://[____].openai.azure.com/openai/v1/\"", gu: "base_url=\"https://[____].openai.azure.com/openai/v1/\"" }, rightIndex: 3 },
      { left: { en: "client.responses.create(model=\"[____]\")", hi: "client.responses.create(model=\"[____]\")", gu: "client.responses.create(model=\"[____]\")" }, rightIndex: 1 }
    ],
    exp: {
      en: "The endpoint subdomain always uses the Azure OpenAI RESOURCE name (`resource1`). The `model` parameter in API calls must use your custom DEPLOYMENT name (`my-mini-gpt`), not the base model string or project name.",
      hi: "`base_url` में RESOURCE का नाम (`resource1`) आता है, और `model` पैरामीटर में DEPLOYMENT का नाम (`my-mini-gpt`) आता है।",
      gu: "`base_url` માં RESOURCE નું નામ (`resource1`) આવે છે, અને `model` પેરામીટરમાં DEPLOYMENT નું નામ (`my-mini-gpt`) આવે છે."
    }
  },
  // Q13: GenAI & Agent matrix
  {
    id: 13, domain: 1, type: "matrix",
    q: {
      en: "Select Yes or No for each statement about generative AI models and AI agents:",
      hi: "जनरेटिव AI मॉडल और AI एजेंट के बारे में प्रत्येक कथन के लिए हाँ या नहीं चुनें:",
      gu: "જનરેટિવ AI મોડલ અને AI એજન્ટ વિશેના દરેક વિધાન માટે હા કે ના પસંદ કરો:"
    },
    statements: [
      { en: "A generative AI model is retrained before answering each user request.", hi: "हर यूज़र प्रश्न का उत्तर देने से पहले मॉडल को दोबारा ट्रेन किया जाता है।", gu: "દરેક યુઝર પ્રશ્ન પહેલાં મોડલને ફરી ટ્રેન કરવામાં આવે છે." },
      { en: "An AI agent responds by copying and pasting stored answers from a database.", hi: "AI एजेंट डेटाबेस में सेव उत्तरों को कॉपी-पेस्ट करके जवाब देता है।", gu: "AI એજન્ટ ડેટાબેઝમાંથી જવાબો કોપી-પેસ્ટ કરીને આપે છે." },
      { en: "An AI agent uses a generative AI model to decide actions based on user input.", hi: "AI एजेंट यूज़र इनपुट के आधार पर काम तय करने के लिए जनरेटिव AI का उपयोग करता है।", gu: "AI એજન્ટ યુઝર ઇનપુટ પરથી ક્રિયા નક્કી કરવા જનરેટિવ AI વાપરે છે." }
    ],
    answer: [false, false, true],
    exp: {
      en: "No — trained models stay frozen during inference. No — generative AI synthesizes new text token-by-token. Yes — using an LLM to plan actions/tool calls is the definition of an AI agent.",
      hi: "नहीं — मॉडल इनफ़रेंस में फ्रीज़ रहता है। नहीं — यह नए शब्द बनाता है। हाँ — LLM से टूल और कार्य तय करना ही एजेंट की पहचान है।",
      gu: "ના — ઇન્ફરન્સમાં મોડલ ફ્રીઝ રહે છે. ના — તે નવું લખાણ બનાવે છે. હા — LLM થી ટૂલ અને ક્રિયા નક્કી કરવી એ જ એજન્ટ છે."
    }
  },
  // Q14: Responsible AI matching
  {
    id: 14, domain: 1, type: "match",
    q: {
      en: "Match each practice to the Microsoft Responsible AI principle it demonstrates:",
      hi: "हर कार्य को उसके सही Microsoft Responsible AI सिद्धांत से मिलाएँ:",
      gu: "દરેક કાર્યને તેના સાચા Microsoft Responsible AI સિદ્ધાંત સાથે જોડો:"
    },
    choices: [
      { en: "Fairness", hi: "Fairness (निष्पक्षता)", gu: "Fairness (નિષ્પક્ષતા)" },
      { en: "Privacy and security", hi: "Privacy and security (गोपनीयता/सुरक्षा)", gu: "Privacy and security (ગોપનીયતા/સુરક્ષા)" },
      { en: "Transparency", hi: "Transparency (पारदर्शिता)", gu: "Transparency (પારદર્શિતા)" },
      { en: "Reliability and safety", hi: "Reliability and safety (विश्वसनीयता/सुरक्षा)", gu: "Reliability and safety (વિશ્વસનીયતા/સલામતી)" },
      { en: "Accountability", hi: "Accountability (जवाबदेही)", gu: "Accountability (જવાબદારી)" }
    ],
    pairs: [
      { left: { en: "Evaluating outputs to ensure decisions are NOT biased against demographic groups", hi: "किसी वर्ग के प्रति पक्षपात न हो यह जाँचना", gu: "કોઈ જૂથ સામે પક્ષપાત ન થાય તે તપાસવું" }, rightIndex: 0 },
      { left: { en: "Encrypting sensitive customer data and restricting access", hi: "संवेदनशील डेटा एन्क्रिप्ट करना और पहुँच सीमित करना", gu: "સંવેદનશીલ ડેટા એન્ક્રિપ્ટ કરી એક્સેસ મર્યાદિત કરવો" }, rightIndex: 1 },
      { left: { en: "Telling users they are chatting with AI and explaining limitations", hi: "यूज़र को बताना कि वह AI से बात कर रहा है व सीमाएँ समझाना", gu: "યુઝરને AI વિશે જાણ કરવી અને મર્યાદાઓ સમજાવવી" }, rightIndex: 2 },
      { left: { en: "Stress-testing AI systems under varied conditions to prevent unexpected failures", hi: "विभिन्न स्थितियों में टेस्टिंग कर अप्रत्याशित विफलता रोकना", gu: "વિવિધ પરિસ્થિતિમાં ટેસ્ટિંગ કરી નિષ્ફળતા અટકાવવી" }, rightIndex: 3 }
    ],
    exp: {
      en: "Bias checks = Fairness; encryption/RBAC = Privacy & Security; disclosing AI & limits = Transparency; stress-testing for failures = Reliability & Safety.",
      hi: "पक्षपात रोकना = Fairness; एन्क्रिप्शन = Privacy & Security; स्पष्ट बताना = Transparency; टेस्टिंग = Reliability & Safety.",
      gu: "પક્ષપાત અટકાવવો = Fairness; એન્ક્રિપ્શન = Privacy & Security; સ્પષ્ટ જણાવવું = Transparency; ટેસ્ટિંગ = Reliability & Safety."
    }
  },
  // Q15: Inference matrix
  {
    id: 15, domain: 1, type: "matrix",
    q: {
      en: "Select Yes or No for each statement about how generative AI models produce output:",
      hi: "जनरेटिव AI मॉडल आउटपुट कैसे बनाते हैं, इसके बारे में हाँ या नहीं चुनें:",
      gu: "જનરેટિવ AI મોડલ આઉટપુટ કેવી રીતે બનાવે છે, તે અંગે હા કે ના પસંદ કરો:"
    },
    statements: [
      { en: "Generating a response to a user prompt occurs during the inference stage.", hi: "यूज़र प्रॉम्प्ट का उत्तर देना inference चरण में होता है।", gu: "યુઝર પ્રોમ્પ્ટનો જવાબ આપવો inference તબક્કામાં થાય છે." },
      { en: "A generative AI model copies stored documents directly from its training data.", hi: "मॉडल ट्रेनिंग डेटा के दस्तावेज़ सीधे कॉपी करता है।", gu: "મોડલ ટ્રેનિંગ ડેટાના દસ્તાવેજો સીધા કોપી કરે છે." },
      { en: "A generative AI model predicts the next token based on learned statistical patterns.", hi: "मॉडल सीखे गए पैटर्न के आधार पर अगला टोकन प्रिडिक्ट करता है।", gu: "મોડલ શીખેલી પેટર્ન પરથી આગળનું ટોકન પ્રિડિક્ટ કરે છે." }
    ],
    answer: [true, false, true],
    exp: {
      en: "Yes — answering live prompts is inference. No — models compress learned weights, they don't copy raw documents. Yes — LLMs generate output probabilistically token-by-token.",
      hi: "हाँ — उत्तर देना inference है। नहीं — डॉक्यूमेंट कॉपी नहीं होते। हाँ — LLM अगला टोकन अनुमान लगाता है।",
      gu: "હા — જવાબ આપવો inference છે. ના — દસ્તાવેજો કોપી નથી થતા. હા — LLM આગળનું ટોકન અનુમાનિત કરે છે."
    }
  },
  // Q16: Image generation
  {
    id: 16, domain: 1, type: "single",
    q: {
      en: "You need an AI solution that creates brand-new product photos from written descriptions. Which workload should you use?",
      hi: "आपको लिखित विवरण से बिल्कुल नई प्रोडक्ट इमेज बनाने वाला AI समाधान चाहिए। कौन-सा वर्कलोड चुनेंगे?",
      gu: "તમને લેખિત વર્ણન પરથી નવી પ્રોડક્ટ ઇમેજ બનાવતું AI સોલ્યુશન જોઈએ છે. કયો વર્કલોડ પસંદ કરશો?"
    },
    options: [
      { en: "Image analysis", hi: "Image analysis", gu: "Image analysis" },
      { en: "Image generation", hi: "Image generation", gu: "Image generation" },
      { en: "Object detection", hi: "Object detection", gu: "Object detection" },
      { en: "Optical character recognition (OCR)", hi: "Optical character recognition (OCR)", gu: "Optical character recognition (OCR)" }
    ],
    answer: 1,
    exp: {
      en: "Image generation (text-to-image GenAI) creates new synthetic images from prompts. Image analysis/object detection inspect existing images, and OCR extracts text from images.",
      hi: "Image generation टेक्स्ट से नई इमेज बनाता है। बाकी तीनों पहले से मौजूद इमेज को पढ़ने/विश्लेषण करने के लिए हैं।",
      gu: "Image generation ટેક્સ્ટમાંથી નવી ઇમેજ બનાવે છે. બાકીના ત્રણ હાલની ઇમેજ વાંચવા/વિશ્લેષણ કરવા માટે છે."
    }
  },
  // Q17: Computer vision for OCR
  {
    id: 17, domain: 1, type: "single",
    q: {
      en: "Information extraction solutions that detect and read text in scanned documents rely primarily on _______.",
      hi: "स्कैन किए गए दस्तावेज़ों में टेक्स्ट पहचानने और पढ़ने वाले समाधान मुख्य रूप से _______ पर निर्भर करते हैं।",
      gu: "સ્કેન કરેલા દસ્તાવેજોમાંથી ટેક્સ્ટ ઓળખવા અને વાંચવાના સોલ્યુશન્સ મુખ્યત્વે _______ પર આધારિત હોય છે."
    },
    options: [
      { en: "computer vision", hi: "computer vision", gu: "computer vision" },
      { en: "image generation", hi: "image generation", gu: "image generation" },
      { en: "sentiment analysis", hi: "sentiment analysis", gu: "sentiment analysis" },
      { en: "speech synthesis", hi: "speech synthesis", gu: "speech synthesis" }
    ],
    answer: 0,
    exp: {
      en: "OCR (reading printed/handwritten text from scanned documents) is a core capability of Computer Vision.",
      hi: "OCR (स्कैन दस्तावेज़ से टेक्स्ट पढ़ना) Computer Vision का एक मुख्य हिस्सा है।",
      gu: "OCR (સ્કેન દસ્તાવેજમાંથી ટેક્સ્ટ વાંચવું) એ Computer Vision નો મુખ્ય ભાગ છે."
    }
  },
  // Q18: Max completion tokens
  {
    id: 18, domain: 2, type: "single",
    q: {
      en: "In a Microsoft Foundry project, you need to minimize generation costs AND ensure replies stay within a strict length limit. Which parameter should you set?",
      hi: "आपको मॉडल की लागत (cost) कम रखनी है और उत्तर एक निश्चित लंबाई में सीमित रखना है। कौन-सा पैरामीटर सेट करेंगे?",
      gu: "તમારે ખર્ચ (cost) ઓછો રાખવો છે અને જવાબની લંબાઈ મર્યાદિત રાખવી છે. કયું પેરામીટર સેટ કરશો?"
    },
    options: [
      { en: "Top P", hi: "Top P", gu: "Top P" },
      { en: "Temperature", hi: "Temperature", gu: "Temperature" },
      { en: "Max Completion Tokens", hi: "Max Completion Tokens", gu: "Max Completion Tokens" },
      { en: "Model version settings", hi: "Model version settings", gu: "Model version settings" }
    ],
    answer: 2,
    exp: {
      en: "Max Completion Tokens caps the maximum number of output tokens generated, directly controlling both length and cost. Temperature and Top P adjust creativity/diversity only.",
      hi: "Max Completion Tokens आउटपुट टोकन की संख्या रोकता है, जिससे लंबाई और खर्च दोनों कम रहते हैं।",
      gu: "Max Completion Tokens આઉટપુટ ટોકન મર્યાદિત કરે છે, જેથી લંબાઈ અને ખર્ચ બંને નિયંત્રણમાં રહે છે."
    }
  },
  // Q19: Accountability matrix
  {
    id: 19, domain: 1, type: "matrix",
    q: {
      en: "Select Yes or No for each statement about Accountability and production AI systems:",
      hi: "Accountability और प्रोडक्शन AI सिस्टम के बारे में हाँ या नहीं चुनें:",
      gu: "Accountability અને પ્રોડક્શન AI સિસ્ટમ વિશે હા કે ના પસંદ કરો:"
    },
    statements: [
      { en: "Human-in-the-loop practices support accountability for AI-generated decisions.", hi: "Human-in-the-loop अभ्यास AI निर्णयों की जवाबदेही सुनिश्चित करते हैं।", gu: "Human-in-the-loop પ્રથાઓ AI નિર્ણયોની જવાબદારી સુનિશ્ચિત કરે છે." },
      { en: "Deploying an AI system to production removes the need for ongoing monitoring.", hi: "प्रोडक्शन में डिप्लॉय करने के बाद लगातार मॉनिटरिंग की ज़रूरत नहीं रहती।", gu: "પ્રોડક્શનમાં ડિપ્લોય કર્યા પછી સતત મોનિટરિંગની જરૂર નથી રહેતી." },
      { en: "Merely publishing the engineers' names establishes accountability for live AI outputs.", hi: "सिर्फ़ इंजीनियर टीम का नाम प्रकाशित करने से जवाबदेही पूरी हो जाती है।", gu: "ફક્ત એન્જિનિયર ટીમનું નામ જાહેર કરવાથી જવાબદારી પૂરી થઈ જાય છે." }
    ],
    answer: [true, false, false],
    exp: {
      en: "Yes — human review/override is core to accountability. No — continuous monitoring is needed to detect drift and errors. No — naming the team is transparency, not operational accountability.",
      hi: "हाँ — मानव समीक्षा आवश्यक है। नहीं — लगातार मॉनिटरिंग ज़रूरी है। नहीं — केवल नाम बताना Transparency है।",
      gu: "હા — માનવ દેખરેખ જરૂરી છે. ના — સતત મોનિટરિંગ જરૂરી છે. ના — ફક્ત નામ જણાવવું Transparency છે."
    }
  },
  // Q20: NER
  {
    id: 20, domain: 1, type: "single",
    q: {
      en: "You process customer support emails and need to automatically extract mentions of people, organizations, and locations. Which NLP technique should you use?",
      hi: "कस्टमर ईमेल से व्यक्ति, कंपनी (organization) और स्थान (location) के नाम निकालने के लिए कौन-सी तकनीक चुनेंगे?",
      gu: "ગ્રાહક ઈમેલમાંથી વ્યક્તિ, સંસ્થા અને સ્થળના નામ આપમેળે શોધવા કઈ NLP તકનીક વાપરશો?"
    },
    options: [
      { en: "Named Entity Recognition (NER)", hi: "Named Entity Recognition (NER)", gu: "Named Entity Recognition (NER)" },
      { en: "Key phrase extraction", hi: "Key phrase extraction", gu: "Key phrase extraction" },
      { en: "Sentiment analysis", hi: "Sentiment analysis", gu: "Sentiment analysis" },
      { en: "Summarization", hi: "Summarization", gu: "Summarization" }
    ],
    answer: 0,
    exp: {
      en: "NER categorizes named entities like People, Organizations, Locations, and Dates. Key phrase extraction pulls general topics without classifying entity types.",
      hi: "NER खास नामों को व्यक्ति, संस्था और स्थान जैसी श्रेणियों में पहचानता है।",
      gu: "NER ખાસ નામોને વ્યક્તિ, સંસ્થા અને સ્થળ જેવી શ્રેણીઓમાં ઓળખે છે."
    }
  },
  // Q21: Human oversight -> accountability
  {
    id: 21, domain: 1, type: "single",
    q: {
      en: "Ensuring human reviewers oversee AI-generated decisions and remain responsible for final output illustrates the principle of _______.",
      hi: "यह सुनिश्चित करना कि मानव समीक्षक AI निर्णयों की निगरानी करें और अंतिम उत्तर के जिम्मेदार रहें, _______ का उदाहरण है।",
      gu: "માનવ સમીક્ષકો AI નિર્ણયો પર દેખરેખ રાખે અને અંતિમ પરિણામ માટે જવાબદાર રહે તે _______ નું ઉદાહરણ છે."
    },
    options: [
      { en: "accountability", hi: "accountability (जवाबदेही)", gu: "accountability (જવાબદારી)" },
      { en: "fairness", hi: "fairness (निष्पक्षता)", gu: "fairness (નિષ્પક્ષતા)" },
      { en: "privacy and security", hi: "privacy and security", gu: "privacy and security" },
      { en: "transparency", hi: "transparency", gu: "transparency" }
    ],
    answer: 0,
    exp: {
      en: "Accountability requires human ownership and oversight over AI-assisted outcomes.",
      hi: "Accountability का मतलब है कि इंसान AI के काम और अंतिम नतीजों के लिए जिम्मेदार रहें।",
      gu: "Accountability એટલે કે AI ના અંતિમ નિર્ણયો માટે માણસો જવાબદાર રહે."
    }
  },
  // Q22: Marketing email drafts -> GenAI
  {
    id: 22, domain: 1, type: "single",
    q: {
      en: "Which AI workload generates new marketing email drafts from a short product description and target audience?",
      hi: "संक्षिप्त उत्पाद विवरण से नए मार्केटिंग ईमेल ड्राफ्ट बनाने के लिए कौन-सा AI वर्कलोड उपयोग होगा?",
      gu: "ટૂંકા પ્રોડક્ટ વર્ણન પરથી નવા માર્કેટિંગ ઈમેલ ડ્રાફ્ટ બનાવવા કયો AI વર્કલોડ વપરાશે?"
    },
    options: [
      { en: "Speech recognition", hi: "Speech recognition", gu: "Speech recognition" },
      { en: "Text classification", hi: "Text classification", gu: "Text classification" },
      { en: "Generative AI", hi: "Generative AI", gu: "Generative AI" },
      { en: "Computer vision", hi: "Computer vision", gu: "Computer vision" }
    ],
    answer: 2,
    exp: {
      en: "Creating original written content such as email drafts is a classic Generative AI workload. Text classification only labels existing text.",
      hi: "नया टेक्स्ट/ईमेल बनाना Generative AI का काम है, जबकि Text classification केवल लेबल देता है।",
      gu: "નવું લખાણ/ઈમેલ બનાવવો એ Generative AI નું કામ છે."
    }
  },
  // Q23: Deployment matrix
  {
    id: 23, domain: 2, type: "matrix",
    q: {
      en: "Select Yes or No for each statement about deploying and calling a model in Microsoft Foundry:",
      hi: "Microsoft Foundry में मॉडल डिप्लॉय और कॉल करने के बारे में हाँ या नहीं चुनें:",
      gu: "Microsoft Foundry માં મોડલ ડિપ્લોય અને કોલ કરવા વિશે હા કે ના પસંદ કરો:"
    },
    statements: [
      { en: "The Temperature parameter is set permanently before deploying a model.", hi: "Temperature पैरामीटर मॉडल डिप्लॉय करने से पहले स्थायी रूप से सेट होता है।", gu: "Temperature પેરામીટર મોડલ ડિપ્લોય કરતા પહેલાં કાયમી સેટ થાય છે." },
      { en: "During inference, the base model name is used to route API requests to a specific deployment.", hi: "inference में API रिक्वेस्ट रूट करने के लिए बेस मॉडल नाम उपयोग होता है।", gu: "inference માં API રિક્વેસ્ટ રૂટ કરવા બેઝ મોડલ નામ વપરાય છે." },
      { en: "After deployment, both application code and playground testing tools can interact with the model.", hi: "डिप्लॉय के बाद कोड और टेस्टिंग टूल्स दोनों से मॉडल उपयोग किया जा सकता है।", gu: "ડિપ્લોય પછી કોડ અને ટેસ્ટિંગ ટૂલ્સ બંનેથી મોડલ વાપરી શકાય છે." }
    ],
    answer: [false, false, true],
    exp: {
      en: "No — Temperature is a runtime per-request parameter. No — routing uses the unique Deployment Name, not the generic base model name. Yes — both SDKs and Playgrounds work after deployment.",
      hi: "नहीं — Temperature runtime पर सेट होता है। नहीं — Deployment Name उपयोग होता है। हाँ — डिप्लॉय के बाद कोड और Playground दोनों चलते हैं।",
      gu: "ના — Temperature રનટાઈમ પર સેટ થાય છે. ના — Deployment Name વપરાય છે. હા — ડિપ્લોય પછી કોડ અને Playground બંને ચાલે છે."
    }
  },
  // Q24: Fairness
  {
    id: 24, domain: 1, type: "single",
    q: {
      en: "Evaluating model outcomes across demographic groups to identify and reduce bias is an example of _______.",
      hi: "पक्षपात कम करने के लिए विभिन्न जनसांख्यिकीय समूहों में मॉडल परिणामों का मूल्यांकन _______ का उदाहरण है।",
      gu: "પક્ષપાત ઘટાડવા વિવિધ સમૂહોમાં મોડલના પરિણામોનું મૂલ્યાંકન _______ નું ઉદાહરણ છે."
    },
    options: [
      { en: "accountability", hi: "accountability", gu: "accountability" },
      { en: "fairness", hi: "fairness", gu: "fairness" },
      { en: "privacy and security", hi: "privacy and security", gu: "privacy and security" },
      { en: "transparency", hi: "transparency", gu: "transparency" }
    ],
    answer: 1,
    exp: {
      en: "Fairness specifically focuses on equitable treatment and eliminating algorithmic bias across demographic groups.",
      hi: "Fairness सभी समूहों के साथ निष्पक्ष व्यवहार और पक्षपात हटाने पर केंद्रित है।",
      gu: "Fairness બધા સમૂહો સાથે સમાન વ્યવહાર અને પક્ષપાત દૂર કરવા પર ધ્યાન આપે છે."
    }
  },
  // Q25: Transparency
  {
    id: 25, domain: 1, type: "single",
    q: {
      en: "The Microsoft Responsible AI principle of transparency requires that AI systems _______.",
      hi: "Microsoft का Responsible AI सिद्धांत 'Transparency' कहता है कि AI सिस्टम को _______ होना चाहिए।",
      gu: "Microsoft નો 'Transparency' સિદ્ધાંત જણાવે છે કે AI સિસ્ટમ _______ હોવી જોઈએ."
    },
    options: [
      { en: "be explainable to users", hi: "यूज़र को समझाने योग्य (explainable)", gu: "યુઝરને સમજાવી શકાય તેવી (explainable)" },
      { en: "encrypt sensitive customer databases", hi: "संवेदनशील डेटाबेस एन्क्रिप्ट करे", gu: "સંવેદનશીલ ડેટાબેઝ એન્ક્રિપ્ટ કરે" },
      { en: "reduce bias across age groups", hi: "आयु समूहों में पक्षपात कम करे", gu: "ઉંમર મુજબ પક્ષપાત ઘટાડે" },
      { en: "enforce human-in-the-loop reviews", hi: "मानव समीक्षा लागू करे", gu: "માનવ સમીક્ષા લાગુ કરે" }
    ],
    answer: 0,
    exp: {
      en: "Transparency means making AI systems understandable/explainable and informing users when they interact with AI.",
      hi: "Transparency का मुख्य अर्थ AI सिस्टम को समझाने योग्य और स्पष्ट बनाना है।",
      gu: "Transparency નો અર્થ AI સિસ્ટમને સમજાવી શકાય તેવી અને સ્પષ્ટ બનાવવી છે."
    }
  },
  // Q26: Inclusiveness
  {
    id: 26, domain: 1, type: "single",
    q: {
      en: "Which task demonstrates the Microsoft Responsible AI principle of inclusiveness for a customer support app?",
      hi: "कस्टमर सपोर्ट ऐप में कौन-सा काम 'Inclusiveness' सिद्धांत का उदाहरण है?",
      gu: "કસ્ટમર સપોર્ટ એપમાં કયું કાર્ય 'Inclusiveness' સિદ્ધાંતનું ઉદાહરણ છે?"
    },
    options: [
      { en: "Encrypt customer records and use RBAC", hi: "डेटा एन्क्रिप्ट करना और RBAC लगाना", gu: "ડેટા એન્ક્રિપ્ટ કરવો અને RBAC મૂકવું" },
      { en: "Audit predictions across demographic groups", hi: "विभिन्न समूहों में पक्षपात की जाँच करना", gu: "વિવિધ જૂથોમાં પક્ષપાત તપાસવો" },
      { en: "Support multiple languages and screen readers", hi: "कई भाषाओं और स्क्रीन रीडर का समर्थन देना", gu: "અનેક ભાષાઓ અને સ્ક્રીન રીડર સપોર્ટ આપવો" },
      { en: "Explain how recommendations are produced", hi: "सुझाव कैसे बनते हैं यह समझाना", gu: "ભલામણ કેવી રીતે બને તે સમજાવવું" }
    ],
    answer: 2,
    exp: {
      en: "Inclusiveness ensures AI empowers everyone regardless of language, culture, or physical ability (e.g., screen readers, multilingual UI).",
      hi: "Inclusiveness का अर्थ है सभी भाषाओं और क्षमताओं वाले लोगों के लिए ऐप को सुलभ बनाना।",
      gu: "Inclusiveness એટલે દરેક ભાષા અને ક્ષમતા ધરાવતા લોકો માટે એપને સુલભ બનાવવી."
    }
  },
  // Q27: Producing new content -> GenAI
  {
    id: 27, domain: 1, type: "single",
    q: {
      en: "An AI workload that creates brand-new original content (text, code, images, or audio) from user input is _______.",
      hi: "यूज़र इनपुट से बिल्कुल नया कंटेंट (टेक्स्ट, कोड, इमेज, ऑडियो) बनाने वाला वर्कलोड _______ है।",
      gu: "યુઝર ઇનપુટથી એકદમ નવું કન્ટેન્ટ (ટેક્સ્ટ, કોડ, ઇમેજ, ઓડિયો) બનાવતો વર્કલોડ _______ છે."
    },
    options: [
      { en: "content understanding", hi: "content understanding", gu: "content understanding" },
      { en: "generative AI", hi: "generative AI", gu: "generative AI" },
      { en: "information extraction", hi: "information extraction", gu: "information extraction" },
      { en: "text analysis", hi: "text analysis", gu: "text analysis" }
    ],
    answer: 1,
    exp: {
      en: "Generative AI synthesizes new original content. The other three analyze or extract from existing content.",
      hi: "Generative AI नया कंटेंट बनाता है। बाकी तीनों पुराने डेटा का विश्लेषण करते हैं।",
      gu: "Generative AI નવું કન્ટેન્ટ બનાવે છે. બાકીના ત્રણ હાલના ડેટાનું વિશ્લેષણ કરે છે."
    }
  },
  // Q28: Fairness matrix
  {
    id: 28, domain: 1, type: "matrix",
    q: {
      en: "Select Yes or No for each statement about Fairness in AI:",
      hi: "AI में Fairness (निष्पक्षता) के बारे में हाँ या नहीं चुनें:",
      gu: "AI માં Fairness (નિષ્પક્ષતા) વિશે હા કે ના પસંદ કરો:"
    },
    statements: [
      { en: "Fairness can be achieved solely by maximizing overall model accuracy.", hi: "सिर्फ़ कुल accuracy बढ़ाकर fairness हासिल की जा सकती है।", gu: "ફક્ત કુલ accuracy વધારીને fairness મેળવી શકાય છે." },
      { en: "Evaluating outputs to identify and reduce demographic bias supports fairness.", hi: "विभिन्न समूहों में पक्षपात जाँचकर घटाना fairness का समर्थन करता है।", gu: "વિવિધ જૂથોમાં પક્ષપાત શોધીને ઘટાડવો fairness ને સમર્થન આપે છે." },
      { en: "Ensuring fairness means every user always receives the exact same output.", hi: "fairness का अर्थ है कि हर यूज़र को हमेशा एक जैसा उत्तर मिले।", gu: "fairness નો અર્થ છે કે દરેક યુઝરને હંમેશા એકસરખો જવાબ મળે." }
    ],
    answer: [false, true, false],
    exp: {
      en: "No — high overall accuracy can hide severe bias against smaller groups. Yes — testing across demographics reduces bias. No — fairness means equitable, not identical, answers.",
      hi: "नहीं — कुल accuracy अच्छी होने पर भी छोटे समूह के साथ पक्षपात हो सकता है। हाँ — जाँच ज़रूरी है। नहीं — एक जैसा उत्तर ज़रूरी नहीं।",
      gu: "ના — કુલ accuracy ઊંચી હોય તો પણ નાના જૂથ સાથે પક્ષપાત થઈ શકે. હા — તપાસ જરૂરી છે. ના — એકસરખો જવાબ જરૂરી નથી."
    }
  },
  // Q29: Async Content Understanding
  {
    id: 29, domain: 2, type: "single",
    q: {
      en: "When content is submitted to Azure Content Understanding in Foundry Tools, the analysis operation is _______.",
      hi: "जब Azure Content Understanding में डेटा भेजा जाता है, तो विश्लेषण प्रक्रिया _______ होती है।",
      gu: "જ્યારે Azure Content Understanding માં ડેટા મોકલાય છે, ત્યારે વિશ્લેષણ પ્રક્રિયા _______ હોય છે."
    },
    options: [
      { en: "synchronous", hi: "synchronous (सिंक्रोनस)", gu: "synchronous (સિંક્રોનસ)" },
      { en: "asynchronous", hi: "asynchronous (एसिंक्रोनस)", gu: "asynchronous (એસિંક્રોનસ)" },
      { en: "returned only as unstructured plain text", hi: "केवल सादे टेक्स्ट में लौटती है", gu: "ફક્ત સાદા ટેક્સ્ટમાં મળે છે" },
      { en: "limited to OCR-only processing", hi: "केवल OCR तक सीमित है", gu: "ફક્ત OCR સુધી મર્યાદિત છે" }
    ],
    answer: 1,
    exp: {
      en: "Azure Content Understanding runs as an asynchronous Long-Running Operation (LRO) returning a poller object (`begin_analyze()` → `poller.result()`).",
      hi: "यह asynchronous (LRO) प्रक्रिया है जो poller ऑब्जेक्ट लौटाती है (`begin_analyze()` → `poller.result()`)।",
      gu: "આ asynchronous (LRO) પ્રક્રિયા છે જે poller ઓબ્જેક્ટ આપે છે (`begin_analyze()` → `poller.result()`)."
    }
  },
  // Q30: Endpoint + auth credentials
  {
    id: 30, domain: 2, type: "single",
    q: {
      en: "After testing a deployed generative AI model in the Foundry playground, which information MUST your application include to call the model?",
      hi: "Foundry playground में टेस्ट करने के बाद, आपके ऐप को डिप्लॉय मॉडल कॉल करने के लिए क्या चाहिए?",
      gu: "Foundry playground માં ટેસ્ટ કર્યા પછી, તમારી એપને ડિપ્લોય મોડલ કોલ કરવા શું જોઈએ?"
    },
    options: [
      { en: "The exported playground chat history", hi: "playground चैट हिस्ट्री", gu: "playground ચેટ હિસ્ટ્રી" },
      { en: "The model training dataset", hi: "मॉडल का ट्रेनिंग डेटासेट", gu: "મોડલનો ટ્રેનિંગ ડેટાસેટ" },
      { en: "Only the Foundry project display name", hi: "केवल प्रोजेक्ट डिस्प्ले नाम", gu: "ફક્ત પ્રોજેક્ટ ડિસ્પ્લે નામ" },
      { en: "The model endpoint and authentication credentials", hi: "मॉडल एंडपॉइंट और ऑथेंटिकेशन क्रेडेंशियल", gu: "મોડલ એન્ડપોઇન્ટ અને ઓથેન્ટિકેશન ક્રેડેન્શિયલ" }
    ],
    answer: 3,
    exp: {
      en: "Every API call needs two essentials: WHERE to send the request (endpoint URL) and PROOF you are allowed to call it (API key or Entra ID credentials).",
      hi: "किसी भी API कॉल के लिए दो चीज़ें ज़रूरी हैं: Endpoint URL (कहाँ भेजना है) और Auth Credentials (अनुमति का प्रमाण)।",
      gu: "દરેક API કોલ માટે બે વસ્તુ જરૂરી છે: Endpoint URL (ક્યાં મોકલવું) અને Auth Credentials (મંજૂરીનો પુરાવો)."
    }
  },
  // Q31: Content Understanding matrix
  {
    id: 31, domain: 2, type: "matrix",
    q: {
      en: "Select Yes or No for each statement about Azure Content Understanding in Foundry Tools:",
      hi: "Azure Content Understanding के बारे में प्रत्येक कथन के लिए हाँ या नहीं चुनें:",
      gu: "Azure Content Understanding વિશે દરેક વિધાન માટે હા કે ના પસંદ કરો:"
    },
    statements: [
      { en: "It can analyze only PDF documents.", hi: "यह केवल PDF दस्तावेज़ ही विश्लेषित कर सकता है।", gu: "તે ફક્ત PDF દસ્તાવેજોનું જ વિશ્લેષણ કરી શકે છે." },
      { en: "Its results are returned in JSON format.", hi: "इसके परिणाम JSON फ़ॉर्मेट में लौटते हैं।", gu: "તેના પરિણામો JSON ફોર્મેટમાં મળે છે." },
      { en: "It can extract structured fields from scanned forms using built-in OCR.", hi: "यह बिल्ट-इन OCR से स्कैन फ़ॉर्म से structured फ़ील्ड निकाल सकता है।", gu: "તે બિલ્ટ-ઇન OCR થી સ્કેન ફોર્મમાંથી structured ફિલ્ડ્સ કાઢી શકે છે." }
    ],
    answer: [false, true, true],
    exp: {
      en: "No — it handles Documents, Images, Audio, and Video (not PDF-only). Yes — output is structured JSON. Yes — built-in OCR reads text before schema extraction.",
      hi: "नहीं — यह डॉक्यूमेंट, इमेज, ऑडियो और वीडियो चारों संभालता है। हाँ — आउटपुट JSON होता है। हाँ — इसमें OCR शामिल है।",
      gu: "ના — તે ડોક્યુમેન્ટ, ઇમેજ, ઓડિયો અને વીડિયો ચારેય સંભાળે છે. હા — આઉટપુટ JSON હોય છે. હા — તેમાં OCR સામેલ છે."
    }
  },
  // Q32: tool_choice matrix
  {
    id: 32, domain: 2, type: "matrix",
    q: {
      en: "Select Yes or No for each statement about `tool_choice` in Microsoft Foundry Agent Service:",
      hi: "Microsoft Foundry Agent Service में `tool_choice` के बारे में हाँ या नहीं चुनें:",
      gu: "Microsoft Foundry Agent Service માં `tool_choice` વિશે હા કે ના પસંદ કરો:"
    },
    statements: [
      { en: "Setting `tool_choice` to `auto` lets the agent decide whether to call a tool.", hi: "`tool_choice = auto` में एजेंट खुद तय करता है कि टूल चलाए या नहीं।", gu: "`tool_choice = auto` માં એજન્ટ પોતે નક્કી કરે છે કે ટૂલ કોલ કરવું કે નહીં." },
      { en: "Setting `tool_choice` to `none` means the model decides whether to call a tool.", hi: "`tool_choice = none` में मॉडल तय करता है कि टूल चलाए या नहीं।", gu: "`tool_choice = none` માં મોડલ નક્કી કરે છે કે ટૂલ કોલ કરવું કે નહીં." },
      { en: "Setting `tool_choice` to `required` ensures at least one tool is called each run.", hi: "`tool_choice = required` सुनिश्चित करता है कि हर रन में कम से कम एक टूल कॉल हो।", gu: "`tool_choice = required` ખાતરી કરે છે કે દરેક રનમાં ઓછામાં ઓછું એક ટૂલ કોલ થાય." }
    ],
    answer: [true, false, true],
    exp: {
      en: "Yes — `auto` lets the LLM decide. No — `none` completely blocks all tool calls. Yes — `required` forces at least one tool call.",
      hi: "हाँ — `auto` में एजेंट निर्णय लेता है। नहीं — `none` सभी टूल बंद कर देता है। हाँ — `required` टूल कॉल अनिवार्य करता है।",
      gu: "હા — `auto` માં એજન્ટ નિર્ણય લે છે. ના — `none` બધા ટૂલ બંધ કરે છે. હા — `required` ટૂલ કોલ ફરજિયાત કરે છે."
    }
  },
  // Q33: tool_choice required
  {
    id: 33, domain: 2, type: "single",
    q: {
      en: "You must ensure Agent1 ALWAYS invokes an Azure Function whenever responding to user input. What should `tool_choice` be set to?",
      hi: "आप चाहते हैं कि Agent1 हर बार यूज़र इनपुट पर Azure Function ज़रूर कॉल करे। `tool_choice` क्या होगा?",
      gu: "તમે ઇચ્છો છો કે Agent1 હંમેશા યુઝર ઇનપુટ પર Azure Function કોલ કરે. `tool_choice` શું રાખશો?"
    },
    options: [
      { en: "required", hi: "required", gu: "required" },
      { en: "auto", hi: "auto", gu: "auto" },
      { en: "none", hi: "none", gu: "none" }
    ],
    answer: 0,
    exp: {
      en: "`required` enforces mandatory tool execution on every turn.",
      hi: "`required` हर बार टूल कॉल करना अनिवार्य बनाता है।",
      gu: "`required` દરેક વખતે ટૂલ કોલ કરવું ફરજિયાત બનાવે છે."
    }
  },
  // Q34: Schema defines fields
  {
    id: 34, domain: 2, type: "single",
    q: {
      en: "_______ defines which fields to extract when analyzing content with Azure Content Understanding in Foundry Tools.",
      hi: "Azure Content Understanding में कौन-से फ़ील्ड निकालने हैं, यह _______ तय करता है।",
      gu: "Azure Content Understanding માં કયા ફિલ્ડ્સ કાઢવા છે, તે _______ નક્કી કરે છે."
    },
    options: [
      { en: "A keyword list", hi: "एक कीवर्ड सूची", gu: "કીવર્ડ લિસ્ટ" },
      { en: "OCR-only processing", hi: "केवल OCR प्रोसेसिंग", gu: "ફક્ત OCR પ્રોસેસિંગ" },
      { en: "A schema", hi: "एक स्कीमा (schema)", gu: "એક સ્કીમા (schema)" },
      { en: "A synchronous API call", hi: "सिंक्रोनस API कॉल", gu: "સિંક્રોનસ API કોલ" }
    ],
    answer: 2,
    exp: {
      en: "A schema declares target field names, data types (string/number/date), and descriptions for the analyzer to extract.",
      hi: "स्कीमा फ़ील्ड के नाम, डेटा टाइप और विवरण परिभाषित करता है।",
      gu: "સ્કીમા ફિલ્ડના નામ, ડેટા ટાઇપ અને વર્ણન વ્યાખ્યાયિત કરે છે."
    }
  },
  // Q35: Fastest multimodal message structure
  {
    id: 35, domain: 2, type: "single",
    q: {
      en: "You send both text and an image URL to a vision-enabled model and need the quickest response time. Which message structure should you send?",
      hi: "सबसे तेज़ उत्तर पाने के लिए vision-enabled मॉडल को टेक्स्ट और इमेज URL कैसे भेजें?",
      gu: "સૌથી ઝડપી જવાબ માટે vision-enabled મોડલને ટેક્સ્ટ અને ઇમેજ URL કેવી રીતે મોકલશો?"
    },
    options: [
      { en: "A system message containing both text and image items", hi: "टेक्स्ट और इमेज दोनों के साथ system मैसेज", gu: "ટેક્સ્ટ અને ઇમેજ બંને સાથે system મેસેજ" },
      { en: "A system message with text and a separate image request", hi: "system मैसेज में टेक्स्ट और अलग से इमेज", gu: "system મેસેજમાં ટેક્સ્ટ અને અલગથી ઇમેજ" },
      { en: "A user message with text and a separate image request", hi: "user मैसेज में टेक्स्ट और अलग से इमेज", gu: "user મેસેજમાં ટેક્સ્ટ અને અલગથી ઇમેજ" },
      { en: "A single user message containing both a text item and an image item in the content array", hi: "एक ही user मैसेज के content array में टेक्स्ट और इमेज दोनों", gu: "એક જ user મેસેજના content array માં ટેક્સ્ટ અને ઇમેજ બંને" }
    ],
    answer: 3,
    exp: {
      en: "Putting both text and image inside one `user` message requires only one network round trip (lowest latency) and uses the correct role (`user`, not `system`).",
      hi: "एक ही `user` मैसेज में दोनों भेजने से केवल एक राउंड-ट्रिप लगती है और सही रोल (`user`) उपयोग होता है।",
      gu: "એક જ `user` મેસેજમાં બંને મોકલવાથી માત્ર એક જ રાઉન્ડ-ટ્રિપ થાય છે અને સાચો રોલ (`user`) વપરાય છે."
    }
  },
  // Q36: Multimodal matrix
  {
    id: 36, domain: 2, type: "matrix",
    q: {
      en: "Select Yes or No for each statement about multimodal prompting:",
      hi: "मल्टीमोडल प्रॉम्प्टिंग के बारे में हाँ या नहीं चुनें:",
      gu: "મલ્ટીમોડલ પ્રોમ્પ્ટિંગ વિશે હા કે ના પસંદ કરો:"
    },
    statements: [
      { en: "In the Foundry playground, you can upload a local image and include text in the same prompt.", hi: "Foundry playground में आप लोकल इमेज और टेक्स्ट एक साथ भेज सकते हैं।", gu: "Foundry playground માં તમે લોકલ ઇમેજ અને ટેક્સ્ટ એકસાથે મોકલી શકો છો." },
      { en: "In the OpenAI Responses API, images can be supplied ONLY as base64-encoded data.", hi: "OpenAI Responses API में इमेज केवल base64 के रूप में ही दी जा सकती है।", gu: "OpenAI Responses API માં ઇમેજ ફક્ત base64 સ્વરૂપે જ આપી શકાય છે." },
      { en: "Image prompts work with a text-only model because the app layer handles vision.", hi: "टेक्स्ट-ओनली मॉडल भी इमेज समझ सकता है क्योंकि ऐप लेयर विज़न संभालता है।", gu: "ટેક્સ્ટ-ઓન્લી મોડલ પણ ઇમેજ સમજી શકે છે." }
    ],
    answer: [true, false, false],
    exp: {
      en: "Yes — Foundry playground supports multimodal uploads. No — public HTTP(S) URLs are also supported. No — you MUST deploy a multimodal/vision-enabled model.",
      hi: "हाँ — playground में अपलोड संभव है। नहीं — HTTP(S) URL भी चलता है। नहीं — vision-enabled मॉडल ज़रूरी है।",
      gu: "હા — playground માં અપલોડ શક્ય છે. ના — HTTP(S) URL પણ ચાલે છે. ના — vision-enabled મોડલ જરૂરી છે."
    }
  },
  // Q37: Transcription
  {
    id: 37, domain: 2, type: "single",
    q: {
      en: "Which feature of Azure Content Understanding converts voicemail audio recordings into written text?",
      hi: "Azure Content Understanding का कौन-सा फ़ीचर वॉइसमेल ऑडियो को लिखित टेक्स्ट में बदलता है?",
      gu: "Azure Content Understanding નું કયું ફીચર વોઇસમેલ ઓડિયોને લેખિત ટેક્સ્ટમાં ફેરવે છે?"
    },
    options: [
      { en: "Key phrase extraction", hi: "Key phrase extraction", gu: "Key phrase extraction" },
      { en: "Transcription", hi: "Transcription (ट्रांसक्रिप्शन)", gu: "Transcription (ટ્રાન્સક્રિપ્શન)" },
      { en: "Voice Live", hi: "Voice Live", gu: "Voice Live" },
      { en: "Optical character recognition (OCR)", hi: "Optical character recognition (OCR)", gu: "Optical character recognition (OCR)" }
    ],
    answer: 1,
    exp: {
      en: "Transcription converts spoken audio recordings into text. Voice Live is for live real-time conversations, OCR is for images, and key phrase extraction runs after text exists.",
      hi: "Transcription रिकॉर्ड किए गए ऑडियो को टेक्स्ट में बदलता है। Voice Live लाइव बातचीत के लिए है।",
      gu: "Transcription રેકોર્ડ કરેલા ઓડિયોને ટેક્સ્ટમાં બદલે છે. Voice Live લાઈવ વાતચીત માટે છે."
    }
  },
  // Q38: input_text / input_image match
  {
    id: 38, domain: 2, type: "match",
    q: {
      en: "Match each content block in the OpenAI Responses API `input` array to its correct `type` value:",
      hi: "OpenAI Responses API के `input` array में हर आइटम के लिए सही `type` चुनें:",
      gu: "OpenAI Responses API ના `input` array માં દરેક આઇટમ માટે સાચો `type` પસંદ કરો:"
    },
    choices: [
      { en: "input_image", hi: "input_image", gu: "input_image" },
      { en: "input_text", hi: "input_text", gu: "input_text" },
      { en: "input_url", hi: "input_url", gu: "input_url" },
      { en: "output_image", hi: "output_image", gu: "output_image" },
      { en: "output_text", hi: "output_text", gu: "output_text" }
    ],
    pairs: [
      { left: { en: "{\"type\": \"[____]\", \"text\": \"Describe this image.\"}", hi: "{\"type\": \"[____]\", \"text\": \"Describe this image.\"}", gu: "{\"type\": \"[____]\", \"text\": \"Describe this image.\"}" }, rightIndex: 1 },
      { left: { en: "{\"type\": \"[____]\", \"image_url\": image_url}", hi: "{\"type\": \"[____]\", \"image_url\": image_url}", gu: "{\"type\": \"[____]\", \"image_url\": image_url}" }, rightIndex: 0 }
    ],
    exp: {
      en: "In the Responses API input schema, text blocks use `input_text` and image blocks use `input_image` (even when passing a URL via `image_url`). There is no `input_url` type.",
      hi: "Responses API में टेक्स्ट के लिए `input_text` और इमेज के लिए `input_image` उपयोग होता है (`input_url` कोई टाइप नहीं है)।",
      gu: "Responses API માં ટેક્સ્ટ માટે `input_text` અને ઇમેજ માટે `input_image` વપરાય છે (`input_url` કોઈ ટાઇપ નથી)."
    }
  },
  // Q39: Audio analyzer
  {
    id: 39, domain: 2, type: "single",
    q: {
      en: "You need a transcript and structured details from voicemail recordings using Azure Content Understanding. Which analyzer type should you choose?",
      hi: "वॉइसमेल रिकॉर्डिंग से ट्रांसक्रिप्ट और structured जानकारी निकालने के लिए कौन-सा एनालाइज़र चुनेंगे?",
      gu: "વોઇસમેલ રેકોર્ડિંગમાંથી ટ્રાન્સક્રિપ્ટ અને structured વિગતો કાઢવા કયો એનાલાઈઝર પસંદ કરશો?"
    },
    options: [
      { en: "Document analyzer", hi: "Document analyzer", gu: "Document analyzer" },
      { en: "Video analyzer", hi: "Video analyzer", gu: "Video analyzer" },
      { en: "Audio analyzer", hi: "Audio analyzer", gu: "Audio analyzer" },
      { en: "Image analyzer", hi: "Image analyzer", gu: "Image analyzer" }
    ],
    answer: 2,
    exp: {
      en: "Voicemails are audio-only files, so the Audio analyzer is purpose-built for transcription and structured audio extraction.",
      hi: "वॉइसमेल ऑडियो फ़ाइल है, इसलिए Audio analyzer सबसे सही है।",
      gu: "વોઇસમેલ ઓડિયો ફાઇલ છે, તેથી Audio analyzer સૌથી યોગ્ય છે."
    }
  },
  // Q40: Two image formats multi-select
  {
    id: 40, domain: 2, type: "multi",
    q: {
      en: "In which TWO formats can you send images to a vision-enabled model in Microsoft Foundry? (Choose 2)",
      hi: "Microsoft Foundry के vision-enabled मॉडल को आप किन दो फ़ॉर्मेट में इमेज भेज सकते हैं? (2 चुनें)",
      gu: "Microsoft Foundry ના vision-enabled મોડલને તમે કયા બે ફોર્મેટમાં ઇમેજ મોકલી શકો છો? (2 પસંદ કરો)"
    },
    options: [
      { en: "A base64-encoded image data string", hi: "base64-encoded इमेज डेटा स्ट्रिंग", gu: "base64-encoded ઇમેજ ડેટા સ્ટ્રિંગ" },
      { en: "A JSON file describing the image", hi: "इमेज का वर्णन करने वाली JSON फ़ाइल", gu: "ઇમેજનું વર્ણન કરતી JSON ફાઇલ" },
      { en: "A UTF-8 text caption of the image", hi: "इमेज का UTF-8 टेक्स्ट कैप्शन", gu: "ઇમેજનું UTF-8 ટેક્સ્ટ કેપ્શન" },
      { en: "A publicly accessible HTTP(S) URL of the image", hi: "इमेज का पब्लिक HTTP(S) URL", gu: "ઇમેજનું પબ્લિક HTTP(S) URL" }
    ],
    answer: [0, 3],
    exp: {
      en: "Vision models require actual pixel data via either an inline base64 Data URL or a publicly accessible HTTP(S) URL.",
      hi: "विज़न मॉडल को असली इमेज डेटा चाहिए — या तो base64 स्ट्रिंग या पब्लिक HTTP(S) URL।",
      gu: "વિઝન મોડલને અસલ ઇમેજ ડેટા જોઈએ — કાં તો base64 સ્ટ્રિંગ અથવા પબ્લિક HTTP(S) URL."
    }
  },
  // Q41: Endpoint of the model
  {
    id: 41, domain: 2, type: "single",
    q: {
      en: "After deploying a vision-enabled GPT model in Microsoft Foundry, an external app should send requests to the _______.",
      hi: "मॉडल डिप्लॉय करने के बाद, एक बाहरी ऐप को रिक्वेस्ट _______ पर भेजनी चाहिए।",
      gu: "મોડલ ડિપ્લોય કર્યા પછી, બાહ્ય એપે રિક્વેસ્ટ _______ પર મોકલવી જોઈએ."
    },
    options: [
      { en: "endpoint of the model", hi: "मॉडल के endpoint पर", gu: "મોડલના endpoint પર" },
      { en: "evaluation pipeline of the model", hi: "evaluation pipeline पर", gu: "evaluation pipeline પર" },
      { en: "Foundry playground web page", hi: "Foundry playground वेब पेज पर", gu: "Foundry playground વેબ પેજ પર" },
      { en: "training dataset URL", hi: "ट्रेनिंग डेटासेट URL पर", gu: "ટ્રેનિંગ ડેટાસેટ URL પર" }
    ],
    answer: 0,
    exp: {
      en: "External applications communicate programmatically with the deployed model's API endpoint URL.",
      hi: "बाहरी ऐप हमेशा डिप्लॉय किए गए मॉडल के API endpoint URL पर रिक्वेस्ट भेजते हैं।",
      gu: "બાહ્ય એપ હંમેશા ડિપ્લોય કરેલા મોડલના API endpoint URL પર રિક્વેસ્ટ મોકલે છે."
    }
  },
  // Q42: SDK begin_analyze + poller.result
  {
    id: 42, domain: 2, type: "single",
    q: {
      en: "Which Python SDK workflow properly extracts fields from a PDF using Azure Content Understanding?",
      hi: "Azure Content Understanding के Python SDK से PDF से फ़ील्ड निकालने का सही तरीका कौन-सा है?",
      gu: "Azure Content Understanding ના Python SDK થી PDF માંથી ફિલ્ડ્સ કાઢવાની સાચી રીત કઈ છે?"
    },
    options: [
      { en: "Call analyze() synchronously and ignore polling", hi: "सिंक्रोनस analyze() कॉल करें", gu: "સિંક્રોનસ analyze() કોલ કરો" },
      { en: "Read extracted JSON fields from HTTP request headers", hi: "HTTP हेडर से JSON पढ़ें", gu: "HTTP હેડરમાંથી JSON વાંચો" },
      { en: "Call begin_analyze(), then call poller.result()", hi: "पहले begin_analyze(), फिर poller.result() कॉल करें", gu: "પહેલાં begin_analyze(), પછી poller.result() કોલ કરો" },
      { en: "Run OCR manually and parse every coordinate in code", hi: "मैन्युअल OCR से कोड में पार्स करें", gu: "મેન્યુઅલ OCR થી કોડમાં પાર્સ કરો" }
    ],
    answer: 2,
    exp: {
      en: "begin_analyze() starts the asynchronous LRO and returns a poller; poller.result() waits for completion and returns the structured JSON output.",
      hi: "begin_analyze() एसिंक्रोनस कार्य शुरू करता है और poller.result() अंतिम परिणाम लौटाता है।",
      gu: "begin_analyze() એસિંક્રોનસ કામ શરૂ કરે છે અને poller.result() અંતિમ પરિણામ આપે છે."
    }
  },
  // Q43: Foundry portal catalog matrix
  {
    id: 43, domain: 2, type: "matrix",
    q: {
      en: "Select Yes or No for each statement about the Microsoft Foundry portal model catalog:",
      hi: "Microsoft Foundry पोर्टल के मॉडल कैटलॉग के बारे में हाँ या नहीं चुनें:",
      gu: "Microsoft Foundry પોર્ટલના મોડલ કેટેલોગ વિશે હા કે ના પસંદ કરો:"
    },
    statements: [
      { en: "You must fine-tune a model before you can deploy it.", hi: "डिप्लॉय करने से पहले मॉडल को fine-tune करना अनिवार्य है।", gu: "ડિપ્લોય કરતા પહેલાં મોડલને fine-tune કરવું ફરજિયાત છે." },
      { en: "You can test a model from the catalog interactively only after deploying it.", hi: "कैटलॉग से मॉडल को आप डिप्लॉय करने के बाद ही टेस्ट कर सकते हैं।", gu: "કેટેલોગમાંથી મોડલને ડિપ્લોય કર્યા પછી જ ટેસ્ટ કરી શકાય છે." },
      { en: "You can deploy a catalog model only after retraining it.", hi: "कैटलॉग मॉडल केवल री-ट्रेन करने के बाद ही डिप्लॉय होता है।", gu: "કેટેલોગ મોડલ ફરી ટ્રેન કર્યા પછી જ ડિપ્લોય થાય છે." }
    ],
    answer: [false, true, false],
    exp: {
      en: "No — base catalog models deploy immediately out of the box. Yes — playgrounds require an active deployment to run inference. No — retraining/fine-tuning is optional.",
      hi: "नहीं — बेस मॉडल सीधे डिप्लॉय होते हैं। हाँ — टेस्ट करने के लिए सक्रिय डिप्लॉयमेंट चाहिए। नहीं — री-ट्रेनिंग वैकल्पिक है।",
      gu: "ના — બેઝ મોડલ સીધા ડિપ્લોય થાય છે. હા — ટેસ્ટ કરવા સક્રિય ડિપ્લોયમેન્ટ જોઈએ. ના — રી-ટ્રેનિંગ મરજિયાત છે."
    }
  },
  // Q44: Content item input_image
  {
    id: 44, domain: 2, type: "single",
    q: {
      en: "Which content item type provides an image for analysis in the Azure OpenAI Responses API?",
      hi: "Azure OpenAI Responses API में विश्लेषण के लिए इमेज देने हेतु कौन-सा content item उपयोग होता है?",
      gu: "Azure OpenAI Responses API માં વિશ્લેષણ માટે ઇમેજ આપવા કયું content item વપરાય છે?"
    },
    options: [
      { en: "image_generation", hi: "image_generation", gu: "image_generation" },
      { en: "output_image", hi: "output_image", gu: "output_image" },
      { en: "input_image", hi: "input_image", gu: "input_image" },
      { en: "image_base64", hi: "image_base64", gu: "image_base64" }
    ],
    answer: 2,
    exp: {
      en: "input_image denotes an image sent INTO the model for analysis. output_image represents generated output, not input.",
      hi: "विश्लेषण के लिए मॉडल में भेजी जाने वाली इमेज `input_image` होती है।",
      gu: "વિશ્લેષણ માટે મોડલમાં મોકલાતી ઇમેજ `input_image` હોય છે."
    }
  },
  // Q45: Match analyzer types
  {
    id: 45, domain: 2, type: "match",
    q: {
      en: "Match each content type to the correct Azure Content Understanding analyzer:",
      hi: "प्रत्येक कंटेंट प्रकार को सही Azure Content Understanding एनालाइज़र से मिलाएँ:",
      gu: "દરેક કન્ટેન્ટ પ્રકારને સાચા Azure Content Understanding એનાલાઈઝર સાથે જોડો:"
    },
    choices: [
      { en: "Audio analyzer", hi: "Audio analyzer", gu: "Audio analyzer" },
      { en: "Document analyzer", hi: "Document analyzer", gu: "Document analyzer" },
      { en: "Image analyzer", hi: "Image analyzer", gu: "Image analyzer" },
      { en: "Video analyzer", hi: "Video analyzer", gu: "Video analyzer" }
    ],
    pairs: [
      { left: { en: "Scanned invoices (PDF)", hi: "स्कैन किए गए इनवॉइस (PDF)", gu: "સ્કેન કરેલા ઇન્વોઇસ (PDF)" }, rightIndex: 1 },
      { left: { en: "Voicemail recordings (WAV)", hi: "वॉइसमेल रिकॉर्डिंग (WAV)", gu: "વોઇસમેલ રેકોર્ડિંગ (WAV)" }, rightIndex: 0 }
    ],
    exp: {
      en: "Scanned invoices use the Document analyzer (OCR + tables/fields). WAV voicemail recordings use the Audio analyzer (transcription + fields).",
      hi: "स्कैन इनवॉइस → Document analyzer; वॉइसमेल रिकॉर्डिंग → Audio analyzer।",
      gu: "સ્કેન ઇન્વોઇસ → Document analyzer; વોઇસમેલ રેકોર્ડિંગ → Audio analyzer."
    }
  },
  // Q46: Provision Foundry resource
  {
    id: 46, domain: 2, type: "single",
    q: {
      en: "You have an Azure subscription and want to use Azure Content Understanding in Foundry Tools to extract invoice data. What should you provision?",
      hi: "Azure Content Understanding उपयोग करने के लिए आपको Azure में क्या provision (बनाना) चाहिए?",
      gu: "Azure Content Understanding વાપરવા તમારે Azure માં શું provision (બનાવવું) જોઈએ?"
    },
    options: [
      { en: "Only a Microsoft Foundry project", hi: "केवल एक Microsoft Foundry प्रोजेक्ट", gu: "ફક્ત એક Microsoft Foundry પ્રોજેક્ટ" },
      { en: "An Azure OpenAI resource", hi: "एक Azure OpenAI रिसोर्स", gu: "એક Azure OpenAI રિસોર્સ" },
      { en: "A Microsoft Foundry resource", hi: "एक Microsoft Foundry रिसोर्स", gu: "એક Microsoft Foundry રિસોર્સ" },
      { en: "An Azure AI Search service", hi: "एक Azure AI Search सर्विस", gu: "એક Azure AI Search સેવા" }
    ],
    answer: 2,
    exp: {
      en: "Provision a Microsoft Foundry resource at the Azure subscription level to unlock Foundry Tools like Content Understanding.",
      hi: "Content Understanding जैसी Foundry Tools पाने के लिए Microsoft Foundry resource provision करें।",
      gu: "Content Understanding જેવા Foundry Tools માટે Microsoft Foundry resource provision કરો."
    }
  },
  // Q47: Local JPEG base64 Data URL
  {
    id: 47, domain: 2, type: "single",
    q: {
      en: "Your Python app sends a local JPEG image as binary data to a vision-enabled model. What format should `image_url` use?",
      hi: "लोकल JPEG इमेज को बाइनरी डेटा के रूप में भेजने के लिए `image_url` का सही फ़ॉर्मेट क्या है?",
      gu: "લોકલ JPEG ઇમેજને બાઇનરી ડેટા તરીકે મોકલવા `image_url` નું સાચું ફોર્મેટ શું છે?"
    },
    options: [
      { en: "data:image/jpeg;base64,<binary_image_data>", hi: "data:image/jpeg;base64,<binary_image_data>", gu: "data:image/jpeg;base64,<binary_image_data>" },
      { en: "file:///C:/images/photo.jpg", hi: "file:///C:/images/photo.jpg", gu: "file:///C:/images/photo.jpg" },
      { en: "C:\\images\\photo.jpg", hi: "C:\\images\\photo.jpg", gu: "C:\\images\\photo.jpg" },
      { en: "https://<storage>.blob.core.windows.net/<file>.jpg", hi: "https://<storage>.blob.core.windows.net/<file>.jpg", gu: "https://<storage>.blob.core.windows.net/<file>.jpg" }
    ],
    answer: 0,
    exp: {
      en: "The cloud API cannot access your local C: drive. To embed raw binary data inside the JSON request, use the Data URL schema: `data:image/jpeg;base64,<data>`.",
      hi: "क्लाउड API आपके कंप्यूटर की C: ड्राइव नहीं पढ़ सकता। बाइनरी डेटा भेजने के लिए `data:image/jpeg;base64,<data>` उपयोग करें।",
      gu: "ક્લાઉડ API તમારી C: ડ્રાઇવ વાંચી શકતું નથી. બાઇનરી ડેટા મોકલવા `data:image/jpeg;base64,<data>` વાપરો."
    }
  },
  // Q48: Speech synthesis (Bonus/ML blend + PDF Q48!)
  {
    id: 48, domain: 2, type: "single",
    q: {
      en: "You need to convert written customer notifications into natural-sounding spoken audio played over a phone system. Which Azure Speech capability should you use?",
      hi: "लिखित ग्राहक सूचनाओं को फ़ोन पर चलाने के लिए प्राकृतिक आवाज़ में बदलने हेतु किस क्षमता का उपयोग करेंगे?",
      gu: "લેખિત ગ્રાહક સૂચનાઓને ફોન પર વગાડવા કુદરતી અવાજમાં બદલવા કઈ Azure Speech ક્ષમતા વાપરશો?"
    },
    options: [
      { en: "Speech recognition (STT)", hi: "Speech recognition (STT)", gu: "Speech recognition (STT)" },
      { en: "Speech synthesis (TTS)", hi: "Speech synthesis (TTS)", gu: "Speech synthesis (TTS)" },
      { en: "Speaker recognition", hi: "Speaker recognition", gu: "Speaker recognition" },
      { en: "Speech translation", hi: "Speech translation", gu: "Speech translation" }
    ],
    answer: 1,
    exp: {
      en: "Speech synthesis (Text-to-Speech / TTS) converts written text into natural-sounding spoken audio. Speech recognition (STT) does the opposite (audio → text).",
      hi: "Speech synthesis (TTS) टेक्स्ट को आवाज़ में बदलता है। Speech recognition (STT) आवाज़ को टेक्स्ट में बदलता है।",
      gu: "Speech synthesis (TTS) ટેક્સ્ટને અવાજમાં ફેરવે છે. Speech recognition (STT) અવાજને ટેક્સ્ટમાં ફેરવે છે."
    }
  }
];
