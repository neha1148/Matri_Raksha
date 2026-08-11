import os
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'''
        <w:tcMar {nsdecls("w")}>
            <w:top w:w="{top}" w:type="dxa"/>
            <w:bottom w:w="{bottom}" w:type="dxa"/>
            <w:left w:w="{left}" w:type="dxa"/>
            <w:right w:w="{right}" w:type="dxa"/>
        </w:tcMar>
    ''')
    tcPr.append(tcMar)

def add_callout_box(doc, text_list, title="KEY HIGHLIGHT", bg_hex="F1F5F9", border_hex="1E3A8A"):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    cell.width = Inches(6.5)
    set_cell_background(cell, bg_hex)
    set_cell_margins(cell, top=140, bottom=140, left=200, right=200)

    # Left border only
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'''
        <w:tcBorders {nsdecls("w")}>
            <w:top w:val="none"/>
            <w:left w:val="single" w:sz="36" w:space="0" w:color="{border_hex}"/>
            <w:bottom w:val="none"/>
            <w:right w:val="none"/>
        </w:tcBorders>
    ''')
    tcPr.append(borders)

    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(4)
    run_t = p.add_run(f"💡 {title}\n")
    run_t.bold = True
    run_t.font.name = "Calibri"
    run_t.font.size = Pt(11)
    run_t.font.color.rgb = RGBColor.from_string(border_hex)

    for item in text_list:
        p_item = cell.add_paragraph()
        p_item.paragraph_format.space_before = Pt(2)
        p_item.paragraph_format.space_after = Pt(2)
        run_i = p_item.add_run(item)
        run_i.font.name = "Calibri"
        run_i.font.size = Pt(10)
        run_i.font.color.rgb = RGBColor(30, 41, 59)

    # Empty spacing after table
    p_space = doc.add_paragraph()
    p_space.paragraph_format.space_before = Pt(0)
    p_space.paragraph_format.space_after = Pt(6)

def style_heading_1(p, text):
    p.paragraph_format.space_before = Pt(16)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(18)
    run.bold = True
    run.font.color.rgb = RGBColor(30, 58, 138) # Deep Blue

def style_heading_2(p, text):
    p.paragraph_format.space_before = Pt(12)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(14)
    run.bold = True
    run.font.color.rgb = RGBColor(13, 148, 136) # Teal Accent

def style_heading_3(p, text):
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.font.name = "Calibri"
    run.font.size = Pt(12)
    run.bold = True
    run.font.color.rgb = RGBColor(71, 85, 105) # Slate Gray

def add_body_p(doc, text, bold_prefix=""):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.line_spacing = 1.15
    if bold_prefix:
        r_b = p.add_run(bold_prefix)
        r_b.bold = True
        r_b.font.name = "Calibri"
        r_b.font.size = Pt(11)
        r_b.font.color.rgb = RGBColor(15, 23, 42)
    r_t = p.add_run(text)
    r_t.font.name = "Calibri"
    r_t.font.size = Pt(11)
    r_t.font.color.rgb = RGBColor(30, 41, 59)
    return p

def add_bullet_p(doc, text, bold_prefix=""):
    p = doc.add_paragraph(style='List Bullet')
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.line_spacing = 1.15
    if bold_prefix:
        r_b = p.add_run(bold_prefix)
        r_b.bold = True
        r_b.font.name = "Calibri"
        r_b.font.size = Pt(10.5)
        r_b.font.color.rgb = RGBColor(15, 23, 42)
    r_t = p.add_run(text)
    r_t.font.name = "Calibri"
    r_t.font.size = Pt(10.5)
    r_t.font.color.rgb = RGBColor(30, 41, 59)
    return p

def main():
    doc = Document()
    
    # Page Margins (1 inch = 72 pt = 1440 dxa)
    sections = doc.sections
    for s in sections:
        s.top_margin = Inches(1)
        s.bottom_margin = Inches(1)
        s.left_margin = Inches(1)
        s.right_margin = Inches(1)

    # ---------------------------------------------------------
    # COVER / HEADER SECTION
    # ---------------------------------------------------------
    title_p = doc.add_paragraph()
    title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_p.paragraph_format.space_before = Pt(10)
    title_p.paragraph_format.space_after = Pt(4)
    
    t_run = title_p.add_run("🌸 MATRI SURAKSHA (मातृ सुरक्षा)\n")
    t_run.bold = True
    t_run.font.name = "Calibri"
    t_run.font.size = Pt(24)
    t_run.font.color.rgb = RGBColor(30, 58, 138) # Deep Navy Blue

    sub_run = title_p.add_run("Offline-First Maternal Emergency Support & Triage System for ASHA Workers\n")
    sub_run.bold = True
    sub_run.font.name = "Calibri"
    sub_run.font.size = Pt(14)
    sub_run.font.color.rgb = RGBColor(13, 148, 136) # Teal Accent

    meta_run = title_p.add_run("INNOVATE 4 IMPACT: AI4SDG Global Hackathon 2026 | Problem Statement ID: PS-B02\nTargeting UN SDG 3: Good Health & Well-Being (Target 3.1: Reduce Maternal Mortality)")
    meta_run.font.name = "Calibri"
    meta_run.font.size = Pt(10.5)
    meta_run.font.italic = True
    meta_run.font.color.rgb = RGBColor(100, 116, 139)

    doc.add_paragraph().paragraph_format.space_after = Pt(6)

    # Metadata Table
    table = doc.add_table(rows=6, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    
    headers_data = [
        ("Project Title:", "Matri Suraksha (Matri Raksha) / Maternal Emergency Care"),
        ("Problem Statement ID:", "PS-B02 (Theme: Healthcare, Wellbeing & Accessibility)"),
        ("Target End-Users:", "ASHA Workers (Accredited Social Health Activists), ANMs, PHC Medical Officers"),
        ("Primary Goal:", "Identify maternal danger signs offline, guide first-aid, & coordinate emergency 108 dispatch"),
        ("Technologies Used:", "React 18, Vite, TypeScript, Dart / Flutter, Web Speech API, IndexedDB, CSS3"),
        ("Deployment Target:", "Progressive Web App (PWA) & Standalone Android APK (Low-Resource Smartphones)")
    ]

    for idx, (k, v) in enumerate(headers_data):
        row = table.rows[idx]
        cell_k, cell_v = row.cells[0], row.cells[1]
        
        cell_k.width = Inches(2.2)
        cell_v.width = Inches(4.3)

        set_cell_margins(cell_k, top=80, bottom=80, left=120, right=120)
        set_cell_margins(cell_v, top=80, bottom=80, left=120, right=120)

        bg_col = "F8FAFC" if idx % 2 == 0 else "FFFFFF"
        set_cell_background(cell_k, "E2E8F0")
        set_cell_background(cell_v, bg_col)

        pk = cell_k.paragraphs[0]
        pk.paragraph_format.space_after = Pt(0)
        rk = pk.add_run(k)
        rk.bold = True
        rk.font.name = "Calibri"
        rk.font.size = Pt(10)
        rk.font.color.rgb = RGBColor(15, 23, 42)

        pv = cell_v.paragraphs[0]
        pv.paragraph_format.space_after = Pt(0)
        rv = pv.add_run(v)
        rv.font.name = "Calibri"
        rv.font.size = Pt(10)
        rv.font.color.rgb = RGBColor(30, 41, 59)

    doc.add_paragraph().paragraph_format.space_after = Pt(10)

    # ---------------------------------------------------------
    # SECTION 1: PROBLEM STATEMENT & CONTEXT
    # ---------------------------------------------------------
    style_heading_1(doc.add_paragraph(), "1. Problem Statement & Background Context")
    
    add_body_p(doc, 
        "ASHA (Accredited Social Health Activist) workers are frontline community health workers responsible for monitoring maternal and child health across over 600,000 rural villages in India. However, ASHA workers operate under severe operational constraints, frequently assessing pregnant women in remote geographic areas with zero internet connectivity, limited medical equipment, and minimal immediate access to specialist doctors.",
        bold_prefix="Background & Clinical Reality: ")

    add_body_p(doc,
        "Critical obstetric danger signs—such as severe pre-eclampsia/eclampsia (hypertensive crisis), postpartum hemorrhage (PPH), obstructed or prolonged labor, severe systemic infections/sepsis, and severe anemia—are frequently not recognized early enough. Furthermore, when clinical red flags appear, vital health data must be communicated through fragmented, informal channels (e.g., verbal word-of-mouth or paper registers), causing catastrophic delays in emergency decision-making, medical officer review, and emergency transport dispatch.",
        bold_prefix="The Maternal Health Crisis: ")

    add_callout_box(doc, [
        "• Problem Statement ID: PS-B02",
        "• Hackathon Theme: Healthcare, Wellbeing & Accessibility (AI4SDG Global Hackathon 2026)",
        "• Core Objective: Create an offline-first decision-support tool that helps ASHA workers identify maternal danger signs at the point of care, guide approved first-response actions, preserve information locally, notify medical officers when connectivity returns, and coordinate urgent transport to an appropriate facility."
    ], title="OFFICIAL HACKATHON PROBLEM STATEMENT (PS-B02)", bg_hex="FEF2F2", border_hex="DC2626")

    # ---------------------------------------------------------
    # SECTION 2: THE PROPOSED SOLUTION
    # ---------------------------------------------------------
    style_heading_1(doc.add_paragraph(), "2. The Proposed Solution: Matri Suraksha")

    add_body_p(doc,
        "Matri Suraksha (मातृ सुरक्षा) is an offline-first, multilingual clinical decision-support and emergency dispatch platform engineered specifically for low-resource rural healthcare workers. It converts complex clinical triage protocols into an intuitive, zero-latency digital workflow accessible via standard low-cost Android smartphones and web browsers.",
        bold_prefix="System Overview: ")

    style_heading_2(doc.add_paragraph(), "Core Functional Architecture & Key Pillars")

    add_bullet_p(doc,
        "Evaluates maternal systolic/diastolic blood pressure, hemoglobin concentration (g/dL), gestational age (weeks), swelling/edema, severe headache, epigastric pain, visual disturbances, and vaginal bleeding. Automatically categorizes risk into HIGH RISK (RED), MODERATE RISK (YELLOW), and LOW RISK (GREEN) using standardized WHO/National Health Mission clinical decision algorithms.",
        bold_prefix="1. Offline Point-of-Care Clinical Triage: ")

    add_bullet_p(doc,
        "Incorporates real-time Speech-to-Text (STT) and natural Text-to-Speech (TTS) voice engines operating in English, Hindi (हिन्दी), Marathi (मराठी), and Telugu (తెలుగు). ASHA workers can dictate symptoms verbally in their local dialect, and receive spoken audio instructions via built-in voice feedback chimes.",
        bold_prefix="2. Multilingual Voice-First Interface: ")

    add_bullet_p(doc,
        "Provides visual, step-by-step emergency first-aid protocols (including uterine fundal massage techniques, left-lateral positioning for eclampsia, airway management, and hydration) allowing ASHA workers to stabilize patients while emergency assistance is en route.",
        bold_prefix="3. Interactive Emergency First-Aid Protocols: ")

    add_bullet_p(doc,
        "Features one-tap direct hotline dialing to Primary Health Center (PHC) Medical Officers and automated 108 emergency transport referral generation with estimated arrival times (ETA) and GPS patient location tagging.",
        bold_prefix="4. 108 Emergency Dispatch & MO Referral Hotline: ")

    add_bullet_p(doc,
        "Utilizes client-side IndexedDB database storage to guarantee 100% functionality without internet. When cellular or Wi-Fi connectivity is detected, a background sync engine automatically uploads saved patient cases to the central hospital portal.",
        bold_prefix="5. Local Encrypted Storage & Background Sync Engine: ")

    # Insert Architecture Diagram
    arch_img_path = r"c:\Users\adity\.gemini\antigravity-ide\scratch\matri-suraksha-app\architecture_diagram.png"
    if os.path.exists(arch_img_path):
        p_img = doc.add_paragraph()
        p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_img.paragraph_format.space_before = Pt(8)
        p_img.paragraph_format.space_after = Pt(4)
        run_img = p_img.add_run()
        run_img.add_picture(arch_img_path, width=Inches(6.2))
        
        p_cap = doc.add_paragraph()
        p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_cap.paragraph_format.space_before = Pt(0)
        p_cap.paragraph_format.space_after = Pt(10)
        r_cap = p_cap.add_run("Figure 1: Matri Suraksha Offline-First End-to-End System Architecture")
        r_cap.font.name = "Calibri"
        r_cap.font.size = Pt(9.5)
        r_cap.font.italic = True
        r_cap.font.color.rgb = RGBColor(100, 116, 139)

    # ---------------------------------------------------------
    # SECTION 3: USED LANGUAGES & FRAMEWORKS
    # ---------------------------------------------------------
    style_heading_1(doc.add_paragraph(), "3. Languages & Frameworks Specification")

    add_body_p(doc,
        "The Matri Suraksha software architecture has been engineered for maximum performance, multi-platform accessibility, and extreme fault tolerance. Below is a detailed breakdown of the programming languages, libraries, and frameworks utilized across the codebase:",
        bold_prefix="Technology Stack Rationale: ")

    # Table of Languages and Frameworks
    tech_table = doc.add_table(rows=1, cols=3)
    tech_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr_cells = tech_table.rows[0].cells
    hdr_titles = ["Technology / Tool", "Category & Version", "Role & Implementation Details"]
    widths = [Inches(1.8), Inches(1.6), Inches(3.1)]
    
    for idx, name in enumerate(hdr_titles):
        hdr_cells[idx].width = widths[idx]
        set_cell_background(hdr_cells[idx], "1E3A8A")
        set_cell_margins(hdr_cells[idx], top=100, bottom=100, left=120, right=120)
        p = hdr_cells[idx].paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(name)
        r.bold = True
        r.font.name = "Calibri"
        r.font.size = Pt(10)
        r.font.color.rgb = RGBColor(255, 255, 255)

    tech_data = [
        ("TypeScript", "Programming Language (v5.x)", "Powers core clinical triage algorithms, state management, strict type definitions (TriageResult, PatientCase), and data service wrappers."),
        ("JavaScript (ES6+)", "Programming Language", "Executes browser web APIs, async event loops, Web Speech API integration, IndexedDB database transactions, and background worker logic."),
        ("HTML5 & CSS3", "Markup & Styling", "Custom glassmorphism design system, high-contrast dark/light responsive layout, micro-animations, and touch-optimized buttons for mobile viewports."),
        ("Dart", "Programming Language (v3.x)", "Powers the mobile sub-project (flutter_app/lib/main.dart), compiling natively to ARM binaries for low-cost Android mobile devices."),
        ("React 18", "Frontend Framework", "Modular UI component library structuring NewScreeningForm, RiskResult, MaternalFirstAid, EmergencyDispatch, and SavedCases components."),
        ("Vite", "Build Tool & Dev Server", "Ultra-fast frontend build engine enabling Instant Hot Module Replacement (HMR) and optimized Progressive Web App (PWA) asset bundling."),
        ("Flutter SDK", "Cross-Platform Framework", "Provides multi-platform mobile application rendering, offline UI state persistence, and native Android device capabilities."),
        ("Web Speech API", "Voice Engine", "Browser-native SpeechRecognition (STT) and SpeechSynthesis (TTS) handling voice symptom input and regional spoken audio guidance."),
        ("IndexedDB / LocalStorage", "On-Device Database", "Provides zero-latency client-side encrypted persistent storage for patient screening cases when offline.")
    ]

    for idx, (t, c, d) in enumerate(tech_data):
        row = tech_table.add_row()
        c0, c1, c2 = row.cells[0], row.cells[1], row.cells[2]
        c0.width, c1.width, c2.width = widths[0], widths[1], widths[2]
        
        bg_c = "F8FAFC" if idx % 2 == 0 else "FFFFFF"
        set_cell_background(c0, bg_c)
        set_cell_background(c1, bg_c)
        set_cell_background(c2, bg_c)

        set_cell_margins(c0, top=70, bottom=70, left=100, right=100)
        set_cell_margins(c1, top=70, bottom=70, left=100, right=100)
        set_cell_margins(c2, top=70, bottom=70, left=100, right=100)

        p0 = c0.paragraphs[0]
        p0.paragraph_format.space_after = Pt(0)
        r0 = p0.add_run(t)
        r0.bold = True
        r0.font.name = "Calibri"
        r0.font.size = Pt(9.5)
        r0.font.color.rgb = RGBColor(15, 23, 42)

        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_after = Pt(0)
        r1 = p1.add_run(c)
        r1.font.name = "Calibri"
        r1.font.size = Pt(9.5)
        r1.font.color.rgb = RGBColor(71, 85, 105)

        p2 = c2.paragraphs[0]
        p2.paragraph_format.space_after = Pt(0)
        r2 = p2.add_run(d)
        r2.font.name = "Calibri"
        r2.font.size = Pt(9.5)
        r2.font.color.rgb = RGBColor(30, 41, 59)

    doc.add_paragraph().paragraph_format.space_after = Pt(10)

    # ---------------------------------------------------------
    # SECTION 4: VISUAL VIDEO STEPS FOR EMERGENCY SITUATIONS
    # ---------------------------------------------------------
    style_heading_1(doc.add_paragraph(), "4. Visual & Video-Guided Emergency First-Aid Protocols")

    add_body_p(doc,
        "To empower ASHA workers to act decisively during life-threatening obstetric emergencies before an ambulance arrives, Matri Suraksha incorporates a dedicated Visual & Audio First-Aid Module. Each emergency condition features step-by-step visual illustrations, simple numbered instructions, and single-tap audio speech synthesis playback in the user's regional language.",
        bold_prefix="ASHA Training & Point-of-Care Assistance: ")

    style_heading_2(doc.add_paragraph(), "Step-by-Step Visual Protocol Specifications")

    # Protocol 1
    style_heading_3(doc.add_paragraph(), "Protocol A: Eclampsia & Severe Pre-Eclampsia (Seizures / BP ≥ 140/90 or 160/110)")
    add_bullet_p(doc, "Move the mother onto a safe, soft surface immediately (bed or floor padded with folded blankets) to protect against physical impact injuries during convulsions.", bold_prefix="Step 1 (Safety Position): ")
    add_bullet_p(doc, "Position the patient strictly on her LEFT SIDE (Left Lateral Recovery Position). This prevents compression of the inferior vena cava by the gravid uterus, ensuring uninterrupted placental blood flow and preventing aspiration of fluids.", bold_prefix="Step 2 (Left Lateral Position): ")
    add_bullet_p(doc, "Ensure a clear airway by gently tilting the head back and lifting the chin. Do not insert fingers or hard objects into the patient's mouth.", bold_prefix="Step 3 (Airway Management): ")
    add_bullet_p(doc, "Dim room lighting and turn off loud sound sources; severe pre-eclampsia patients suffer extreme neuromuscular irritability where visual/auditory stimuli can trigger acute seizures.", bold_prefix="Step 4 (Environmental Control): ")
    add_bullet_p(doc, "Tap 'Send Emergency Alert to MO' and initiate 108 Emergency Transport dispatch immediately.", bold_prefix="Step 5 (Emergency Dispatch): ")

    # Protocol 2
    style_heading_3(doc.add_paragraph(), "Protocol B: Postpartum Hemorrhage (PPH / Heavy Bleeding)")
    add_bullet_p(doc, "Perform immediate firm, continuous UTERINE FUNDAL MASSAGE in a circular motion over the mother's lower abdomen until the uterus becomes firm and contracted (feeling like a hard ball).", bold_prefix="Step 1 (Fundal Massage): ")
    add_bullet_p(doc, "Place the mother flat on her back with her legs elevated 30 degrees (Modified Trendelenburg Position) to boost venous return to vital organs.", bold_prefix="Step 2 (Anti-Shock Positioning): ")
    add_bullet_p(doc, "Keep the patient warm using dry blankets; hypothermia severely impairs blood clotting cascades.", bold_prefix="Step 3 (Thermal Protection): ")
    add_bullet_p(doc, "Administer oral Misoprostol tablets (600 mcg sublingually) if authorized under state NHM frontline health worker protocols.", bold_prefix="Step 4 (Uterotonic Protocol): ")
    add_bullet_p(doc, "Urgent dispatch to nearest facility with blood bank capability.", bold_prefix="Step 5 (Facility Transfer): ")

    # Protocol 3
    style_heading_3(doc.add_paragraph(), "Protocol C: Obstructed / Prolonged Labor")
    add_bullet_p(doc, "Monitor contraction frequency and assess maternal exhaustion, dehydration, and fetal movement.", bold_prefix="Step 1 (Labor Monitoring): ")
    add_bullet_p(doc, "Do NOT encourage bearing down or pushing if the cervix is not fully dilated or if fetal head engagement is obstructed.", bold_prefix="Step 2 (Maternal Guidance): ")
    add_bullet_p(doc, "Encourage the mother to rest in the left lateral position between contractions and offer small sips of oral rehydration fluids.", bold_prefix="Step 3 (Positioning & Hydration): ")
    add_bullet_p(doc, "Immediate transfer to a First Referral Unit (FRU) equipped for emergency Comprehensive Emergency Obstetric Care (CEmOC) and C-Section.", bold_prefix="Step 4 (Immediate Referral): ")

    # Insert Emergency Video Workflow Diagram
    video_img_path = r"c:\Users\adity\.gemini\antigravity-ide\scratch\matri-suraksha-app\emergency_video_workflow.png"
    if os.path.exists(video_img_path):
        p_img2 = doc.add_paragraph()
        p_img2.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_img2.paragraph_format.space_before = Pt(8)
        p_img2.paragraph_format.space_after = Pt(4)
        run_img2 = p_img2.add_run()
        run_img2.add_picture(video_img_path, width=Inches(6.2))
        
        p_cap2 = doc.add_paragraph()
        p_cap2.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_cap2.paragraph_format.space_before = Pt(0)
        p_cap2.paragraph_format.space_after = Pt(10)
        r_cap2 = p_cap2.add_run("Figure 2: ASHA Worker Interactive Visual & Audio Emergency Workflow")
        r_cap2.font.name = "Calibri"
        r_cap2.font.size = Pt(9.5)
        r_cap2.font.italic = True
        r_cap2.font.color.rgb = RGBColor(100, 116, 139)

    # ---------------------------------------------------------
    # SECTION 5: FUTURE SCOPE WITH AI INTEGRATION
    # ---------------------------------------------------------
    style_heading_1(doc.add_paragraph(), "5. Future Scope: Advanced AI & Machine Learning Integration")

    add_body_p(doc,
        "While the current implementation of Matri Suraksha delivers robust rule-based clinical decision support offline, the long-term vision incorporates state-of-the-art Edge AI, multimodal small language models (SLMs), and computer vision directly on mobile hardware. This will transform the app into an autonomous AI clinical assistant for rural health workers.",
        bold_prefix="Next-Generation Roadmap: ")

    style_heading_2(doc.add_paragraph(), "Key AI Innovation Pillars for Future Releases")

    add_bullet_p(doc,
        "Deployment of lightweight, quantized Small Language Models (SLMs such as Gemini Nano or MediaPipe LLM Inference Engine) executing entirely on-device without cloud connectivity. ASHA workers can converse naturally in non-standard rural dialects (e.g., Bhojpuri, Maithili, Santhali, Chhattisgarhi), and the AI will extract structured clinical vitals and symptom severity automatically.",
        bold_prefix="1. On-Device Edge SLMs & Dialect AI: ")

    add_bullet_p(doc,
        "Integrating smartphone camera computer vision models (TensorFlow Lite / ONNX Runtime) to auto-read point-of-care rapid diagnostic test strips: (a) Hemoglobin color scale cards, (b) Urine protein dipstick colors (for instant pre-eclampsia screening), and (c) Digital Blood Pressure monitor displays to eliminate manual data entry errors.",
        bold_prefix="2. Computer Vision Diagnostic Reading: ")

    add_bullet_p(doc,
        "Training predictive machine learning algorithms on longitudinal maternal health data to forecast high-risk complications weeks before acute onset. The AI will analyze past blood pressure trajectories, weight gain, and anemia levels to flag mothers at risk of pre-term labor, intrauterine growth restriction (IUGR), or pre-eclampsia early in antenatal care.",
        bold_prefix="3. Predictive Risk Analytics & Early Warning AI: ")

    add_bullet_p(doc,
        "Implementation of on-device Generative AI video avatar rendering. When an ASHA worker selects a danger sign (e.g. Eclampsia), the app generates a localized 3D animated tutorial avatar demonstrating exact physical maneuvers (e.g., fundal massage pressure, airway clearance) synchronized with spoken audio in the village's specific dialect.",
        bold_prefix="4. Generative AI Video Avatars for Emergency Guidance: ")

    add_bullet_p(doc,
        "When internet connectivity is completely absent, an on-device AI agent summarizes complex patient symptoms into an ultra-compressed SMS payload following the SBAR (Situation, Background, Assessment, Recommendation) medical protocol sent automatically over standard GSM cellular signals to the Medical Officer's phone.",
        bold_prefix="5. Smart Automated SMS/GSM AI Summarization: ")

    add_callout_box(doc, [
        "• Zero-Latency Edge Execution: All AI models run locally on $100 Android smartphones using WebAssembly and ONNX runtimes.",
        "• Multilingual Dialect Processing: AI support expanded to 22+ official Indian languages and regional dialects.",
        "• Generative Video Tutorials: Synthetic AI micro-video lessons generated dynamically for rare clinical scenarios."
    ], title="SUMMARY OF FUTURE AI ENHANCEMENTS", bg_hex="F0FDFA", border_hex="0D9488")

    # ---------------------------------------------------------
    # SECTION 6: VERIFICATION & CONCLUSION
    # ---------------------------------------------------------
    style_heading_1(doc.add_paragraph(), "6. Verification, Deployment & Alignment with UN SDG 3")

    add_body_p(doc,
        "The Matri Suraksha application codebase has undergone automated unit testing (using Dart package:test in flutter_app/test/widget_test.dart and Vite/React component testing), cross-browser validation (Chrome, Edge, Android WebViews), and offline storage integrity checks via IndexedDB persistence.",
        bold_prefix="Quality Assurance & Testing: ")

    add_body_p(doc,
        "By empowering over 1 million ASHA workers across India with zero-latency, offline clinical triage, multilingual voice guidance, and 108 emergency dispatch coordination, Matri Suraksha directly addresses UN Sustainable Development Goal 3 (Good Health and Well-Being), specifically Target 3.1: 'By 2030, reduce the global maternal mortality ratio to less than 70 per 100,000 live births.'",
        bold_prefix="Global SDG 3 Impact: ")

    # Save document
    out_docx_path = os.path.join(r"c:\Users\adity\.gemini\antigravity-ide\scratch\matri-suraksha-app", "Matri_Suraksha_Project_Abstract_Docx.docx")
    doc.save(out_docx_path)
    
    # Save a second copy named Matri_Suraksha_Project_Documentation.docx for convenience
    out_docx_path2 = os.path.join(r"c:\Users\adity\.gemini\antigravity-ide\scratch\matri-suraksha-app", "Matri_Suraksha_Project_Documentation.docx")
    doc.save(out_docx_path2)

    print(f"Document successfully created at:\n1. {out_docx_path}\n2. {out_docx_path2}")

if __name__ == "__main__":
    main()
