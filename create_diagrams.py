import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches

def create_architecture_diagram(output_path):
    fig, ax = plt.subplots(figsize=(10, 5), dpi=300)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 6)
    ax.axis('off')

    # Color Palette
    primary_blue = '#1E3A8A'
    accent_teal = '#0D9488'
    accent_coral = '#E11D48'
    bg_light = '#F8FAFC'
    card_bg = '#FFFFFF'
    text_dark = '#0F172A'

    fig.patch.set_facecolor(bg_light)

    # Title
    ax.text(5, 5.6, "Matri Suraksha (Matri Raksha) - Offline-First Architecture Workflow", 
            ha='center', va='center', fontsize=14, fontweight='bold', color=primary_blue)

    # Boxes definition
    boxes = [
        {"x": 0.5, "y": 3.2, "w": 2.2, "h": 1.8, "title": "1. ASHA Worker Input", "sub": "• Voice (HI/MR/TE/EN)\n• Symptoms & Vitals\n• BP & Hemoglobin", "color": primary_blue},
        {"x": 3.4, "y": 3.2, "w": 2.4, "h": 1.8, "title": "2. On-Device Engine", "sub": "• Clinical Triage Rules\n• STT/TTS Voice Engine\n• High/Mod/Low Risk", "color": accent_teal},
        {"x": 6.8, "y": 3.2, "w": 2.7, "h": 1.8, "title": "3. Local Storage & Protocols", "sub": "• Encrypted IndexedDB\n• Visual First-Aid Guides\n• Step-by-Step Audio", "color": primary_blue},
        {"x": 2.0, "y": 0.6, "w": 2.8, "h": 1.6, "title": "4. Emergency Response", "sub": "• 108 Ambulance Dispatch\n• PHC Medical Officer Call\n• Immediate Referral", "color": accent_coral},
        {"x": 5.8, "y": 0.6, "w": 2.8, "h": 1.6, "title": "5. Cloud Sync (When Online)", "sub": "• Delayed Sync Engine\n• Central EHR Integration\n• Analytics Dashboard", "color": accent_teal}
    ]

    for b in boxes:
        # Drawing rounded card box
        rect = patches.FancyBboxPatch((b["x"], b["y"]), b["w"], b["h"],
                                      boxstyle="round,pad=0.1,rounding_size=0.15",
                                      linewidth=2, edgecolor=b["color"], facecolor=card_bg)
        ax.add_patch(rect)
        
        # Header banner inside box
        banner = patches.FancyBboxPatch((b["x"], b["y"] + b["h"] - 0.45), b["w"], 0.45,
                                         boxstyle="round,pad=0.1,rounding_size=0.1",
                                         linewidth=0, facecolor=b["color"])
        ax.add_patch(banner)
        
        ax.text(b["x"] + b["w"]/2, b["y"] + b["h"] - 0.22, b["title"],
                ha='center', va='center', fontsize=9.5, fontweight='bold', color='white')
        
        ax.text(b["x"] + 0.15, b["y"] + (b["h"] - 0.55)/2, b["sub"],
                ha='left', va='center', fontsize=8.5, color=text_dark, multialignment='left')

    # Arrows
    arrow_props = dict(arrowstyle="->", lw=2, color=primary_blue)
    ax.annotate("", xy=(3.4, 4.1), xytext=(2.7, 4.1), arrowprops=arrow_props)
    ax.annotate("", xy=(6.8, 4.1), xytext=(5.8, 4.1), arrowprops=arrow_props)
    
    # Downward arrows
    ax.annotate("", xy=(3.4, 2.2), xytext=(4.6, 3.2), arrowprops=dict(arrowstyle="->", lw=2, color=accent_coral))
    ax.annotate("", xy=(7.2, 2.2), xytext=(7.8, 3.2), arrowprops=dict(arrowstyle="->", lw=2, color=accent_teal))

    plt.tight_layout()
    plt.savefig(output_path, bbox_inches='tight')
    plt.close()
    print(f"Architecture diagram created at {output_path}")

def create_emergency_video_workflow(output_path):
    fig, ax = plt.subplots(figsize=(10, 4.5), dpi=300)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 5)
    ax.axis('off')

    bg_light = '#FAF5FF'
    card_bg = '#FFFFFF'
    purple_theme = '#7E22CE'
    red_theme = '#DC2626'
    blue_theme = '#0284C7'
    text_dark = '#1E1B4B'

    fig.patch.set_facecolor(bg_light)

    ax.text(5, 4.5, "ASHA Worker Emergency Action & Visual Tutorial Workflow", 
            ha='center', va='center', fontsize=13, fontweight='bold', color=purple_theme)

    steps = [
        {"x": 0.4, "w": 2.0, "title": "Step 1: Symptom Input", "sub": "Voice/Text input of danger sign\n(e.g., Convulsions/BP)", "color": blue_theme},
        {"x": 2.8, "w": 2.0, "title": "Step 2: Risk Triage", "sub": "On-device algorithm alerts\nHIGH RISK (Red Warning)", "color": red_theme},
        {"x": 5.2, "w": 2.0, "title": "Step 3: Visual Video Steps", "sub": "Play interactive video & audio\nfor immediate first response", "color": purple_theme},
        {"x": 7.6, "w": 2.0, "title": "Step 4: Dispatch & Alert", "sub": "1-Tap 108 Emergency Call &\nMedical Officer alert sync", "color": red_theme}
    ]

    for s in steps:
        rect = patches.FancyBboxPatch((s["x"], 1.2), s["w"], 2.6,
                                      boxstyle="round,pad=0.1,rounding_size=0.15",
                                      linewidth=2, edgecolor=s["color"], facecolor=card_bg)
        ax.add_patch(rect)
        
        banner = patches.FancyBboxPatch((s["x"], 3.3), s["w"], 0.5,
                                         boxstyle="round,pad=0.1,rounding_size=0.1",
                                         linewidth=0, facecolor=s["color"])
        ax.add_patch(banner)
        
        ax.text(s["x"] + s["w"]/2, 3.55, s["title"],
                ha='center', va='center', fontsize=9, fontweight='bold', color='white')
        
        ax.text(s["x"] + 0.1, 2.25, s["sub"],
                ha='left', va='center', fontsize=8, color=text_dark, multialignment='left')

    arrow_props = dict(arrowstyle="->", lw=2.5, color=purple_theme)
    ax.annotate("", xy=(2.8, 2.5), xytext=(2.4, 2.5), arrowprops=arrow_props)
    ax.annotate("", xy=(5.2, 2.5), xytext=(4.8, 2.5), arrowprops=arrow_props)
    ax.annotate("", xy=(7.6, 2.5), xytext=(7.2, 2.5), arrowprops=arrow_props)

    plt.tight_layout()
    plt.savefig(output_path, bbox_inches='tight')
    plt.close()
    print(f"Emergency video workflow created at {output_path}")

if __name__ == "__main__":
    out_dir = r"c:\Users\adity\.gemini\antigravity-ide\scratch\matri-suraksha-app"
    create_architecture_diagram(os.path.join(out_dir, "architecture_diagram.png"))
    create_emergency_video_workflow(os.path.join(out_dir, "emergency_video_workflow.png"))
