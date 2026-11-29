#!/usr/bin/env python3
import os
import json
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from PIL import Image

IMG_DIR = '/home/rakshit/.gemini/antigravity/brain/76cfd862-20c9-4df7-80fb-80cf9a62f93a/pdf_images'
OUTPUT_DOCX = '/home/rakshit/projects/practical/Web_Development_Using_AI_Lab_Record_Shanvi_23BCON1740.docx'
BACKUP_DOCX = '/home/rakshit/projects/practical/Web_Development_Using_AI_Lab_File_Shanvi_23bcon1740.docx'

with open('/home/rakshit/.gemini/antigravity/brain/76cfd862-20c9-4df7-80fb-80cf9a62f93a/clean_experiments.json') as f:
    experiments = json.load(f)

doc = docx.Document()

# ------------------------------------------------------------------------------
# PAGE SETUP (A4 matching PDF: 8.27 x 11.69 inches, margins 0.75 in)
# ------------------------------------------------------------------------------
section = doc.sections[0]
section.page_width = Inches(8.27)
section.page_height = Inches(11.69)
section.top_margin = Inches(0.75)
section.bottom_margin = Inches(0.75)
section.left_margin = Inches(0.75)
section.right_margin = Inches(0.75)

# Setup Header/Footer (Page number in footer)
section.different_first_page_header_footer = True
footer = section.footer
p_foot = footer.paragraphs[0]
p_foot.alignment = WD_ALIGN_PARAGRAPH.CENTER
run_foot = p_foot.add_run()
run_foot.font.name = 'Arial'
run_foot.font.size = Pt(9.5)
run_foot.font.color.rgb = RGBColor(0x33, 0x33, 0x33)

def add_page_number(run):
    fldChar1 = OxmlElement('w:fldChar')
    fldChar1.set(qn('w:fldCharType'), 'begin')
    instrText = OxmlElement('w:instrText')
    instrText.set(qn('xml:space'), 'preserve')
    instrText.text = 'PAGE'
    fldChar2 = OxmlElement('w:fldChar')
    fldChar2.set(qn('w:fldCharType'), 'separate')
    fldChar3 = OxmlElement('w:fldChar')
    fldChar3.set(qn('w:fldCharType'), 'end')
    r = run._r
    r.append(fldChar1)
    r.append(instrText)
    r.append(fldChar2)
    r.append(fldChar3)

add_page_number(run_foot)

# Configure default style
style_normal = doc.styles['Normal']
style_normal.font.name = 'Arial'
style_normal.font.size = Pt(10)
style_normal.font.color.rgb = RGBColor(0x00, 0x00, 0x00)
style_normal.paragraph_format.space_after = Pt(3)
style_normal.paragraph_format.line_spacing = 1.15

# XML Formatting helpers
def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=120, right=120):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
    tcPr.append(tcMar)

def set_table_borders(table, color="000000", sz="4", val="single"):
    tblPr = table._tbl.tblPr
    borders = parse_xml(f'<w:tblBorders {nsdecls("w")}><w:top w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:bottom w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:left w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:right w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:insideH w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:insideV w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/></w:tblBorders>')
    tblPr.append(borders)

def set_cell_box_border(cell, color="000000", sz="6"):
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'<w:tcBorders {nsdecls("w")}><w:top w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/><w:bottom w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/><w:left w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/><w:right w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/></w:tcBorders>')
    tcPr.append(borders)

# ==============================================================================
# PAGE 1: COVER PAGE
# ==============================================================================
p_logo = doc.add_paragraph()
p_logo.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_logo.paragraph_format.space_before = Pt(40)
p_logo.paragraph_format.space_after = Pt(45)

logo_file = os.path.join(IMG_DIR, 'page_01_img_0_8.png')
if os.path.exists(logo_file):
    p_logo.add_run().add_picture(logo_file, width=Inches(3.2))

p_title = doc.add_paragraph()
p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_title.paragraph_format.space_after = Pt(25)
r_t = p_title.add_run("WEB DEVELOPMENT USING AI")
r_t.font.name = 'Arial'
r_t.font.size = Pt(20)
r_t.font.bold = True
r_t.font.underline = True

p_sub = doc.add_paragraph()
p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_sub.paragraph_format.space_after = Pt(170)
r_s = p_sub.add_run("LAB RECORD 2026-27")
r_s.font.name = 'Arial'
r_s.font.size = Pt(14)
r_s.font.bold = True
r_s.font.underline = True

# Bottom Section: Submitted To & Submitted By (2 Column Table)
tbl_cover = doc.add_table(rows=1, cols=2)
tbl_cover.alignment = WD_TABLE_ALIGNMENT.CENTER
tbl_cover.autofit = False

cell_left = tbl_cover.cell(0, 0)
cell_right = tbl_cover.cell(0, 1)
cell_left.width = Inches(3.3)
cell_right.width = Inches(3.4)

# Left: Submitted To
p_left = cell_left.paragraphs[0]
p_left.paragraph_format.line_spacing = 1.3
r_to_head = p_left.add_run("Submitted To:\n")
r_to_head.font.bold = True
r_to_head.font.size = Pt(12)
r_to_val = p_left.add_run("Mr. Mohit Parashar")
r_to_val.font.size = Pt(11)

# Right: Submitted By
p_right = cell_right.paragraphs[0]
p_right.paragraph_format.line_spacing = 1.3
r_by_head = p_right.add_run("Submitted By:\n")
r_by_head.font.bold = True
r_by_head.font.size = Pt(12)

runs_subby = [
    ("Name: ", True), ("Shanvi\n", False),
    ("Roll No: ", True), ("23BCON1740\n", False),
    ("Section: ", True), ("P\n", False),
    ("Semester: ", True), ("7th", False)
]
for text, is_bold in runs_subby:
    r = p_right.add_run(text)
    r.font.size = Pt(11)
    r.font.bold = is_bold

doc.add_page_break()

# ==============================================================================
# PAGE 2: INDEX PAGE
# ==============================================================================
p_idx_title = doc.add_paragraph()
p_idx_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_idx_title.paragraph_format.space_before = Pt(15)
p_idx_title.paragraph_format.space_after = Pt(15)
r_idx = p_idx_title.add_run("Index")
r_idx.font.name = 'Arial'
r_idx.font.size = Pt(14)
r_idx.font.bold = True
r_idx.font.underline = True

# Index Table (16 rows x 3 cols)
tbl_index = doc.add_table(rows=16, cols=3)
tbl_index.alignment = WD_TABLE_ALIGNMENT.CENTER
set_table_borders(tbl_index, color="000000", sz="4")

col_w = [Inches(0.7), Inches(5.3), Inches(0.7)]

headers_idx = ["Exp.", "Title", "Page"]
for j, h in enumerate(headers_idx):
    c = tbl_index.cell(0, j)
    c.width = col_w[j]
    set_cell_margins(c, top=80, bottom=80, left=80, right=80)
    p = c.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER if j != 1 else WD_ALIGN_PARAGRAPH.LEFT
    r = p.add_run(h)
    r.font.bold = True
    r.font.size = Pt(10)

index_data = [
    (1, "Write a program to create a responsive personal portfolio website using HTML5, CSS3, and Generative AI tools for code generation.", 2),
    (2, "Develop a responsive landing page for a startup/business using Bootstrap and AI-assisted UI design tools.", 4),
    (3, "Design and implement an interactive web page using JavaScript, DOM manipulation, and AI-generated scripts.", 6),
    (4, "Create a multi-page website with navigation menu, forms, validation, and responsive layouts using AI-assisted development tools.", 8),
    (5, "Develop a CRUD-based web application using Node.js, Express.js, and MongoDB with AI-assisted code generation.", 10),
    (6, "Implement user authentication and authorization (Login/Registration) using Express.js, MongoDB, and AI coding assistants.", 12),
    (7, "Develop RESTful APIs for a web application and test them using Postman with AI-generated API documentation.", 14),
    (8, "Create a database-driven Student Management System using MongoDB and Express.js with AI-assisted debugging and optimization.", 16),
    (9, "Integrate the OpenAI/Gemini API into a web application for AI-powered text generation.", 18),
    (10, "Develop an AI-powered chatbot for a college or business website using Generative AI APIs.", 20),
    (11, "Create an AI-based content generation web application for blogs, emails, or social media posts.", 22),
    (12, "Develop an AI-enabled image generation or image captioning web application using publicly available AI APIs.", 24),
    (13, "Deploy a full-stack AI-enabled web application using GitHub, Vercel/Render/Netlify, and implement version control.", 26),
    (14, "Perform testing, debugging, performance optimization, and security analysis of an AI-assisted web application using Generative AI tools.", 28),
    (15, "Develop and deploy a complete AI-enabled Full Stack Web Application integrating responsive frontend, backend, database, authentication, Generative AI API, and cloud deployment.", 30),
]

for idx, (exp_num, title, page_no) in enumerate(index_data, 1):
    c0 = tbl_index.cell(idx, 0)
    c1 = tbl_index.cell(idx, 1)
    c2 = tbl_index.cell(idx, 2)
    
    c0.width = col_w[0]
    c1.width = col_w[1]
    c2.width = col_w[2]
    
    set_cell_margins(c0, top=60, bottom=60, left=60, right=60)
    set_cell_margins(c1, top=60, bottom=60, left=80, right=80)
    set_cell_margins(c2, top=60, bottom=60, left=60, right=60)
    
    p0 = c0.paragraphs[0]
    p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r0 = p0.add_run(str(exp_num))
    r0.font.size = Pt(9.5)
    
    p1 = c1.paragraphs[0]
    r1 = p1.add_run(title)
    r1.font.size = Pt(9.5)
    
    p2 = c2.paragraphs[0]
    p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r2 = p2.add_run(str(page_no))
    r2.font.size = Pt(9.5)

# ==============================================================================
# PAGES 3 TO 32: EXPERIMENTS 1 TO 15 (2 PAGES PER EXPERIMENT)
# ==============================================================================
img_map = {
    1: {'arch': 'page_03_img_0_16.png', 'out': ['page_04_img_0_20.png']},
    2: {'arch': 'page_05_img_0_23.png', 'out': ['page_06_img_0_26.png']},
    3: {'arch': 'page_07_img_0_29.png', 'out': ['page_08_img_0_32.png']},
    4: {'arch': 'page_09_img_0_35.png', 'out': ['page_10_img_0_38.png']},
    5: {'arch': 'page_11_img_0_41.png', 'out': ['page_12_img_0_44.png']},
    6: {'arch': 'page_13_img_0_47.png', 'out': ['page_14_img_0_50.png']},
    7: {'arch': 'page_15_img_0_53.png', 'out': ['page_16_img_0_56.png']},
    8: {'arch': 'page_17_img_0_59.png', 'out': ['page_18_img_0_62.png']},
    9: {'arch': 'page_19_img_0_65.png', 'out': ['page_20_img_0_68.png']},
    10: {'arch': 'page_21_img_0_71.png', 'out': ['page_22_img_0_74.png']},
    11: {'arch': 'page_23_img_0_77.png', 'out': ['page_24_img_0_80.png']},
    12: {'arch': 'page_25_img_0_83.png', 'out': ['page_26_img_0_86.png']},
    13: {'arch': 'page_27_img_0_89.png', 'out': ['page_28_img_0_92.png', 'page_28_img_1_93.png']},
    14: {'arch': 'page_29_img_0_96.png', 'out': ['page_30_img_0_99.png']},
    15: {'arch': 'page_31_img_0_102.png', 'out': ['page_32_img_0_105.png', 'page_32_img_1_106.png']},
}

for exp in experiments:
    exp_num = exp['exp_idx']
    doc.add_page_break()
    
    # ----------------------------------------------------
    # FIRST PAGE OF EXPERIMENT (Aim, Tools, Architecture, Procedure)
    # ----------------------------------------------------
    # Title: Experiment X : Title (Centered, Bold, Underlined)
    p_head = doc.add_paragraph()
    p_head.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_head.paragraph_format.space_before = Pt(8)
    p_head.paragraph_format.space_after = Pt(10)
    r_h = p_head.add_run(exp['header'])
    r_h.font.name = 'Arial'
    r_h.font.size = Pt(13)
    r_h.font.bold = True
    r_h.font.underline = True
    
    # X.1 Aim
    p_aim_lbl = doc.add_paragraph()
    p_aim_lbl.paragraph_format.space_after = Pt(2)
    r_aim_lbl = p_aim_lbl.add_run(f"{exp_num}.1 Aim")
    r_aim_lbl.font.bold = True
    r_aim_lbl.font.size = Pt(11)
    
    p_aim = doc.add_paragraph(exp['aim'])
    p_aim.paragraph_format.space_after = Pt(8)
    p_aim.runs[0].font.size = Pt(9.5)
    
    # X.2 Tools Used
    p_tools_lbl = doc.add_paragraph()
    p_tools_lbl.paragraph_format.space_after = Pt(2)
    r_tools_lbl = p_tools_lbl.add_run(f"{exp_num}.2 Tools Used")
    r_tools_lbl.font.bold = True
    r_tools_lbl.font.size = Pt(11)
    
    p_tools = doc.add_paragraph()
    p_tools.paragraph_format.space_after = Pt(2)
    r_tech_lbl = p_tools.add_run("Technology: ")
    r_tech_lbl.font.bold = True
    r_tech_lbl.font.size = Pt(9.5)
    r_tech_val = p_tools.add_run(exp['technology'])
    r_tech_val.font.size = Pt(9.5)
    
    p_ai = doc.add_paragraph()
    p_ai.paragraph_format.space_after = Pt(8)
    r_ai_lbl = p_ai.add_run("AI tool: ")
    r_ai_lbl.font.bold = True
    r_ai_lbl.font.size = Pt(9.5)
    r_ai_val = p_ai.add_run(exp['ai_tool'])
    r_ai_val.font.size = Pt(9.5)
    
    # X.3 Architecture / Workflow
    p_arch_lbl = doc.add_paragraph()
    p_arch_lbl.paragraph_format.space_after = Pt(4)
    r_arch_lbl = p_arch_lbl.add_run(f"{exp_num}.3 Architecture / Workflow")
    r_arch_lbl.font.bold = True
    r_arch_lbl.font.size = Pt(11)
    
    # Diagram Image
    arch_img_name = img_map[exp_num]['arch']
    arch_img_path = os.path.join(IMG_DIR, arch_img_name)
    if os.path.exists(arch_img_path):
        p_diag = doc.add_paragraph()
        p_diag.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_diag.paragraph_format.space_after = Pt(3)
        # calculate proportional width
        with Image.open(arch_img_path) as im:
            iw, ih = im.size
        # target width: 6.2 inches
        target_w = 6.2
        target_h = target_w * (ih / iw)
        if target_h > 2.2:
            target_h = 2.2
            target_w = target_h * (iw / ih)
        p_diag.add_run().add_picture(arch_img_path, width=Inches(target_w))
        
    p_arch_note = doc.add_paragraph()
    p_arch_note.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_arch_note.paragraph_format.space_after = Pt(8)
    r_note = p_arch_note.add_run("Shaded boxes are the steps where AI was used.")
    r_note.font.italic = True
    r_note.font.size = Pt(8.5)
    
    # X.4 Procedure
    p_proc_lbl = doc.add_paragraph()
    p_proc_lbl.paragraph_format.space_after = Pt(4)
    r_proc_lbl = p_proc_lbl.add_run(f"{exp_num}.4 Procedure")
    r_proc_lbl.font.bold = True
    r_proc_lbl.font.size = Pt(11)
    
    # Procedure Table
    rows_data = exp['rows']
    tbl_proc = doc.add_table(rows=len(rows_data) + 1, cols=2)
    tbl_proc.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_proc, color="000000", sz="4")
    
    col_proc_w = [Inches(1.8), Inches(4.9)]
    
    # Table Header
    c0 = tbl_proc.cell(0, 0)
    c1 = tbl_proc.cell(0, 1)
    c0.width = col_proc_w[0]
    c1.width = col_proc_w[1]
    set_cell_background(c0, "D9D9D9")
    set_cell_background(c1, "D9D9D9")
    set_cell_margins(c0, top=60, bottom=60, left=70, right=70)
    set_cell_margins(c1, top=60, bottom=60, left=70, right=70)
    
    p_th0 = c0.paragraphs[0]
    r_th0 = p_th0.add_run("Stage")
    r_th0.font.bold = True
    r_th0.font.size = Pt(9.5)
    
    p_th1 = c1.paragraphs[0]
    r_th1 = p_th1.add_run("What was done")
    r_th1.font.bold = True
    r_th1.font.size = Pt(9.5)
    
    # Table Data Rows
    for r_idx, r_item in enumerate(rows_data, 1):
        cell_stage = tbl_proc.cell(r_idx, 0)
        cell_what = tbl_proc.cell(r_idx, 1)
        
        cell_stage.width = col_proc_w[0]
        cell_what.width = col_proc_w[1]
        
        set_cell_margins(cell_stage, top=45, bottom=45, left=60, right=60)
        set_cell_margins(cell_what, top=45, bottom=45, left=60, right=60)
        
        p_st = cell_stage.paragraphs[0]
        r_st = p_st.add_run(r_item['stage'])
        r_st.font.size = Pt(8.5)
        
        p_wh = cell_what.paragraphs[0]
        r_wh = p_wh.add_run(r_item['what_done'])
        r_wh.font.size = Pt(8.5)
        
    # ----------------------------------------------------
    # SECOND PAGE OF EXPERIMENT (Prompt, Output, Conclusion)
    # ----------------------------------------------------
    doc.add_page_break()
    
    # X.5 AI Prompt Used
    p_prompt_lbl = doc.add_paragraph()
    p_prompt_lbl.paragraph_format.space_before = Pt(6)
    p_prompt_lbl.paragraph_format.space_after = Pt(4)
    r_p_lbl = p_prompt_lbl.add_run(f"{exp_num}.5 AI Prompt Used")
    r_p_lbl.font.bold = True
    r_p_lbl.font.size = Pt(11)
    
    # Prompt in Bordered Box
    tbl_prompt = doc.add_table(rows=1, cols=1)
    tbl_prompt.alignment = WD_TABLE_ALIGNMENT.CENTER
    c_p = tbl_prompt.cell(0, 0)
    c_p.width = Inches(6.7)
    set_cell_box_border(c_p, color="000000", sz="6")
    set_cell_background(c_p, "FBFBFB")
    set_cell_margins(c_p, top=90, bottom=90, left=100, right=100)
    
    p_p_text = c_p.paragraphs[0]
    p_p_text.paragraph_format.line_spacing = 1.05
    p_p_text.paragraph_format.space_after = Pt(0)
    r_p_content = p_p_text.add_run(exp['prompt'])
    r_p_content.font.name = 'Consolas'
    r_p_content.font.size = Pt(8.0)
    
    # X.6 Output
    p_out_lbl = doc.add_paragraph()
    p_out_lbl.paragraph_format.space_before = Pt(8)
    p_out_lbl.paragraph_format.space_after = Pt(4)
    r_out_lbl = p_out_lbl.add_run(exp['out_title'])
    r_out_lbl.font.bold = True
    r_out_lbl.font.size = Pt(11)
    
    # Output Screenshot(s)
    out_img_names = img_map[exp_num]['out']
    for img_name in out_img_names:
        img_path = os.path.join(IMG_DIR, img_name)
        if os.path.exists(img_path):
            p_img = doc.add_paragraph()
            p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p_img.paragraph_format.space_after = Pt(4)
            with Image.open(img_path) as im:
                iw, ih = im.size
            if len(out_img_names) == 1:
                target_w = 6.2
                target_h = target_w * (ih / iw)
                if target_h > 3.4:
                    target_h = 3.4
                    target_w = target_h * (iw / ih)
            else:
                target_w = 5.8
                target_h = target_w * (ih / iw)
                if target_h > 1.8:
                    target_h = 1.8
                    target_w = target_h * (iw / ih)
            p_img.add_run().add_picture(img_path, width=Inches(target_w))
            
    # X.7 Conclusion
    p_conc_lbl = doc.add_paragraph()
    p_conc_lbl.paragraph_format.space_before = Pt(6)
    p_conc_lbl.paragraph_format.space_after = Pt(2)
    r_conc_lbl = p_conc_lbl.add_run(f"{exp_num}.7 Conclusion")
    r_conc_lbl.font.bold = True
    r_conc_lbl.font.size = Pt(11)
    
    p_conc = doc.add_paragraph(exp['conclusion'])
    p_conc.paragraph_format.space_after = Pt(6)
    p_conc.runs[0].font.size = Pt(9.5)

# Save Document
doc.save(OUTPUT_DOCX)
doc.save(BACKUP_DOCX)

print("Both documents saved successfully:")
print(" -", OUTPUT_DOCX)
print(" -", BACKUP_DOCX)
