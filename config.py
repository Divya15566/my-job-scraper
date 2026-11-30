import os

from dotenv import load_dotenv

load_dotenv()

# Discord webhook URL
DISCORD_WEBHOOK_URL = os.environ.get("DISCORD_WEBHOOK_URL", "")

# Google Sheets Webhook URL (optional, for auto-syncing jobs to Google Sheets)
GOOGLE_SHEET_WEBHOOK_URL = os.environ.get("GOOGLE_SHEET_WEBHOOK_URL", "")

# Jooble API key (free from https://jooble.org/api/about)
JOOBLE_API_KEY = os.environ.get("JOOBLE_API_KEY", "")


# ── Search settings ────────────────────────────────────────────────────
SEARCH_KEYWORDS = [
    "Data Analyst",
    "Junior Data Analyst",
    "Entry Level Data Analyst",
    "SQL Analyst",
    "Reporting Analyst",
    "MIS Analyst",
    "Business Intelligence Analyst",
    "BI Analyst",
    "Python Data Analyst",
    "Data Operations Analyst",
    "Junior Business Analyst",
    "Data Analyst Intern",
    "Analytics Intern",
    "AI Trainer",
    "AI Data Trainer",
    "AI Evaluator",
    "AI Response Evaluator",
    "Data Annotator",
    "Data Quality Analyst",
    "Data Associate",
]

# Relevant domain terms — job title must strictly relate to Flutter/Dart or Mobile
RELEVANT_TITLE_TERMS = [
    "data analyst",
    "junior data analyst",
    "entry level data analyst",
    "sql analyst",
    "reporting analyst",
    "mis analyst",
    "business intelligence analyst",
    "bi analyst",
    "python data analyst",
    "data operations analyst",
    "junior business analyst",
    "data analyst intern",
    "analytics intern",
    "ai trainer",
    "ai data trainer",
    "ai evaluator",
    "ai response evaluator",
    "data annotator",
    "data quality analyst",
    "data associate",
    "data reviewer",
    "data labeler",
    "ai annotation",
    "data annotation",
    "data validation",
    "data entry analyst",
]


# Location for job search
LOCATION = "Bengaluru, Karnataka, India"

# f_TPR filter: r600 = jobs posted in last 10 minutes
TIME_FILTER = "r86400"

# Startup sweep: one 24-hour search per keyword when the project starts
STARTUP_TIME_FILTER = "r86400"          # 24 hours in seconds
STARTUP_MAX_JOB_AGE_HOURS = 24          # allow jobs up to 24h old during startup

# 5-minute gap between each full pass of all keywords
RUN_INTERVAL = 300

# 20-40s between each keyword search (Selenium-based scrapers)
SEARCH_DELAY_MIN = 20
SEARCH_DELAY_MAX = 40

# Max age of job posting to notify (in hours)
MAX_JOB_AGE_HOURS = 24

# Experience level filter: 1 = Internship, 2 = Entry level, 3 = Associate
EXPERIENCE_LEVELS = ["1", "2"]

# Blacklisted companies — jobs from these are skipped
BLACKLISTED_COMPANIES = [
    "skoollage",
    "dexter's tech",
    "sportsbuzz",
    "webs it solution",
    "zenithbyte",
    "skillzenloop",
    "Webs X UM",
    "inficore soft",
    "VEDIST SYSTEMS PRIVATE LIMITED",
    "Uplers",
    "Atricu MakeuspeakEdtech",
    "Binated",
    "scoutit",
    "ge vernova",
    "uplers",
]

# Blacklisted title keywords — jobs with these in the title are skipped
BLACKLISTED_TITLE_KEYWORDS = [
    # Senior / management roles
    "senior",
    "sr.",
    "sr ",
    "lead",
    "principal",
    "staff",
    "director",
    "head of",
    "vp ",
    "vice president",
    "manager",
    "management",
    "team lead",
    "architect",

    # Higher experience requirements
    "5+ years",
    "6+ years",
    "7+ years",
    "8+ years",
    "10+ years",

    # Unrelated domains
    "sales executive",
    "business development executive",
    "bde",
    "bda",
    "recruiter",
    "recruitment",
    "hr executive",
    "digital marketing",
    "seo executive",
    "content writer",
    "copywriter",
    "customer support",
    "customer service",
    "telecaller",
    "telesales",
    "accountant",
    "civil engineer",
    "mechanical engineer",
    "electrical engineer",
]

# ── Enable/disable job sites ──────────────────────────────────────────
ENABLE_LINKEDIN = True
ENABLE_INTERNSHALA = True
ENABLE_NAUKRI = True
ENABLE_INSTAHYRE = True
ENABLE_HIRINGCAFE = True
ENABLE_YCOMBINATOR = True
ENABLE_WELLFOUND = True
ENABLE_INDEED = True
ENABLE_ZIPRECRUITER = True
ENABLE_GLASSDOOR = True
ENABLE_CUTSHORT = True
ENABLE_DICE = True
ENABLE_CAREERJET = True
ENABLE_OTTA = True
ENABLE_PEERLIST = True
ENABLE_ARC = True
ENABLE_UNSTOP = True
ENABLE_ACCIOJOBS = True
ENABLE_ONEROADMAP = True
ENABLE_HIRIST = True
ENABLE_WEWORKREMOTELY = True
ENABLE_A16Z = True
ENABLE_FOUNDIT = True
ENABLE_JOOBLE = True
ENABLE_OFFCAMPUSJOBDRIVES = True


# ── Dashboard settings ─────────────────────────────────────────────────
ENABLE_DASHBOARD = True
DASHBOARD_PORT = 5000