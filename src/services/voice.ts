import { LanguageCode } from '../types';

// Phonetic fallback mappings when host operating system lacks native Hindi/Marathi/Telugu TTS voice packs
const PHONETIC_FALLBACKS: Record<LanguageCode, Record<string, string>> = {
  hi: {
    'मातृ सुरक्षा': 'Matri Suraksha',
    'मातृ रक्षा': 'Matri Raksha',
    'मातृ देखभाल / आपातकालीन सहायता': 'Matri Dekhbhal aur Aapatkalin Sahayata',
    'नया परीक्षण': 'Naya Parikshan',
    'सहेजे गए मामले': 'Saheje gaye mamle',
    'मातृ प्राथमिक चिकित्सा': 'Matri Prathmik Chikitsa',
    'आपातकालीन प्रेषण': 'Aapatkalin Vahan Dispatch',
    'उच्च जोखिम (RED)': 'Uchcha Jokhim RED. Emergency alert sent.',
    'मध्यम जोखिम (YELLOW)': 'Madhyam Jokhim YELLOW.',
    'कम जोखिम (GREEN)': 'Kam Jokhim GREEN.',
  },
  mr: {
    'मातृ सुरक्षा': 'Matri Suraksha',
    'मातृ रक्षा': 'Matri Raksha',
    'मातृ देखभाल / आपातकालीन सहायता': 'Mata Dekhbhal ani Aapatkalin Sahayata',
    'नया परीक्षण': 'Nave Parikshan',
    'सहेजे गए मामले': 'Saavlele kisse',
    'मातृ प्राथमिक चिकित्सा': 'Mata Prathmik Upchar',
    'आपातकालीन प्रेषण': 'Aapatkalin Seva Dispatch',
    'उच्च जोखिम (RED)': 'Uchcha Dhoka RED. Emergency alert sent.',
  },
  te: {
    'మాతృ సురక్ష': 'Matri Suraksha',
    'మాతృ రక్షణ': 'Matri Raksha',
    'మాతృ సంరక్షణ / అత్యవసర సాయం': 'Matri Samrakshana mariyu Atyavasara Saayam',
    'కొత్త పరీక్ష': 'Kotha Parikshana',
    'భద్రపరిచిన కేసులు': 'Bhadraparachina Cases',
    'మాతృ ప్రథమ చికిత్స': 'Tholi Chikitsha',
    'అత్యవసర రవాణా': 'Emergency Dispatch',
  },
  en: {}
};

export class VoiceEngine {
  private static synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  private static isListening = false;
  private static recognition: any = null;
  private static activeUtterance: SpeechSynthesisUtterance | null = null;
  private static audioCtx: AudioContext | null = null;

  private static initAudioCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  /**
   * Play a pleasant Web Audio API feedback sound (chime/beep)
   */
  public static playAudioFeedback(type: 'speech_start' | 'mic_start' | 'success' | 'error' = 'speech_start'): void {
    try {
      const ctx = this.initAudioCtx();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'mic_start') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(900, now + 0.15);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'speech_start') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(554.37, now + 0.2);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'success') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      }
    } catch (e) {
      console.warn('Web Audio Feedback error:', e);
    }
  }

  public static getLangBCP47(lang: LanguageCode): string {
    switch (lang) {
      case 'hi': return 'hi-IN';
      case 'mr': return 'mr-IN';
      case 'te': return 'te-IN';
      case 'en':
      default: return 'en-IN';
    }
  }

  /**
   * Finds the best voice matching target language or returns fallback voice
   */
  private static findBestVoice(lang: LanguageCode): { voice: SpeechSynthesisVoice | null; isNative: boolean } {
    if (!this.synth) return { voice: null, isNative: false };

    const voices = this.synth.getVoices();
    if (!voices || voices.length === 0) return { voice: null, isNative: false };

    const targetBCP47 = this.getLangBCP47(lang).toLowerCase();

    // 1. Try exact BCP47 match (e.g. hi-IN, mr-IN, te-IN)
    let matched = voices.find(v => v.lang.replace('_', '-').toLowerCase() === targetBCP47);
    if (matched) return { voice: matched, isNative: true };

    // 2. Try prefix match (e.g. 'hi', 'mr', 'te')
    matched = voices.find(v => v.lang.toLowerCase().startsWith(lang));
    if (matched) return { voice: matched, isNative: true };

    // 3. For Marathi or Telugu, try Hindi voice if available
    if (lang === 'mr' || lang === 'te') {
      matched = voices.find(v => v.lang.toLowerCase().startsWith('hi'));
      if (matched) return { voice: matched, isNative: true };
    }

    // 4. Try Indian English accent voice (en-IN)
    matched = voices.find(v => v.lang.replace('_', '-').toLowerCase().includes('en-in'));
    if (matched) return { voice: matched, isNative: false };

    // 5. Fallback to default browser voice
    matched = voices.find(v => v.default) || voices[0] || null;
    return { voice: matched, isNative: false };
  }

  /**
   * Text-To-Speech (TTS): Reads text aloud in selected regional Indian language accent.
   */
  public static speakText(text: string, lang: LanguageCode, onEnd?: () => void): void {
    this.playAudioFeedback('speech_start');

    if (!this.synth) {
      console.warn('Speech Synthesis not supported in this browser environment.');
      if (onEnd) onEnd();
      return;
    }

    try {
      this.synth.cancel();
      if (this.synth.paused) {
        this.synth.resume();
      }

      const { voice, isNative } = this.findBestVoice(lang);

      // Determine text to speak (native script or phonetic fallback for English voices)
      let textToSpeak = text;
      if (!isNative && lang !== 'en') {
        const fallbacks = PHONETIC_FALLBACKS[lang] || {};
        for (const [key, val] of Object.entries(fallbacks)) {
          if (text.includes(key)) {
            textToSpeak = textToSpeak.replace(key, val);
          }
        }
      }

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      this.activeUtterance = utterance;

      utterance.lang = isNative ? this.getLangBCP47(lang) : 'en-IN';
      utterance.rate = 0.92;
      utterance.pitch = 1.0;

      if (voice) {
        utterance.voice = voice;
      }

      utterance.onend = () => {
        this.activeUtterance = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        console.warn('TTS primary voice attempt notice:', e);
        // If native script failed (e.g. missing language pack), retry immediately with default voice and phonetic text
        if (isNative) {
          try {
            const fallbackUtterance = new SpeechSynthesisUtterance(textToSpeak);
            fallbackUtterance.lang = 'en-IN';
            fallbackUtterance.rate = 0.9;
            fallbackUtterance.onend = () => { if (onEnd) onEnd(); };
            this.synth?.speak(fallbackUtterance);
            return;
          } catch (err) {}
        }
        this.activeUtterance = null;
        if (onEnd) onEnd();
      };

      setTimeout(() => {
        if (this.synth) {
          this.synth.speak(utterance);
        }
      }, 50);

    } catch (err) {
      console.error('Error invoking speakText:', err);
      this.activeUtterance = null;
      if (onEnd) onEnd();
    }
  }

  public static stopSpeaking(): void {
    if (this.synth) {
      this.synth.cancel();
      this.activeUtterance = null;
    }
  }

  private static mediaStream: MediaStream | null = null;
  private static audioAnalyser: AnalyserNode | null = null;
  private static accumulatedTranscript: string = '';

  /**
   * Speech-To-Text (STT): Starts listening to ASHA worker speaking symptoms in Hindi, Marathi, Telugu, or English.
   */
  public static async startListening(
    lang: LanguageCode,
    onResult: (spokenText: string) => void,
    onError?: (err: string) => void,
    onEnd?: () => void,
    onInterimResult?: (interimText: string) => void
  ): Promise<boolean> {
    this.playAudioFeedback('mic_start');
    this.accumulatedTranscript = '';

    // 1. Request microphone permission explicitly via getUserMedia first
    if (typeof navigator !== 'undefined' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.mediaStream = stream;

        // Connect Web Audio API Analyser for audio presence detection
        try {
          const ctx = this.initAudioCtx();
          if (ctx) {
            const source = ctx.createMediaStreamSource(stream);
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 256;
            source.connect(analyser);
            this.audioAnalyser = analyser;
          }
        } catch (e) {
          console.warn('AudioAnalyser setup warning:', e);
        }
      } catch (err: any) {
        console.warn('Microphone permission denied:', err);
        const permErr = 'Microphone access blocked. Please click the lock/mic icon in browser address bar to allow.';
        if (onError) onError(permErr);
        if (onEnd) onEnd();
        return false;
      }
    }

    // 2. Initialize Web Speech API Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log('Native SpeechRecognition API missing. Using multi-language simulated input.');
      if (onError) onError('SpeechRecognition API missing in browser. Using simulation mode.');
      this.simulateSpeechInput(lang, onResult, onEnd);
      return false;
    }

    try {
      if (this.recognition) {
        try { this.recognition.abort(); } catch (e) {}
      }

      this.recognition = new SpeechRecognition();
      
      // Set language BCP-47 tag for recognition (hi-IN, mr-IN, te-IN, en-IN)
      const targetBCP47 = this.getLangBCP47(lang);
      this.recognition.lang = targetBCP47;
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;

      this.recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let newFinalText = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const res = event.results[i];
          if (res.isFinal) {
            newFinalText += res[0].transcript + ' ';
          } else {
            interimTranscript += res[0].transcript;
          }
        }

        if (newFinalText.trim()) {
          this.accumulatedTranscript += newFinalText;
          this.playAudioFeedback('success');
          onResult(this.accumulatedTranscript.trim());
        }

        if (onInterimResult) {
          const displayText = (this.accumulatedTranscript + interimTranscript).trim();
          if (displayText) {
            onInterimResult(displayText);
          }
        }
      };

      this.recognition.onerror = (event: any) => {
        const errType = event.error;
        console.warn('Speech Recognition event notice:', errType);

        if (errType === 'no-speech') {
          // Restart listening seamlessly if still in listening state
          if (this.isListening) {
            try { this.recognition.start(); } catch (e) {}
          }
          return;
        }

        if (errType === 'not-allowed' || errType === 'service-not-allowed') {
          if (onError) onError('Microphone access blocked in browser settings.');
          this.stopListening();
          return;
        }

        if (errType === 'network') {
          console.warn('Web Speech API network connection error. Using simulated fallback.');
          if (onError) onError('Cloud STT offline. Switching to simulated voice input.');
          this.stopListening();
          this.simulateSpeechInput(lang, onResult, onEnd);
          return;
        }

        if (errType !== 'aborted') {
          if (onError) onError(`Speech notice (${errType}). Using simulation.`);
          this.stopListening();
          this.simulateSpeechInput(lang, onResult, onEnd);
        }
      };

      this.recognition.onend = () => {
        // If continuous recognition stopped naturally but user is still in listening state, restart
        if (this.isListening) {
          try {
            this.recognition.start();
            return;
          } catch (e) {}
        }
        this.isListening = false;
        if (onEnd) onEnd();
      };

      this.isListening = true;
      this.recognition.start();
      return true;
    } catch (e: any) {
      console.warn('Speech recognition start exception:', e);
      if (onError) onError('Mic error. Using simulation mode.');
      this.simulateSpeechInput(lang, onResult, onEnd);
      return false;
    }
  }

  /**
   * Evaluates spoken symptom input or case details and provides immediate spoken voice guidance (TTS)
   * in the worker's selected language.
   */
  public static speakIncidentGuidance(
    spokenText: string,
    lang: LanguageCode
  ): { topic: string; guidanceText: string } {
    const lower = spokenText.toLowerCase();

    const incidentDict: Record<
      string,
      Record<LanguageCode, { topic: string; text: string }>
    > = {
      eclampsia: {
        en: {
          topic: 'Eclampsia / Seizures Protocol',
          text: 'Emergency Alert: Suspected Eclampsia or Convulsions. Place mother immediately on her left side. Ensure clear airway. Do not restrain during seizure. Call 108 emergency transport immediately.'
        },
        hi: {
          topic: 'आक्षेप / दौरे आपातकालीन नियम',
          text: 'आपातकालीन चेतावनी: दौरे का संदेह। मां को तुरंत बाईं करवट लेटाएं। वायुमार्ग साफ रखें। दौरे के समय जबरदस्ती न रोकें। 108 एम्बुलेंस तुरंत बुलाएं।'
        },
        mr: {
          topic: 'झटके आणि फिट्स उपचार',
          text: 'आणीबाणीचा इशारा: गरोदरपणात झटके किंवा फिट्सचा त्रास. माता तात्काळ डाव्या कुशीवर झोपवा. श्वासमार्ग मोकळा ठेवा. 108 ॲम्बुलन्स तात्काळ बोलवा.'
        },
        te: {
          topic: 'ఫిట్స్ అత్యవసర చికిత్స',
          text: 'అత్యవసర హెచ్చరిక: ఫిట్స్ మరియు మూర్ఛల ప్రమాదం. తల్లిని వెంటనే ఎడమ వైపు తిప్పి పడుకోబెట్టండి. శ్వాసమార్గాన్ని శుభ్రంగా ఉంచండి. 108 అంబులెన్స్‌ను వెంటనే పిలవండి.'
        }
      },
      bleeding: {
        en: {
          topic: 'Maternal Hemorrhage Protocol',
          text: 'Emergency Alert: Maternal Bleeding detected. Keep mother lying flat with legs elevated. Keep patient warm with blankets. Arrange immediate referral to First Referral Unit.'
        },
        hi: {
          topic: 'रक्तस्राव आपातकालीन प्रोटोकॉल',
          text: 'आपातकालीन चेतावनी: अत्यधिक रक्तस्राव। मां को सीधा लेटाकर पैर ऊपर उठाएं। मरीज को गर्म रखें और तुरंत अस्पताल भेजें।'
        },
        mr: {
          topic: 'अति रक्तस्राव उपचार नियम',
          text: 'आणीबाणीचा इशारा: अति रक्तस्राव. मातेला सरळ झोपवून पाय वर करा. मातेला उबदार ठेवा आणि तात्काळ रुग्णालयात पाठवा.'
        },
        te: {
          topic: 'అధిక రక్తస్రావం అత్యవసర చర్యలు',
          text: 'అత్యవసర హెచ్చరిక: అధిక రక్తస్రావం. తల్లిని నిటారుగా పడుకోబెట్టి కాళ్లను పైకి లేపండి. వెంటనే ఆసుపత్రికి పంపండి.'
        }
      },
      hypertension: {
        en: {
          topic: 'Severe Hypertension Guidance',
          text: 'Warning: Severe High Blood Pressure. Place patient in a quiet dark room. Monitor blood pressure every 15 minutes. Notify Medical Officer and prepare emergency referral.'
        },
        hi: {
          topic: 'उच्च रक्तचाप मार्गदर्शन',
          text: 'चेतावनी: गंभीर उच्च रक्तचाप। मरीज को शांत और अंधेरे कमरे में रखें। हर 15 मिनट में बीपी जांचें और मेडिकल ऑफिसर को सूचित करें।'
        },
        mr: {
          topic: 'उच्च रक्तदाब मार्गदर्शन',
          text: 'इशारा: गंभीर उच्च रक्तदाब. रुग्णाला शांत खोलीत ठेवा. दर १५ मिनिटांनी रक्तदाब तपासा आणि डॉक्टरांशी संपर्क साधा.'
        },
        te: {
          topic: 'తీవ్రమైన బిపి మార్గదర్శకాలు',
          text: 'హెచ్చరిక: తీవ్రమైన బిపి. రోగిని ప్రశాంతమైన గదిలో ఉంచండి. ప్రతి 15 నిమిషాలకు బిపి పరీక్షించండి.'
        }
      },
      default: {
        en: {
          topic: 'Voice Assistance',
          text: 'How can I help you? Please tell me the symptoms or emergency protocol you need assistance with.'
        },
        hi: {
          topic: 'ध्वनि सहायता',
          text: 'मैं आपकी क्या सहायता कर सकता हूँ? कृपया मातृ लक्षण या आपातकालीन सहायता के बारे में बताएं।'
        },
        mr: {
          topic: 'आवाज साहाय्य',
          text: 'मी तुम्हाला कशी मदत करू शकतो? कृपया मातेची लक्षणे किंवा आवश्यक मदत सांगा.'
        },
        te: {
          topic: 'వాయిస్ సహాయం',
          text: 'నేను మీకు ఎలా సహాయపడగలను? దయచేసి లక్షణాలు లేదా అత్యవసర సాయం గురించి చెప్పండి.'
        }
      }
    };

    let selectedKey = 'default';
    if (
      lower.includes('seizure') ||
      lower.includes('fits') ||
      lower.includes('convulsion') ||
      lower.includes('eclampsia') ||
      lower.includes('दौरे') ||
      lower.includes('झटके') ||
      lower.includes('फिट्स')
    ) {
      selectedKey = 'eclampsia';
    } else if (
      lower.includes('bleeding') ||
      lower.includes('blood') ||
      lower.includes('hemorrhage') ||
      lower.includes('रक्तस्राव') ||
      lower.includes('खून') ||
      lower.includes('రక్త')
    ) {
      selectedKey = 'bleeding';
    } else if (
      lower.includes('headache') ||
      lower.includes('bp') ||
      lower.includes('pressure') ||
      lower.includes('160') ||
      lower.includes('110') ||
      lower.includes('सिरदर्द') ||
      lower.includes('डोकेदुखी') ||
      lower.includes('रक्तदाब')
    ) {
      selectedKey = 'hypertension';
    }

    const info = incidentDict[selectedKey]?.[lang] || incidentDict[selectedKey].en;
    
    // Speak out the guidance text
    this.speakText(info.text, lang);

    return {
      topic: info.topic,
      guidanceText: info.text
    };
  }

  public static stopListening(): void {
    this.isListening = false;
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {}
      this.recognition = null;
    }

    if (this.mediaStream) {
      try {
        this.mediaStream.getTracks().forEach((track) => track.stop());
      } catch (e) {}
      this.mediaStream = null;
    }
    this.audioAnalyser = null;
  }

  /**
   * Multi-language simulated voice speech input for offline demo mode
   */
  private static simulateSpeechInput(
    lang: LanguageCode,
    onResult: (text: string) => void,
    onEnd?: () => void
  ): void {
    const sampleSymptoms: Record<LanguageCode, string[]> = {
      en: ['Severe headache, 160/110 BP', 'Vaginal bleeding', 'Seizures and dizziness'],
      hi: ['गंभीर सिरदर्द और 160/110 बीपी', 'योनि से रक्तस्राव', 'दौरे और अत्यधिक सूजन'],
      mr: ['तीव्र डोकेदुखी आणि उच्च रक्तदाब', 'योनीतून अति रक्तस्राव', 'झटके आणि अस्वस्थता'],
      te: ['తీవ్రమైన తలనొప్పి మరియు 160/110 BP', 'యోని నుండి అధిక రక్తస్రావం', 'ఫిట్స్ మరియు మైకం']
    };

    const choices = sampleSymptoms[lang] || sampleSymptoms.en;
    const randomChoice = choices[Math.floor(Math.random() * choices.length)];

    setTimeout(() => {
      this.playAudioFeedback('success');
      onResult(randomChoice);
      if (onEnd) onEnd();
    }, 1200);
  }
}

// Pre-warm Web Speech Synthesis voices on load
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

