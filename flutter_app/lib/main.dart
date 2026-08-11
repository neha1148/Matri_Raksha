import 'package:flutter/material.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:speech_to_text/speech_to_text.dart' as stt;

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Hive.initFlutter();
  await Hive.openBox('patient_cases');
  runApp(const MatriSurakshaApp());
}

class MatriSurakshaApp extends StatelessWidget {
  const MatriSurakshaApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Matri Suraksha (Matri Raksha)',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF1E88E5)),
        useMaterial3: true,
      ),
      home: const DashboardScreen(),
    );
  }
}

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  final FlutterTts _tts = FlutterTts();
  late stt.SpeechToText _speech;
  bool _isListening = false;
  String _listeningText = "Listening: [Symptom Name]...";
  bool _isOnlineSimulated = false;
  String _selectedLang = "EN";

  @override
  void initState() {
    super.initState();
    _speech = stt.SpeechToText();
  }

  void _speak(String text) async {
    await _tts.setLanguage(_selectedLang == "HI" ? "hi-IN" : "en-IN");
    await _tts.speak(text);
  }

  void _listen() async {
    if (!_isListening) {
      bool available = await _speech.initialize();
      if (available) {
        setState(() => _isListening = true);
        _speech.listen(onResult: (val) {
          setState(() {
            _listeningText = "Spoken: ${val.recognizedWords}";
          });
        });
      } else {
        setState(() {
          _listeningText = "Voice Input Simulated: Severe headache, 160/110 BP";
        });
      }
    } else {
      setState(() => _isListening = false);
      _speech.stop();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF4F6F9),
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 1,
        title: Column(
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  children: [
                    Icon(Icons.circle, size: 10, color: _isOnlineSimulated ? Colors.blue : Colors.green),
                    const SizedBox(width: 6),
                    Text(
                      _isOnlineSimulated ? "Online (Connected)" : "Offline Mode: ON",
                      style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: _isOnlineSimulated ? Colors.blue : Colors.green),
                    ),
                  ],
                ),
                const Icon(Icons.wifi_off, size: 16, color: Colors.grey),
              ],
            ),
            const Text(
              "AI SDG GLOBAL HACKATHON 2026",
              style: TextStyle(fontSize: 10, color: Colors.indigo, fontWeight: FontWeight.bold),
            ),
            const Text(
              "Matri Suraksha (Maternal Care)",
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.black87),
            ),
          ],
        ),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            Expanded(
              child: ListView(
                children: [
                  // Button 1 (Red): New Screening
                  _buildMenuButton(
                    context,
                    title: "New Screening",
                    icon: Icons.medical_services_outlined,
                    color: const Color(0xFFE53935),
                    onTap: () {
                      _speak("Opening New Screening Form");
                    },
                  ),
                  const SizedBox(height: 12),
                  // Button 2 (Blue): Saved Cases
                  _buildMenuButton(
                    context,
                    title: "Saved Cases",
                    icon: Icons.folder_open,
                    color: const Color(0xFF1E88E5),
                    onTap: () {
                      _speak("Opening Saved Cases database");
                    },
                  ),
                  const SizedBox(height: 12),
                  // Button 3 (Green): Maternal First-Aid
                  _buildMenuButton(
                    context,
                    title: "Maternal First-Aid",
                    icon: Icons.add_box,
                    color: const Color(0xFF43A047),
                    onTap: () {
                      _speak("Opening Maternal First Aid Reference Library");
                    },
                  ),
                  const SizedBox(height: 12),
                  // Button 4 (Yellow): Emergency Dispatch
                  _buildMenuButton(
                    context,
                    title: "Emergency Dispatch",
                    icon: Icons.local_hospital,
                    color: const Color(0xFFFDD835),
                    textColor: Colors.black87,
                    onTap: () {
                      _speak("Opening Emergency Transport Dispatch");
                    },
                  ),
                ],
              ),
            ),

            // Bottom Voice Dock matching image_5.png
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                boxShadow: const [BoxShadow(color: Colors.black12, blurRadius: 8)],
              ),
              child: Column(
                children: [
                  Row(
                    children: [
                      FloatingActionButton.small(
                        backgroundColor: _isListening ? Colors.red : Colors.white,
                        onPressed: _listen,
                        child: Icon(Icons.mic, color: _isListening ? Colors.white : Colors.blue),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                          decoration: BoxDecoration(
                            color: Colors.grey.shade100,
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Text(_listeningText, style: const TextStyle(fontSize: 12)),
                        ),
                      ),
                      IconButton(
                        icon: const Icon(Icons.volume_up),
                        onPressed: () => _speak("Matri Suraksha Offline Assistant"),
                      )
                    ],
                  ),
                  const SizedBox(height: 8),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text("Simulate Internet Connection", style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold)),
                      Switch(
                        value: _isOnlineSimulated,
                        onChanged: (val) => setState(() => _isOnlineSimulated = val),
                      ),
                    ],
                  )
                ],
              ),
            )
          ],
        ),
      ),
    );
  }

  Widget _buildMenuButton(
    BuildContext context, {
    required String title,
    required IconData icon,
    required Color color,
    Color textColor = Colors.white,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(14),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 18),
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(14),
          boxShadow: const [BoxShadow(color: Colors.black12, blurRadius: 4, offset: Offset(0, 2))],
        ),
        child: Row(
          children: [
            Icon(icon, color: textColor, size: 28),
            const SizedBox(width: 16),
            Text(
              title,
              style: TextStyle(color: textColor, fontSize: 18, fontWeight: FontWeight.bold),
            ),
          ],
        ),
      ),
    );
  }
}
