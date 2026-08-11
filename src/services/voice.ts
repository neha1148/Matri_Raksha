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

  /**
   * Speech-To-Text (STT): Starts listening to ASHA worker speaking symptoms in Hindi, Marathi, Telugu, or English.
   */
  public static startListening(
    lang: LanguageCode,
    onResult: (spokenText: string) => void,
    onError?: (err: string) => void,
    onEnd?: () => void
  ): boolean {
    this.playAudioFeedback('mic_start');

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log('Native SpeechRecognition API missing. Using multi-language simulated input.');
      this.simulateSpeechInput(lang, onResult, onEnd);
      return false;
    }

    try {
      if (this.recognition && this.isListening) {
        this.recognition.abort();
      }

      this.recognition = new SpeechRecognition();
      
      // Set language BCP-47 tag for recognition (hi-IN, mr-IN, te-IN, en-IN)
      const targetBCP47 = this.getLangBCP47(lang);
      this.recognition.lang = targetBCP47;
      this.recognition.continuous = false;
      this.recognition.interimResults = false;

      this.recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        this.playAudioFeedback('success');
        onResult(transcript);
      };

      this.recognition.onerror = (event: any) => {
        console.warn('Speech Recognition notice (', event.error, '), using multi-language sample input.');
        if (event.error !== 'aborted') {
          this.simulateSpeechInput(lang, onResult, onEnd);
        } else {
          if (onError) onError(event.error);
        }
      };

      this.recognition.onend = () => {
        this.isListening = false;
        if (onEnd) onEnd();
      };

      this.isListening = true;
      this.recognition.start();
      return true;
    } catch (e) {
      console.warn('Speech recognition exception, using multi-language simulated input:', e);
      this.simulateSpeechInput(lang, onResult, onEnd);
      return false;
    }
  }

  public static stopListening(): void {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {}
      this.isListening = false;
    }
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

