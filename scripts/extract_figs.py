import os
import pymupdf

UPLOADED = r"C:\Users\mkhoa\.gemini\antigravity\brain\a1176b1a-dfe8-4391-b260-e2f5eed45e4f\.user_uploaded"
SOURCES = r"C:\Users\mkhoa\.gemini\antigravity\brain\a1176b1a-dfe8-4391-b260-e2f5eed45e4f\scratch\qlda_sources"
PROJ = r"C:\Users\mkhoa\.gemini\antigravity\scratch\qlda-exam-prep"
EXAM_FIGS = os.path.join(PROJ, "public", "exam-figs")
PAST_EXAMS = os.path.join(PROJ, "public", "past-exams")

os.makedirs(EXAM_FIGS, exist_ok=True)
for sub in ("hk202", "hk203", "hk211"):
    os.makedirs(os.path.join(PAST_EXAMS, sub), exist_ok=True)


def crop_page(pdf_path, page_idx, rel_rect, out_path, dpi=200):
    """rel_rect = (x0, y0, x1, y1) as fractions [0..1] of page width/height."""
    doc = pymupdf.open(pdf_path)
    page = doc[page_idx]
    r = page.rect
    clip = pymupdf.Rect(
        r.x0 + rel_rect[0] * r.width,
        r.y0 + rel_rect[1] * r.height,
        r.x0 + rel_rect[2] * r.width,
        r.y0 + rel_rect[3] * r.height,
    )
    pix = page.get_pixmap(dpi=dpi, clip=clip, alpha=False)
    pix.save(out_path)
    doc.close()
    sz = os.path.getsize(out_path)
    print(f"OK {os.path.relpath(out_path, PROJ)} ({pix.width}x{pix.height}, {sz}B)")
    assert sz > 500, f"Too small: {out_path}"


ch4_pdf = os.path.join(UPLOADED, "media_1797670593772_96f73454.pdf")
ch5_pdf = os.path.join(UPLOADED, "media_1797670593685_ee6cfacc.pdf")
ch6_pdf = os.path.join(UPLOADED, "media_1797670593723_c0c8e611.pdf")
ch7_pdf = os.path.join(UPLOADED, "media_1797670593754_c85decba.pdf")
ch8_pdf = os.path.join(UPLOADED, "media_1797670593700_bccd1f2e.pdf")
f222_pdf = os.path.join(UPLOADED, "media_1797670593751_ff9572cd.pdf")

hk202_pdf = os.path.join(SOURCES, "IM1025_Cuoiki_HK202.pdf")
hk203_pdf = os.path.join(SOURCES, "qlda_final203.pdf")
hk211_pdf = os.path.join(SOURCES, "QLDAKS_IM2011_Final211.pdf")

# ---- 1. public/exam-figs/ (real slide & review-file diagrams) ----
# Ch4: Gantt chart (slide 53 = p14 top-left)
crop_page(ch4_pdf, 13, (0.03, 0.03, 0.48, 0.48), os.path.join(EXAM_FIGS, "fig_ch4_gantt.png"), dpi=210)
# Ch4: AON node convention (slide 86 = p22 top-right)
crop_page(ch4_pdf, 21, (0.52, 0.03, 0.97, 0.48), os.path.join(EXAM_FIGS, "fig_ch4_aon_node.png"), dpi=210)
# Ch4: AON network example (slide 92 = p23 bottom-right)
crop_page(ch4_pdf, 22, (0.52, 0.52, 0.97, 0.96), os.path.join(EXAM_FIGS, "fig_ch4_aon_example.png"), dpi=210)
# Ch4: FS/SS/FF relationships (slide 88 = p22 bottom-right)
crop_page(ch4_pdf, 21, (0.52, 0.52, 0.97, 0.96), os.path.join(EXAM_FIGS, "fig_ch4_fs_relation.png"), dpi=210)
# Ch4: WBS definition slide (p6 top-left) - also check File222 p3 if visual WBS exists
crop_page(ch4_pdf, 5, (0.03, 0.03, 0.48, 0.48), os.path.join(EXAM_FIGS, "fig_ch4_wbs.png"), dpi=200)

# Ch5: Risk severity matrix P x I (p3 top-right)
crop_page(ch5_pdf, 2, (0.52, 0.03, 0.97, 0.48), os.path.join(EXAM_FIGS, "fig_ch5_risk_matrix.png"), dpi=210)
# Ch5: FMEA formula (p3 bottom-left)
crop_page(ch5_pdf, 2, (0.03, 0.52, 0.48, 0.96), os.path.join(EXAM_FIGS, "fig_ch5_fmea.png"), dpi=200)
# Ch5/F222: PERT formulas & beta distribution (File On Tap p15 middle)
crop_page(f222_pdf, 14, (0.24, 0.40, 0.78, 0.80), os.path.join(EXAM_FIGS, "fig_ch5_pert_formulas.png"), dpi=210)

# Ch6: Resource constraints diagram (p3 bottom-right)
crop_page(ch6_pdf, 2, (0.52, 0.52, 0.97, 0.96), os.path.join(EXAM_FIGS, "fig_ch6_constraints.png"), dpi=210)
# Ch6: Leveling concept before/after (p3 bottom-left)
crop_page(ch6_pdf, 2, (0.03, 0.52, 0.48, 0.96), os.path.join(EXAM_FIGS, "fig_ch6_leveling_concept.png"), dpi=210)
# Ch6: Worked leveling histogram BEFORE (p5 bottom-left, peak 17)
crop_page(ch6_pdf, 4, (0.03, 0.52, 0.48, 0.96), os.path.join(EXAM_FIGS, "fig_ch6_hist_before.png"), dpi=210)
# Ch6: Worked leveling histogram AFTER (p5 bottom-right, peak 12)
crop_page(ch6_pdf, 4, (0.52, 0.52, 0.97, 0.96), os.path.join(EXAM_FIGS, "fig_ch6_hist_after.png"), dpi=210)
# Ch6: Resource-constrained 10 workers/wk (p6 top-left)
crop_page(ch6_pdf, 5, (0.03, 0.03, 0.48, 0.48), os.path.join(EXAM_FIGS, "fig_ch6_rc_10.png"), dpi=210)

# Ch7: EVM S-curve with AV/CV/SV/TV/ETC/EAC (p11 top-right, slide 42)
crop_page(ch7_pdf, 10, (0.52, 0.03, 0.97, 0.48), os.path.join(EXAM_FIGS, "fig_ch7_evm_scurve.png"), dpi=220)
# Ch7: Cost control curve (p10 bottom-left, slide 39)
crop_page(ch7_pdf, 9, (0.03, 0.52, 0.48, 0.96), os.path.join(EXAM_FIGS, "fig_ch7_cost_curve.png"), dpi=210)

# Ch8: 4 core closure issues (p1 bottom-left, slide 3)
crop_page(ch8_pdf, 0, (0.03, 0.52, 0.48, 0.96), os.path.join(EXAM_FIGS, "fig_ch8_closure_issues.png"), dpi=200)
# Ch8: Apply closure plan 5 key tasks (p8 bottom-right)
crop_page(ch8_pdf, 7, (0.52, 0.52, 0.97, 0.96), os.path.join(EXAM_FIGS, "fig_ch8_closure_tasks.png"), dpi=200)

# ---- 2. public/past-exams/ (real cropped diagrams & tables from official exams) ----
# HK202
crop_page(hk202_pdf, 6, (0.28, 0.34, 0.87, 0.53), os.path.join(PAST_EXAMS, "hk202", "bai1_aon.png"), dpi=220)
crop_page(hk202_pdf, 7, (0.28, 0.33, 0.81, 0.60), os.path.join(PAST_EXAMS, "hk202", "bai2_evm_table.png"), dpi=220)
crop_page(hk202_pdf, 8, (0.28, 0.42, 0.90, 0.68), os.path.join(PAST_EXAMS, "hk202", "bai3_pert_table.png"), dpi=220)
crop_page(hk202_pdf, 9, (0.28, 0.33, 0.69, 0.59), os.path.join(PAST_EXAMS, "hk202", "bai4_resource_table.png"), dpi=220)

# HK203
crop_page(hk203_pdf, 5, (0.20, 0.25, 0.76, 0.55), os.path.join(PAST_EXAMS, "hk203", "q26_pert_table.png"), dpi=220)
crop_page(hk203_pdf, 6, (0.20, 0.14, 0.82, 0.31), os.path.join(PAST_EXAMS, "hk203", "q28_crash_table.png"), dpi=220)

# HK211
crop_page(hk211_pdf, 3, (0.21, 0.31, 0.70, 0.52), os.path.join(PAST_EXAMS, "hk211", "p2_pert_table.png"), dpi=220)
crop_page(hk211_pdf, 5, (0.20, 0.40, 0.57, 0.61), os.path.join(PAST_EXAMS, "hk211", "p2_crash_table.png"), dpi=220)
crop_page(hk211_pdf, 7, (0.39, 0.46, 0.63, 0.70), os.path.join(PAST_EXAMS, "hk211", "p2_evm_table.png"), dpi=220)

print("All crops completed successfully!")
