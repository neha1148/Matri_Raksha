import 'package:flutter_test/flutter_test.dart';
import 'package:matri_suraksha_flutter/main.dart';

void main() {
  testWidgets('Matri Suraksha App smoke test', (WidgetTester tester) async {
    // Build MatriSurakshaApp and trigger a frame.
    await tester.pumpWidget(const MatriSurakshaApp());

    // Verify that the title or key action cards exist on the screen
    expect(find.textContaining('Matri Suraksha'), findsOneWidget);
    expect(find.textContaining('New Screening'), findsOneWidget);
    expect(find.textContaining('Saved Cases'), findsOneWidget);
  });
}
