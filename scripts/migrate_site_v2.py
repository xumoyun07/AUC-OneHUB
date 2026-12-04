"""Migrate content and verified media assets from site-v2 into structured JSON files."""

import html as html_lib
import json
import os
import re
import shutil
from pathlib import Path

SITE_V2 = Path(r"z:\AUC Platform\site-v2")
OUT_ROOT = Path(r"z:\AUC Platform\website v3")
DATA_DIR = OUT_ROOT / "src" / "data"
IMG_DIR = OUT_ROOT / "public" / "images"

DATA_DIR.mkdir(parents=True, exist_ok=True)
for sub in ["brand", "campus", "leadership", "partners", "posts", "financial", "schools"]:
    (IMG_DIR / sub).mkdir(parents=True, exist_ok=True)

# Remove giant unoptimized campus-entrance.png if replaced by campus-entrance.jpg
old_png = IMG_DIR / "campus" / "campus-entrance.png"
if old_png.exists():
    old_png.unlink()


def decode(text: str) -> str:
    return html_lib.unescape(re.sub(r"\s+", " ", text or "")).strip()


def html_to_lines(raw_html: str) -> list[str]:
    if not raw_html:
        return []
    txt = re.sub(r"<(h[1-6]|p|li|tr|div|section|br)[^>]*>", "\n", raw_html, flags=re.I)
    txt = re.sub(r"<[^>]+>", " ", txt)
    lines = []
    for line in txt.splitlines():
        cleaned = decode(line)
        cleaned = re.sub(r"^[•\-\u2022]\s*", "", cleaned).strip()
        if cleaned and cleaned not in {"&nbsp;", "|", "•"}:
            lines.append(cleaned)
    return lines


def extract_upload_paths(raw_html: str) -> list[str]:
    paths = re.findall(r"wp-content/uploads/([^\s\"'<>?]+)", raw_html or "")
    seen: list[str] = []
    for p in paths:
        if p.startswith("elementor/"):
            continue
        if p not in seen:
            seen.append(p)
    return seen


def copy_asset(rel_upload_path: str, dest_subdir: str, preferred_name: str | None = None) -> str | None:
    if not rel_upload_path:
        return None
    rel_clean = rel_upload_path.lstrip("/").replace("/", os.sep)
    src = SITE_V2 / "assets" / "wp-content" / "uploads" / rel_clean
    if not src.exists():
        base_try = re.sub(r"-\d+x\d+(?=\.[^.]+$)", "", rel_clean)
        src_try = SITE_V2 / "assets" / "wp-content" / "uploads" / base_try
        if src_try.exists():
            src = src_try
        else:
            return None
    filename = preferred_name or src.name
    dest = IMG_DIR / dest_subdir / filename
    if not dest.exists():
        shutil.copy2(src, dest)
    return f"/images/{dest_subdir}/{filename}"


def copy_url_asset(source_url: str, dest_subdir: str, preferred_name: str | None = None) -> str | None:
    if not source_url:
        return None
    m = re.search(r"wp-content/uploads/([^\s\"'<>?]+)", source_url)
    if not m:
        return None
    return copy_asset(m.group(1), dest_subdir, preferred_name)


def extract_codes(lines: list[str], level: str) -> tuple[str, str, str]:
    """Return (raw_course_code, kpt_code, clean_mqa_code)."""
    raw_code = ""
    for i, line in enumerate(lines[:15]):
        low = line.lower()
        if low.startswith("course code:"):
            val = line.split(":", 1)[1].strip()
            if not val and i + 1 < len(lines):
                val = lines[i + 1].strip()
            raw_code = val
            break
        if any(k in line for k in ["HT-", "I561-", "N821-", "FB-"]):
            raw_code = line.strip()
            break

    blob = raw_code or " ".join(lines[:10])

    # Extract KPT / JPT code like N/0916/4/0019, R2/213/4/0237, R-DL/0112/4/0102
    kpt_match = re.search(r"([RN](?:-DL|\d)?/\d{3,4}/\d/\d{4}[A-Z]?)", blob)
    kpt_code = kpt_match.group(1) if kpt_match else ""

    # Extract MQA code like (MQA/PA 18456), (PA 17046), (FA14726), (A5933)
    mqa_match = re.search(r"(?:MQA\s*/\s*)?(PA|FA|A)\s*0*(\d{4,6})", blob, re.I)
    mqa_code = ""
    if mqa_match:
        prefix = mqa_match.group(1).upper()
        num = mqa_match.group(2)
        mqa_code = f"MQA/{prefix} {num}"
    else:
        # JPK NOSS code for SKM / DKM
        jpk_match = re.search(r"([A-Z]{1,3}\d{0,3}-\d{3}-\d:\d{4})", blob)
        if jpk_match:
            mqa_code = f"JPK {jpk_match.group(1)}"
        elif kpt_code:
            mqa_code = f"KPT {kpt_code}"
        elif level in {"SKM", "DKM"}:
            mqa_code = f"JPK Accredited ({level})"
        else:
            mqa_code = "MQA Accredited"

    return raw_code.strip("() "), kpt_code, mqa_code


def parse_programme(
    post: dict,
    school_slug_by_cat: dict[int, str],
    school_name_by_slug: dict[str, str],
) -> dict:
    raw = post["content"]["rendered"]
    lines = html_to_lines(raw)
    slug = post["slug"]
    legacy_slug = slug
    if slug == "bachelor-in-artificial-intelligience":
        slug = "bachelor-in-artificial-intelligence"

    title = decode(post["title"]["rendered"]).replace("Intelligience", "Intelligence")

    level_map = {
        9: "SKM",
        28: "DKM",
        10: "Foundation",
        11: "Diploma",
        12: "Bachelor",
        13: "Masters",
        14: "PhD",
    }
    level = "Diploma"
    for cid in post.get("categories", []):
        if cid in level_map:
            level = level_map[cid]
            break

    school_slug = "school-of-business-management-technology-accounting"
    for cid in post.get("categories", []):
        if cid in school_slug_by_cat:
            school_slug = school_slug_by_cat[cid]
            break

    if "artificial-intelligence" in slug or "information-technology" in slug or "cyber-security" in slug:
        school_slug = "school-of-information-technology"
    elif "music" in slug or "performing-arts" in slug or "graphic-design" in slug or "multimedia" in slug or "arts-and-design" in slug:
        school_slug = "school-of-visual-communication"
    elif "architecture" in slug:
        school_slug = "school-of-built-environment"
    elif "pharmacy" in slug or "healthcare" in slug:
        school_slug = "school-of-healthcare"
    elif "early-childhood" in slug or "tesl" in slug or "education" in slug:
        school_slug = "school-of-education-language-general-studies"
    elif any(k in slug for k in ["hospitality", "hotel", "tourism", "culinary", "event-management", "haji", "kulinari", "pastri", "roti"]):
        school_slug = "school-of-hospitality-tourism-management"
    elif "engineering" in slug:
        school_slug = "school-of-engineering"

    course_code, kpt_code, mqa_code = extract_codes(lines, level)
    study_mode = "Full Time"
    duration = ""
    intakes = "January, May, September"

    for line in lines[:20]:
        low = line.lower()
        if low.startswith("study mode:"):
            study_mode = line.split(":", 1)[1].strip() or study_mode
        elif low.startswith("duration of study:") or low.startswith("duration:"):
            duration = line.split(":", 1)[1].strip()
        elif low.startswith("intakes:") or low.startswith("intake:"):
            intakes = line.split(":", 1)[1].strip() or intakes

    overview: list[str] = []
    modules: list[str] = []
    entry_local: list[str] = []
    entry_intl: list[str] = []
    careers: list[str] = []

    section = "meta"
    for line in lines:
        low = line.lower().strip(": ")
        # Stop before site footer / sidebar clutter embedded in WP post content
        if low in {"apply now", "contact info", "download brochure", "enquire now"}:
            section = "stop"
            continue
        if section == "stop" or low.startswith("13, persiaran kewajipan") or low == "enquiry@alfa.edu.my":
            break

        if low in {"programme overview", "overview", "course overview"}:
            section = "overview"
            continue
        if low in {
            "programme structure",
            "course structure",
            "course outlines",
            "course outline",
            "course module",
            "course modules",
            "curriculum",
        }:
            section = "structure"
            continue
        if low.startswith("entry requirement") or low.startswith("syarat kemasukan"):
            section = "entry_local"
            continue
        if (
            "additional requirement" in low
            or "english competency requirement" in low
            or ("international student" in low and len(line) < 70)
        ):
            section = "entry_intl"
            continue
        if low.startswith("career prospect") or low.startswith("career opportunit") or low.startswith("peluang kerjaya"):
            section = "careers"
            continue

        if section == "overview" and len(line) > 25:
            overview.append(line)
        elif section == "structure":
            if len(line) > 2 and line not in modules:
                modules.append(line)
        elif section == "entry_local":
            if len(line) > 6:
                entry_local.append(line)
        elif section == "entry_intl":
            if len(line) > 6:
                entry_intl.append(line)
        elif section == "careers":
            if not low.startswith("setelah pelatih") and len(line) > 2:
                careers.append(line)

    if not overview:
        overview = [
            f"{title} at ALFA University College prepares graduates with industry-aligned knowledge, applied practical training, and academic excellence under MQA standards."
        ]

    is_research = "by research" in title.lower() or level == "PhD"
    delivery_type = "TVET" if level in {"SKM", "DKM"} else "Research" if is_research else "Coursework"

    return {
        "id": post["id"],
        "slug": slug,
        "legacySlug": legacy_slug,
        "title": title,
        "level": level,
        "deliveryType": delivery_type,
        "schoolSlug": school_slug,
        "schoolName": school_name_by_slug.get(school_slug, "ALFA University College"),
        "courseCode": course_code,
        "kptCode": kpt_code,
        "mqaCode": mqa_code,
        "studyMode": study_mode,
        "duration": duration or ("3 Years" if level == "Bachelor" else "2.5 Years" if level == "Diploma" else "1–2 Years"),
        "intakes": intakes,
        "overview": overview[:4],
        "modules": modules[:50],
        "entryRequirementsLocal": entry_local[:12],
        "entryRequirementsInternational": entry_intl[:8],
        "careerProspects": careers[:12],
        "tuitionStatus": "Pending 2026/2027 schedule from Admissions",
    }


def main():
    pages_raw = json.load(open(SITE_V2 / "api" / "pages.json", encoding="utf-8"))
    posts_raw = json.load(open(SITE_V2 / "api" / "posts.json", encoding="utf-8"))
    cats_raw = json.load(open(SITE_V2 / "api" / "categories.json", encoding="utf-8"))
    media_raw = json.load(open(SITE_V2 / "api" / "media.json", encoding="utf-8"))

    pages_by_slug = {p["slug"]: p for p in pages_raw}
    media_by_id = {m["id"]: m.get("source_url", "") for m in media_raw}
    cat_by_id = {c["id"]: c for c in cats_raw}

    brand_logos = {
        "dark": "/images/brand/alfa-logo-dark.png",
        "light": "/images/brand/alfa-logo-light.png",
        "mark": copy_asset("ALFA-Logo.webp", "brand", "alfa-mark.webp") or "/images/brand/alfa-mark.webp",
        "theImpact": copy_asset("THE.webp", "brand", "the-impact.webp") or "/images/brand/the-impact.webp",
        "edupreme": copy_asset("Logo_Edupreme_1.png", "brand", "edupreme.png") or "/images/brand/edupreme.png",
    }

    campus_hero = "/images/campus/campus-entrance.jpg"
    about_building = copy_asset("ALFA-University-College-Building.jpg", "campus", "alfa-building.jpg")
    subang_campus = copy_asset("ALFA-Subang-Campus.webp", "campus", "alfa-subang-campus.webp")
    bachelor_student = copy_asset("ALFA-Bachelor-Student.webp", "campus", "alfa-bachelor-student.webp")
    pilc_img = copy_asset("group-of-happy-international-students-posing-outdoors-near-university-building.jpg", "campus", "pilc-students.jpg")
    grad_img = copy_asset("happy-students-graduating-from-university.jpg", "campus", "graduating-students.jpg")
    library_img = copy_asset("two-students-working-in-library.jpg", "campus", "library-study.jpg")

    school_images = {
        "school-of-visual-communication": copy_asset("young-students-painting-on-canvas-during-lesson-in-faculty-of-arts-university.jpg", "schools", "visual-communication.jpg"),
        "school-of-business-management-technology-accounting": copy_asset("university-students-using-laptops-and-digital-tablet-working-together.jpg", "schools", "business.jpg"),
        "school-of-information-technology": copy_asset("Computer-Labs-1.webp", "schools", "information-technology.webp"),
        "school-of-built-environment": copy_asset("Studios-1.webp", "schools", "built-environment.webp"),
        "school-of-healthcare": copy_asset("doctor-examines-the-patient-s-pulse-with-stethoscope-and-records-the-results-health-medical-checkup.jpg", "schools", "health-science.jpg"),
        "school-of-hospitality-tourism-management": copy_asset("Theatre-Rooms-1.webp", "schools", "hospitality.webp"),
        "school-of-education-language-general-studies": copy_asset("maths-teacher-teaching-students-at-school.jpg", "schools", "education.jpg"),
        "school-of-engineering": copy_asset("Library-3.webp", "schools", "engineering.webp"),
    }

    school_slugs = list(school_images.keys())
    school_slug_by_cat = {
        15: "school-of-visual-communication",
        20: "school-of-business-management-technology-accounting",
        41: "school-of-information-technology",
        21: "school-of-built-environment",
        19: "school-of-healthcare",
        17: "school-of-hospitality-tourism-management",
        16: "school-of-education-language-general-studies",
        18: "school-of-engineering",
    }

    schools = []
    school_name_by_slug = {}
    for sslug in school_slugs:
        p = pages_by_slug.get(sslug)
        if not p:
            continue
        title = decode(p["title"]["rendered"])
        school_name_by_slug[sslug] = title
        lines = html_to_lines(p["content"]["rendered"])
        overview = [l for l in lines if len(l) > 45 and not l.lower().startswith("our programmes")][:4]
        schools.append({
            "slug": sslug,
            "name": title,
            "shortName": title.replace("School of ", "").replace("Faculty of ", ""),
            "overview": overview,
            "image": school_images.get(sslug),
        })

    prog_posts = [p for p in posts_raw if 7 in p.get("categories", [])]
    programmes = [parse_programme(p, school_slug_by_cat, school_name_by_slug) for p in prog_posts]
    for s in schools:
        s["programmeCount"] = sum(1 for pr in programmes if pr["schoolSlug"] == s["slug"])

    news_posts = []
    for p in posts_raw:
        if 7 in p.get("categories", []):
            continue
        img_url = media_by_id.get(p.get("featured_media", 0), "")
        local_img = copy_url_asset(img_url, "posts") if img_url else None
        lines = html_to_lines(p["content"]["rendered"])
        excerpt = decode(re.sub(r"<[^>]+>", " ", p.get("excerpt", {}).get("rendered", "")))
        if not excerpt and lines:
            excerpt = lines[0][:220]
        cat_names = [decode(cat_by_id[cid]["name"]) for cid in p.get("categories", []) if cid in cat_by_id]
        cat_slugs = [cat_by_id[cid]["slug"] for cid in p.get("categories", []) if cid in cat_by_id]
        news_posts.append({
            "id": p["id"],
            "slug": p["slug"],
            "title": decode(p["title"]["rendered"]),
            "date": p.get("date", "")[:10],
            "categories": cat_names,
            "categorySlugs": cat_slugs,
            "excerpt": excerpt,
            "paragraphs": lines[:20],
            "image": local_img,
        })

    chairman_lines = html_to_lines(pages_by_slug["welcome-message-by-chairman"]["content"]["rendered"])
    md_lines = html_to_lines(pages_by_slug["welcome-message-by-managing-director"]["content"]["rendered"])
    vc_lines = html_to_lines(pages_by_slug["welcome-message-by-vice-chancellor"]["content"]["rendered"])

    leadership = {
        "executives": [
            {
                "id": "chairman",
                "name": "Prof. Dr. Shaharuddin Bin Mohd Satha",
                "role": "Chairman",
                "image": copy_asset("ALFA-University-College-Chairman.webp", "leadership"),
                "message": [l for l in chairman_lines[2:] if len(l) > 25],
            },
            {
                "id": "managing-director",
                "name": "Dr. Fairuz Bin Kamarulzaman",
                "role": "Managing Director",
                "image": copy_asset("ALFA-University-College-Managing-Director.webp", "leadership"),
                "message": [l for l in md_lines[2:-3] if len(l) > 20],
            },
            {
                "id": "vice-chancellor",
                "name": "Prof. Dr. Nurliza Binti Muslim",
                "role": "Vice-Chancellor / Chief Executive Officer",
                "image": copy_asset("ALFA-University-College-Vice-Chancellor.webp", "leadership"),
                "message": [l for l in vc_lines[2:-2] if len(l) > 20],
            },
        ],
        "board": [
            {
                "name": "Prof. Dr. Mohd Zambri Bin Jaafar",
                "role": "Member, Board of Governors",
                "image": copy_asset("Prof.-Dr.-Mohd-Zambri-Bin-Jaafar.webp", "leadership"),
            },
            {
                "name": "Prof. Datuk Dr. Yahya Bin Ibrahim",
                "role": "Member, Board of Governors",
                "image": copy_asset("Prof.-Datuk-Dr.-Yahya-Bin-Ibrahim.webp", "leadership"),
            },
        ],
    }

    partner_imgs = []
    if "university-partners" in pages_by_slug:
        for imp in extract_upload_paths(pages_by_slug["university-partners"]["content"]["rendered"]):
            copied = copy_asset(imp, "partners")
            if copied and not any(x["logo"] == copied for x in partner_imgs):
                label = Path(copied).stem.replace("-", " ").replace("_", " ")
                partner_imgs.append({"name": label, "logo": copied})

    facility_imgs = []
    if "life-at-alfa" in pages_by_slug:
        for imp in extract_upload_paths(pages_by_slug["life-at-alfa"]["content"]["rendered"]):
            if re.search(r"-\d+x\d+\.", imp):
                continue
            copied = copy_asset(imp, "campus")
            if copied and copied not in facility_imgs:
                facility_imgs.append(copied)

    fin_imgs = {
        "ptptn": copy_asset("PTPTN-Loan.webp", "financial"),
        "bankRakyat": copy_asset("Bank-Rakyat-Education-Loan.webp", "financial"),
        "epf": copy_asset("EPF-Withdrawal.webp", "financial"),
    }

    about_lines = [l for l in html_to_lines(pages_by_slug["about-alfa"]["content"]["rendered"]) if len(l) > 35]
    malaysian_lines = [l for l in html_to_lines(pages_by_slug["malaysian-students"]["content"]["rendered"]) if len(l) > 25]
    intl_lines = [l for l in html_to_lines(pages_by_slug["international-students"]["content"]["rendered"]) if len(l) > 25]
    fin_lines = [l for l in html_to_lines(pages_by_slug["financial-assistance"]["content"]["rendered"]) if len(l) > 25]
    lifelong_lines = [l for l in html_to_lines(pages_by_slug["lifelong-learning-access-policy"]["content"]["rendered"]) if len(l) > 25]
    pilc_lines = [
        l.replace("PLIC Language Center", "PILC Language Center").replace("PLIC also", "PILC also")
        for l in html_to_lines(pages_by_slug["pilc-language-center"]["content"]["rendered"])
        if len(l) > 25
    ]
    career_lines = [l for l in html_to_lines(pages_by_slug["career"]["content"]["rendered"]) if len(l) > 25]

    sdg_goals = []
    for gslug, num, color in [
        ("goal-1-no-poverty", "SDG 1", "#E5243B"),
        ("goal-4-quality-education", "SDG 4", "#C5192D"),
        ("goal-5-gender-equality", "SDG 5", "#FF3A21"),
        ("goal-17-partnerships-for-the-goals", "SDG 17", "#19486A"),
    ]:
        gp = pages_by_slug.get(gslug)
        if gp:
            glines = [l for l in html_to_lines(gp["content"]["rendered"]) if len(l) > 25]
            sdg_goals.append({
                "slug": gslug,
                "code": num,
                "color": color,
                "title": decode(gp["title"]["rendered"]),
                "paragraphs": glines[:10],
            })

    pages_out = {
        "brand": {
            "name": "ALFA University College",
            "shortName": "AUC",
            "tagline": "Inspire. Innovate. Impact",
            "kptCode": "DKU047(B) / KP(JPS)5195/IPTS/775 (7)",
            "primaryColor": "#DA291C",
            "primaryDark": "#BD2217",
            "established": "1999",
            "logos": brand_logos,
        },
        "hero": {
            "campusImage": campus_hero,
            "buildingImage": about_building,
            "subangCampus": subang_campus,
            "bachelorStudent": bachelor_student,
            "pilcImage": pilc_img,
            "graduatingImage": grad_img,
            "libraryImage": library_img,
        },
        "about": {
            "title": "About ALFA University College",
            "paragraphs": about_lines[:14],
            "buildingImage": about_building,
            "subangCampus": subang_campus,
        },
        "leadership": leadership,
        "partners": partner_imgs[:24],
        "lifeAtAlfa": {
            "facilities": [
                {"name": "Design & Creative Studios", "category": "Studios"},
                {"name": "Computer & Cybersecurity Labs", "category": "Technology"},
                {"name": "Academic Library & Digital Hub", "category": "Research"},
                {"name": "Culinary & Hospitality Kitchens", "category": "Hospitality"},
                {"name": "Lecture Theatres & Classrooms", "category": "Academics"},
                {"name": "Student Lounge & Collaboration Zones", "category": "Campus Life"},
            ],
            "gallery": facility_imgs[:12],
        },
        "pilc": {
            "title": "Professional International Language Centre (PILC)",
            "image": pilc_img,
            "paragraphs": pilc_lines[:10],
        },
        "admissions": {
            "malaysian": malaysian_lines[:18],
            "international": intl_lines[:18],
            "financial": fin_lines[:20],
            "financialImages": fin_imgs,
            "payment": {
                "beneficiary": "Alfa Education Group Sdn Bhd",
                "accountNumber": "04500316520",
                "bankName": "Hong Leong Bank",
                "branch": "Subang Jaya Branch, Petaling Jaya, Selangor, Malaysia",
                "swiftCode": "HLBBMYKL",
                "billplzNote": "Online FPX / Card Gateway powered by Billplz is scheduled for Phase 2 Portal Activation.",
            },
        },
        "lifelongLearning": lifelong_lines[:16],
        "career": career_lines[:12],
        "sdg": {
            "overview": [l for l in html_to_lines(pages_by_slug["sustainable-development-goals"]["content"]["rendered"]) if len(l) > 25][:8],
            "goals": sdg_goals,
        },
        "contact": {
            "address": "13, Persiaran Kewajipan, USJ 1, 47600 Subang Jaya, Selangor, Malaysia",
            "phone": "+603 5631 9208",
            "emails": {
                "general": "enquiry@alfa.edu.my",
                "admissions": "admissions@alfa.edu.my",
                "apel": "apel@alfa.edu.my",
            },
            "socials": {
                "facebook": "https://www.facebook.com/ALFAUniversityCollege",
                "instagram": "https://www.instagram.com/alfauniversitycollege/",
                "tiktok": "https://www.tiktok.com/@alfauniversitycollege",
                "youtube": "https://www.youtube.com/@ALFAUniversityCollege",
            },
        },
    }

    redirects: list[dict[str, str]] = [
        {"source": "/home", "destination": "/"},
        {"source": "/welcome-message-by-chairman", "destination": "/leadership-governance#chairman"},
        {"source": "/welcome-message-by-managing-director", "destination": "/leadership-governance#managing-director"},
        {"source": "/welcome-message-by-vice-chancellor", "destination": "/leadership-governance#vice-chancellor"},
        {"source": "/malaysian-students", "destination": "/admissions/malaysian-students"},
        {"source": "/international-students", "destination": "/admissions/international-students"},
        {"source": "/financial-assistance", "destination": "/admissions/financial-assistance"},
        {"source": "/payment-methods", "destination": "/admissions/payment-methods"},
        {"source": "/course", "destination": "/programmes"},
        {"source": "/sample-page", "destination": "/"},
        {"source": "/single-post", "destination": "/news"},
        {"source": "/404-page", "destination": "/404"},
        {"source": "/goal-1-no-poverty", "destination": "/sustainable-development-goals/goal-1-no-poverty"},
        {"source": "/goal-4-quality-education", "destination": "/sustainable-development-goals/goal-4-quality-education"},
        {"source": "/goal-5-gender-equality", "destination": "/sustainable-development-goals/goal-5-gender-equality"},
        {"source": "/goal-17-partnerships-for-the-goals", "destination": "/sustainable-development-goals/goal-17-partnerships-for-the-goals"},
        {"source": "/bachelor-in-artificial-intelligience", "destination": "/programmes/bachelor-in-artificial-intelligence"},
    ]
    for sslug in school_slugs:
        redirects.append({"source": f"/{sslug}", "destination": f"/schools/{sslug}"})
    for pr in programmes:
        redirects.append({"source": f"/{pr['legacySlug']}", "destination": f"/programmes/{pr['slug']}"})
        if pr["legacySlug"] != pr["slug"]:
            redirects.append({"source": f"/programmes/{pr['legacySlug']}", "destination": f"/programmes/{pr['slug']}"})
    for np in news_posts:
        redirects.append({"source": f"/{np['slug']}", "destination": f"/news/{np['slug']}"})

    with open(DATA_DIR / "programmes.json", "w", encoding="utf-8") as f:
        json.dump(programmes, f, indent=2, ensure_ascii=False)
    with open(DATA_DIR / "schools.json", "w", encoding="utf-8") as f:
        json.dump(schools, f, indent=2, ensure_ascii=False)
    with open(DATA_DIR / "posts.json", "w", encoding="utf-8") as f:
        json.dump(news_posts, f, indent=2, ensure_ascii=False)
    with open(DATA_DIR / "pages.json", "w", encoding="utf-8") as f:
        json.dump(pages_out, f, indent=2, ensure_ascii=False)
    with open(DATA_DIR / "redirects.json", "w", encoding="utf-8") as f:
        json.dump(redirects, f, indent=2, ensure_ascii=False)

    generic_mqa = sum(1 for pr in programmes if pr["mqaCode"] == "MQA Accredited")
    no_mod = sum(1 for pr in programmes if not pr["modules"] and pr["deliveryType"] != "Research")
    no_car = sum(1 for pr in programmes if not pr["careerProspects"])
    print(f"Migrated {len(programmes)} programmes | generic_mqa={generic_mqa} | non-research_no_modules={no_mod} | no_careers={no_car}")


if __name__ == "__main__":
    main()
