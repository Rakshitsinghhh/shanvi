#!/usr/bin/env python3
"""
Generate the complete corrected Word Document for Shanvi:
Web_Development_Using_AI_Lab_File_Shanvi_23bcon1740.docx

Incorporating:
1. Clean Cover Page with JECRC Logo, Shanvi, Roll 23bcon1740, Section P, Mr. Mohit Parashar
2. Instructions for Preparing the Lab File + Suggested format table
3. List of Experiments (1-15) and Course Outcomes (CO1, CO2)
4. Formatted Index Table with correct page numbers
5. All 15 Experiments strictly budgeted to 2 pages each:
   - Page A: Title, Aim, Tools Used, Architecture Workflow Diagram, Architecture Note, Procedure Table
   - Page B: AI Prompt Box (Consolas, bordered callout), Output Screenshot(s), Conclusion
"""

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
OUTPUT_PATHS = [
    '/home/rakshit/projects/practical/Web_Development_Using_AI_Lab_File_Shanvi_23bcon1740.docx',
    '/home/rakshit/projects/practical/shanvi_files/Web_Development_Using_AI_Lab_File_Shanvi_23bcon1740.docx',
    '/home/rakshit/.gemini/antigravity/brain/76cfd862-20c9-4df7-80fb-80cf9a62f93a/Web_Development_Using_AI_Lab_File_Shanvi_23bcon1740.docx',
]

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
    instrText.text = "PAGE"
    fldChar2 = OxmlElement('w:fldChar')
    fldChar2.set(qn('w:fldCharType'), 'separate')
    fldChar3 = OxmlElement('w:fldChar')
    fldChar3.set(qn('w:fldCharType'), 'end')
    run._r.append(fldChar1)
    run._r.append(instrText)
    run._r.append(fldChar2)
    run._r.append(fldChar3)

add_page_number(run_foot)

# XML Helpers
def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for m, val in [('top', top), ('bottom', bottom), ('left', left), ('right', right)]:
        node = OxmlElement(f'w:{m}')
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_table_borders(table, color="D0D5DD", sz="4", val="single"):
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
p_logo.paragraph_format.space_before = Pt(30)
p_logo.paragraph_format.space_after = Pt(25)

logo_file = os.path.join(IMG_DIR, 'page_01_img_0_8.png')
if os.path.exists(logo_file):
    p_logo.add_run().add_picture(logo_file, width=Inches(3.2))

p_title = doc.add_paragraph()
p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_title.paragraph_format.space_after = Pt(12)
r_t = p_title.add_run("WEB DEVELOPMENT USING AI")
r_t.font.name = 'Arial'
r_t.font.size = Pt(22)
r_t.font.bold = True
r_t.font.underline = True

p_sub = doc.add_paragraph()
p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_sub.paragraph_format.space_after = Pt(8)
r_s = p_sub.add_run("LAB FILE")
r_s.font.name = 'Arial'
r_s.font.size = Pt(16)
r_s.font.bold = True
r_s.font.underline = True

p_sem = doc.add_paragraph()
p_sem.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_sem.paragraph_format.space_after = Pt(70)
r_sem = p_sem.add_run("VII Semester")
r_sem.font.name = 'Arial'
r_sem.font.size = Pt(13)
r_sem.font.bold = True

# Details Box / 2-Column Table for Student & Instructor
tbl_cover = doc.add_table(rows=1, cols=2)
tbl_cover.alignment = WD_TABLE_ALIGNMENT.CENTER
tbl_cover.autofit = False

cell_left = tbl_cover.cell(0, 0)
cell_right = tbl_cover.cell(0, 1)
cell_left.width = Inches(3.3)
cell_right.width = Inches(3.4)

# Left Column: Student Details
p_left = cell_left.paragraphs[0]
p_left.paragraph_format.line_spacing = 1.35
r_subby = p_left.add_run("Submitted By:\n")
r_subby.font.name = 'Arial'
r_subby.font.bold = True
r_subby.font.size = Pt(12)

runs_subby = [
    ("Name: ", True), ("Shanvi\n", False),
    ("Roll No: ", True), ("23bcon1740\n", False),
    ("Section: ", True), ("P\n", False),
    ("Department: ", True), ("Computer Science and Engineering", False)
]
for text, is_bold in runs_subby:
    r = p_left.add_run(text)
    r.font.name = 'Arial'
    r.font.size = Pt(10.5)
    r.font.bold = is_bold

# Right Column: Instructor & Academic Session
p_right = cell_right.paragraphs[0]
p_right.paragraph_format.line_spacing = 1.35
r_subto = p_right.add_run("Submitted To:\n")
r_subto.font.name = 'Arial'
r_subto.font.bold = True
r_subto.font.size = Pt(12)

runs_subto = [
    ("Instructor Name: ", True), ("Mr. Mohit Parashar\n", False),
    ("Designation: ", True), ("Assistant Professor\n", False),
    ("Academic Session: ", True), ("2026-2027", False)
]
for text, is_bold in runs_subto:
    r = p_right.add_run(text)
    r.font.name = 'Arial'
    r.font.size = Pt(10.5)
    r.font.bold = is_bold

doc.add_page_break()

# ==============================================================================
# PAGE 2: INSTRUCTIONS FOR PREPARING THE LAB FILE
# ==============================================================================
p_inst_title = doc.add_paragraph()
p_inst_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_inst_title.paragraph_format.space_before = Pt(10)
p_inst_title.paragraph_format.space_after = Pt(12)
r_it = p_inst_title.add_run("Instructions for Preparing the Lab File")
r_it.font.name = 'Arial'
r_it.font.size = Pt(14)
r_it.font.bold = True
r_it.font.underline = True

p_desc = doc.add_paragraph("To keep the lab file concise and focused on practical understanding, students should not handwrite the complete source code. Maintain the complete source code digitally in a separate project folder and keep it ready for demonstration and viva.")
p_desc.paragraph_format.space_after = Pt(10)
p_desc.runs[0].font.name = 'Arial'
p_desc.runs[0].font.size = Pt(9.5)

instructions = [
    ("1. ", "Write the complete experiment title exactly as provided in the lab manual."),
    ("2. ", "Draw or reproduce the architecture/workflow diagram. Include requirements, AI assistance, technologies, implementation, testing, and final output."),
    ("3. ", "Paste a clear screenshot of the actual website running in a browser. The illustrative layouts in this sample are references only."),
    ("4. ", "Document the AI tool used and the main prompt that helped with code generation or UI design."),
    ("5. ", "Customize and test AI-generated code. Verify links, responsiveness, accessibility, and content before submission."),
    ("6. ", "Bring the digital project folder and be prepared to explain the main HTML/CSS/Bootstrap components during practical evaluation.")
]

for num, txt in instructions:
    p_item = doc.add_paragraph()
    p_item.paragraph_format.space_after = Pt(6)
    p_item.paragraph_format.left_indent = Inches(0.2)
    r_n = p_item.add_run(num)
    r_n.font.name = 'Arial'
    r_n.font.bold = True
    r_n.font.size = Pt(9.5)
    r_t = p_item.add_run(txt)
    r_t.font.name = 'Arial'
    r_t.font.size = Pt(9.5)

p_sugg = doc.add_paragraph()
p_sugg.paragraph_format.space_before = Pt(15)
p_sugg.paragraph_format.space_after = Pt(8)
r_sg = p_sugg.add_run("Suggested format for every experiment")
r_sg.font.name = 'Arial'
r_sg.font.size = Pt(11)
r_sg.font.bold = True

tbl_sugg = doc.add_table(rows=2, cols=3)
tbl_sugg.alignment = WD_TABLE_ALIGNMENT.CENTER
set_table_borders(tbl_sugg, color="000000", sz="4")

col_sugg_w = [Inches(2.2), Inches(2.3), Inches(2.2)]
sugg_headers = ["1. Experiment Name", "2. Architecture / Workflow", "3. Output / Homepage"]
sugg_content = [
    "Write the official experiment title.",
    "Show a clear block diagram and explain the key flow components.",
    "Paste the actual browser screenshot of the application running."
]

for j in range(3):
    c_h = tbl_sugg.cell(0, j)
    c_h.width = col_sugg_w[j]
    set_cell_margins(c_h, top=80, bottom=80, left=80, right=80)
    set_cell_background(c_h, "D9D9D9")
    p_h = c_h.paragraphs[0]
    p_h.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_h = p_h.add_run(sugg_headers[j])
    r_h.font.name = 'Arial'
    r_h.font.bold = True
    r_h.font.size = Pt(9.5)

    c_b = tbl_sugg.cell(1, j)
    c_b.width = col_sugg_w[j]
    set_cell_margins(c_b, top=80, bottom=80, left=80, right=80)
    p_b = c_b.paragraphs[0]
    r_b = p_b.add_run(sugg_content[j])
    r_b.font.name = 'Arial'
    r_b.font.size = Pt(9.0)

doc.add_page_break()

# ==============================================================================
# PAGE 3: SYLLABUS & COURSE OUTCOMES
# ==============================================================================
p_syl_head = doc.add_paragraph()
p_syl_head.paragraph_format.space_before = Pt(8)
p_syl_head.paragraph_format.space_after = Pt(4)
r_sh = p_syl_head.add_run("WEB DEVELOPMENT USING AI LAB: [0-0-2]")
r_sh.font.name = 'Arial'
r_sh.font.size = Pt(12)
r_sh.font.bold = True

p_exp_list = doc.add_paragraph()
p_exp_list.paragraph_format.space_after = Pt(4)
r_el = p_exp_list.add_run("List of Experiments")
r_el.font.name = 'Arial'
r_el.font.size = Pt(11)
r_el.font.bold = True

syllabus_experiments = [
    "Write a program to create a responsive personal portfolio website using HTML5, CSS3, and Generative AI tools for code generation.",
    "Develop a responsive landing page for a startup/business using Bootstrap and AI-assisted UI design tools.",
    "Design and implement an interactive web page using JavaScript, DOM manipulation, and AI-generated scripts.",
    "Create a multi-page website with navigation menu, forms, validation, and responsive layouts using AI-assisted development tools.",
    "Develop a CRUD-based web application using Node.js, Express.js, and MongoDB with AI-assisted code generation.",
    "Implement user authentication and authorization (Login/Registration) using Express.js, MongoDB, and AI coding assistants.",
    "Develop RESTful APIs for a web application and test them using Postman with AI-generated API documentation.",
    "Create a database-driven Student Management System using MongoDB and Express.js with AI-assisted debugging and optimization.",
    "Integrate the OpenAI/Gemini API into a web application for AI-powered text generation.",
    "Develop an AI-powered chatbot for a college or business website using Generative AI APIs.",
    "Create an AI-based content generation web application for blogs, emails, or social media posts.",
    "Develop an AI-enabled image generation or image captioning web application using publicly available AI APIs.",
    "Deploy a full-stack AI-enabled web application using GitHub, Vercel/Render/Netlify, and implement version control.",
    "Perform testing, debugging, performance optimization, and security analysis of an AI-assisted web application using Generative AI tools.",
    "Develop and deploy a complete AI-enabled Full Stack Web Application integrating responsive frontend, backend, database, authentication, Generative AI API, and cloud deployment."
]

for idx, exp_title in enumerate(syllabus_experiments, 1):
    p_se = doc.add_paragraph()
    p_se.paragraph_format.space_after = Pt(2)
    p_se.paragraph_format.line_spacing = 1.05
    p_se.paragraph_format.left_indent = Inches(0.2)
    r_num = p_se.add_run(f"{idx}.  ")
    r_num.font.name = 'Arial'
    r_num.font.bold = True
    r_num.font.size = Pt(8.5)
    r_t = p_se.add_run(exp_title)
    r_t.font.name = 'Arial'
    r_t.font.size = Pt(8.5)

p_co_head = doc.add_paragraph()
p_co_head.paragraph_format.space_before = Pt(8)
p_co_head.paragraph_format.space_after = Pt(3)
r_co = p_co_head.add_run("Course Outcomes")
r_co.font.name = 'Arial'
r_co.font.size = Pt(11)
r_co.font.bold = True

p_co_intro = doc.add_paragraph("Having successfully completed this course, the student will be able to:")
p_co_intro.paragraph_format.space_after = Pt(3)
p_co_intro.runs[0].font.name = 'Arial'
p_co_intro.runs[0].font.size = Pt(8.5)

for co_code, co_desc in [
    ("CO1: ", "Apply the fundamentals of web development and Generative AI tools to design and develop responsive web pages."),
    ("CO2: ", "Develop interactive front-end and dynamic back-end web applications using modern web technologies and AI-assisted coding tools.")
]:
    p_co_item = doc.add_paragraph()
    p_co_item.paragraph_format.space_after = Pt(2)
    p_co_item.paragraph_format.left_indent = Inches(0.2)
    r_c = p_co_item.add_run(co_code)
    r_c.font.name = 'Arial'
    r_c.font.bold = True
    r_c.font.size = Pt(8.5)
    r_d = p_co_item.add_run(co_desc)
    r_d.font.name = 'Arial'
    r_d.font.size = Pt(8.5)

doc.add_page_break()

# ==============================================================================
# PAGE 4: INDEX PAGE
# ==============================================================================
p_idx_title = doc.add_paragraph()
p_idx_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_idx_title.paragraph_format.space_before = Pt(10)
p_idx_title.paragraph_format.space_after = Pt(12)
r_idx = p_idx_title.add_run("Index")
r_idx.font.name = 'Arial'
r_idx.font.size = Pt(14)
r_idx.font.bold = True
r_idx.font.underline = True

tbl_index = doc.add_table(rows=16, cols=3)
tbl_index.alignment = WD_TABLE_ALIGNMENT.CENTER
set_table_borders(tbl_index, color="000000", sz="4")

col_w = [Inches(0.7), Inches(5.3), Inches(0.7)]
headers_idx = ["Exp.", "Title", "Page"]
for j, h in enumerate(headers_idx):
    c = tbl_index.cell(0, j)
    c.width = col_w[j]
    set_cell_margins(c, top=70, bottom=70, left=70, right=70)
    set_cell_background(c, "D9D9D9")
    p = c.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER if j != 1 else WD_ALIGN_PARAGRAPH.LEFT
    r = p.add_run(h)
    r.font.name = 'Arial'
    r.font.bold = True
    r.font.size = Pt(9.5)

# Experiments start at page 5 (Exp 1: 5, Exp 2: 7, Exp 3: 9, ..., Exp 15: 33)
for idx, title in enumerate(syllabus_experiments, 1):
    page_no = 5 + (idx - 1) * 2
    c0 = tbl_index.cell(idx, 0)
    c1 = tbl_index.cell(idx, 1)
    c2 = tbl_index.cell(idx, 2)
    
    c0.width = col_w[0]
    c1.width = col_w[1]
    c2.width = col_w[2]
    
    set_cell_margins(c0, top=50, bottom=50, left=50, right=50)
    set_cell_margins(c1, top=50, bottom=50, left=70, right=70)
    set_cell_margins(c2, top=50, bottom=50, left=50, right=50)
    
    p0 = c0.paragraphs[0]
    p0.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r0 = p0.add_run(str(idx))
    r0.font.name = 'Arial'
    r0.font.size = Pt(9.0)
    
    p1 = c1.paragraphs[0]
    r1 = p1.add_run(title)
    r1.font.name = 'Arial'
    r1.font.size = Pt(9.0)
    
    p2 = c2.paragraphs[0]
    p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r2 = p2.add_run(str(page_no))
    r2.font.name = 'Arial'
    r2.font.size = Pt(9.0)

# ==============================================================================
# PAGES 5 TO 34: EXPERIMENTS 1 TO 15 (2 PAGES PER EXPERIMENT)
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
    p_head = doc.add_paragraph()
    p_head.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_head.paragraph_format.space_before = Pt(6)
    p_head.paragraph_format.space_after = Pt(8)
    r_h = p_head.add_run(exp['header'])
    r_h.font.name = 'Arial'
    r_h.font.size = Pt(13)
    r_h.font.bold = True
    r_h.font.underline = True
    
    # X.1 Aim
    p_aim_lbl = doc.add_paragraph()
    p_aim_lbl.paragraph_format.space_after = Pt(2)
    r_aim_lbl = p_aim_lbl.add_run(f"{exp_num}.1 Aim")
    r_aim_lbl.font.name = 'Arial'
    r_aim_lbl.font.bold = True
    r_aim_lbl.font.size = Pt(11)
    
    p_aim = doc.add_paragraph(exp['aim'])
    p_aim.paragraph_format.space_after = Pt(6)
    p_aim.runs[0].font.name = 'Arial'
    p_aim.runs[0].font.size = Pt(9.5)
    
    # X.2 Tools Used
    p_tools_lbl = doc.add_paragraph()
    p_tools_lbl.paragraph_format.space_after = Pt(2)
    r_tools_lbl = p_tools_lbl.add_run(f"{exp_num}.2 Tools Used")
    r_tools_lbl.font.name = 'Arial'
    r_tools_lbl.font.bold = True
    r_tools_lbl.font.size = Pt(11)
    
    p_tools = doc.add_paragraph()
    p_tools.paragraph_format.space_after = Pt(2)
    r_tech_lbl = p_tools.add_run("Technology: ")
    r_tech_lbl.font.name = 'Arial'
    r_tech_lbl.font.bold = True
    r_tech_lbl.font.size = Pt(9.5)
    r_tech_val = p_tools.add_run(exp['technology'])
    r_tech_val.font.name = 'Arial'
    r_tech_val.font.size = Pt(9.5)
    
    p_ai = doc.add_paragraph()
    p_ai.paragraph_format.space_after = Pt(6)
    r_ai_lbl = p_ai.add_run("AI tool: ")
    r_ai_lbl.font.name = 'Arial'
    r_ai_lbl.font.bold = True
    r_ai_lbl.font.size = Pt(9.5)
    r_ai_val = p_ai.add_run(exp['ai_tool'])
    r_ai_val.font.name = 'Arial'
    r_ai_val.font.size = Pt(9.5)
    
    # X.3 Architecture / Workflow
    p_arch_lbl = doc.add_paragraph()
    p_arch_lbl.paragraph_format.space_after = Pt(3)
    r_arch_lbl = p_arch_lbl.add_run(f"{exp_num}.3 Architecture / Workflow")
    r_arch_lbl.font.name = 'Arial'
    r_arch_lbl.font.bold = True
    r_arch_lbl.font.size = Pt(11)
    
    # Diagram Image
    arch_img_name = img_map[exp_num]['arch']
    arch_img_path = os.path.join(IMG_DIR, arch_img_name)
    if os.path.exists(arch_img_path):
        p_diag = doc.add_paragraph()
        p_diag.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_diag.paragraph_format.space_after = Pt(2)
        with Image.open(arch_img_path) as im:
            iw, ih = im.size
        target_w = 6.2
        target_h = target_w * (ih / iw)
        if target_h > 2.1:
            target_h = 2.1
            target_w = target_h * (iw / ih)
        p_diag.add_run().add_picture(arch_img_path, width=Inches(target_w))
        
    p_arch_note = doc.add_paragraph()
    p_arch_note.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_arch_note.paragraph_format.space_after = Pt(6)
    r_note = p_arch_note.add_run("Shaded boxes are the steps where AI was used.")
    r_note.font.name = 'Arial'
    r_note.font.italic = True
    r_note.font.size = Pt(8.5)
    
    # X.4 Procedure
    p_proc_lbl = doc.add_paragraph()
    p_proc_lbl.paragraph_format.space_after = Pt(3)
    r_proc_lbl = p_proc_lbl.add_run(f"{exp_num}.4 Procedure")
    r_proc_lbl.font.name = 'Arial'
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
    set_cell_margins(c0, top=50, bottom=50, left=60, right=60)
    set_cell_margins(c1, top=50, bottom=50, left=60, right=60)
    
    p_th0 = c0.paragraphs[0]
    r_th0 = p_th0.add_run("Stage")
    r_th0.font.name = 'Arial'
    r_th0.font.bold = True
    r_th0.font.size = Pt(9.0)
    
    p_th1 = c1.paragraphs[0]
    r_th1 = p_th1.add_run("What was done")
    r_th1.font.name = 'Arial'
    r_th1.font.bold = True
    r_th1.font.size = Pt(9.0)
    
    # Table Data Rows
    for r_idx, r_item in enumerate(rows_data, 1):
        cell_stage = tbl_proc.cell(r_idx, 0)
        cell_what = tbl_proc.cell(r_idx, 1)
        
        cell_stage.width = col_proc_w[0]
        cell_what.width = col_proc_w[1]
        
        set_cell_margins(cell_stage, top=35, bottom=35, left=50, right=50)
        set_cell_margins(cell_what, top=35, bottom=35, left=50, right=50)
        
        p_st = cell_stage.paragraphs[0]
        r_st = p_st.add_run(r_item['stage'])
        r_st.font.name = 'Arial'
        r_st.font.size = Pt(8.0)
        
        p_wh = cell_what.paragraphs[0]
        r_wh = p_wh.add_run(r_item['what_done'])
        r_wh.font.name = 'Arial'
        r_wh.font.size = Pt(8.0)

    # ----------------------------------------------------
    # SECOND PAGE OF EXPERIMENT (Prompt, Output, Conclusion)
    # ----------------------------------------------------
    doc.add_page_break()
    
    # X.5 AI Prompt Used
    p_prompt_lbl = doc.add_paragraph()
    p_prompt_lbl.paragraph_format.space_before = Pt(6)
    p_prompt_lbl.paragraph_format.space_after = Pt(3)
    r_pr_lbl = p_prompt_lbl.add_run(f"{exp_num}.5 AI Prompt Used")
    r_pr_lbl.font.name = 'Arial'
    r_pr_lbl.font.bold = True
    r_pr_lbl.font.size = Pt(11)
    
    # Prompt Callout Box
    tbl_pbox = doc.add_table(rows=1, cols=1)
    tbl_pbox.alignment = WD_TABLE_ALIGNMENT.CENTER
    c_pbox = tbl_pbox.cell(0, 0)
    c_pbox.width = Inches(6.7)
    set_cell_background(c_pbox, "F8F9FA")
    set_cell_box_border(c_pbox, color="D0D5DD", sz="6")
    set_cell_margins(c_pbox, top=60, bottom=60, left=80, right=80)
    
    p_pb = c_pbox.paragraphs[0]
    p_pb.paragraph_format.line_spacing = 1.15
    p_pb.paragraph_format.space_after = Pt(0)
    
    # Replace any legacy name/roll with Shanvi / 23bcon1740 in prompt text
    prompt_clean = exp['prompt'].replace("Rakshit Singh", "Shanvi").replace("Rakshit", "Shanvi").replace("23bcon0725", "23bcon1740").replace("23BCON0725", "23bcon1740")
    
    r_pb = p_pb.add_run(prompt_clean)
    r_pb.font.name = 'Consolas'
    r_pb.font.size = Pt(8.0)
    r_pb.font.color.rgb = RGBColor(0x22, 0x22, 0x22)
    
    # X.6 Output
    p_out_lbl = doc.add_paragraph()
    p_out_lbl.paragraph_format.space_before = Pt(8)
    p_out_lbl.paragraph_format.space_after = Pt(3)
    r_out_lbl = p_out_lbl.add_run(f"{exp_num}.6 Output")
    r_out_lbl.font.name = 'Arial'
    r_out_lbl.font.bold = True
    r_out_lbl.font.size = Pt(11)
    
    # Output Screenshot(s)
    out_img_names = img_map[exp_num]['out']
    num_imgs = len(out_img_names)
    
    for o_idx, o_name in enumerate(out_img_names):
        o_path = os.path.join(IMG_DIR, o_name)
        if os.path.exists(o_path):
            p_img = doc.add_paragraph()
            p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p_img.paragraph_format.space_after = Pt(2)
            
            with Image.open(o_path) as im:
                ow, oh = im.size
            
            if num_imgs == 1:
                t_w = 6.2
                t_h = t_w * (oh / ow)
                if t_h > 2.8:
                    t_h = 2.8
                    t_w = t_h * (ow / oh)
            else:
                t_w = 5.6
                t_h = t_w * (oh / ow)
                if t_h > 1.8:
                    t_h = 1.8
                    t_w = t_h * (ow / oh)
                    
            p_img.add_run().add_picture(o_path, width=Inches(t_w))
            
    # Output caption
    p_cap = doc.add_paragraph()
    p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_cap.paragraph_format.space_after = Pt(6)
    r_cap = p_cap.add_run(exp['out_title'])
    r_cap.font.name = 'Arial'
    r_cap.font.italic = True
    r_cap.font.size = Pt(8.5)
    
    # X.7 Conclusion
    p_concl_lbl = doc.add_paragraph()
    p_concl_lbl.paragraph_format.space_before = Pt(4)
    p_concl_lbl.paragraph_format.space_after = Pt(2)
    r_cc_lbl = p_concl_lbl.add_run(f"{exp_num}.7 Conclusion")
    r_cc_lbl.font.name = 'Arial'
    r_cc_lbl.font.bold = True
    r_cc_lbl.font.size = Pt(11)
    
    p_concl = doc.add_paragraph(exp['conclusion'])
    p_concl.paragraph_format.space_after = Pt(0)
    p_concl.runs[0].font.name = 'Arial'
    p_concl.runs[0].font.size = Pt(9.0)

# Save document to all target locations
for p in OUTPUT_PATHS:
    os.makedirs(os.path.dirname(p), exist_ok=True)
    doc.save(p)
    print(f"Saved: {p} (size: {os.path.getsize(p)} bytes)")
