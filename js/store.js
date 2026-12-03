/* ==========================================================================
   Apex Education Forum — Shared CRM Data Store (Single Source of Truth)
   Controls Courses, Events, and Student Admissions/Leads across the website
   and the Admin CRM Portal (crm.html).
   ========================================================================== */

(function () {
  const STORAGE_KEY = "apex_edu_crm_store_v2";

  const DEFAULT_DATA = {
    settings: {
      adminUser: "admin",
      adminPass: "apex2026",
      whatsappNumber: "923222192266",
      displayPhone: "0322-2192266",
      email: "info@apexeducationforum.org",
      announcement:
        "100% Free Courses Open: English Language, Female & General Computer, App & Software Dev — Plus Subsidized AI Vibe Coding!"
    },
    courses: [
      {
        id: "crs-vibe-coding",
        title: "Vibe Coding with Antigravity Pro",
        category: "AI & Software",
        status: "Active",
        published: true,
        featured: true,
        startDate: "19 Oct 2026",
        duration: "3 Months",
        schedule: "Mon, Wed, Fri • 3:00 PM – 4:00 PM",
        fee: "Rs. 300 (Subsidized AI Sub)",
        totalSeats: 18,
        enrolled: 13,
        audience: "Students & Creators (Own Laptop Required)",
        instructor: "Apex Tech Faculty",
        image: "assets/images/program-it-lab.jpg",
        summary:
          "Describe your idea, let AI build it, and launch real web, mobile, and desktop apps without fear of syntax. Training is free — students only pay a small subsidized Rs. 300 contribution toward the Antigravity Pro AI subscription (worth Rs. 5,600 + tax, subsidized by Apex Education Forum).",
        topics: ["AI App Building", "Antigravity Pro", "Web & Mobile Apps", "Prompt Architecture", "Live Deployment"]
      },
      {
        id: "crs-english-6m",
        title: "English Language Course (3-Level Program)",
        category: "English Language",
        status: "Active",
        published: true,
        featured: true,
        startDate: "12 Oct 2026",
        duration: "6 Months (3 Levels)",
        schedule: "Mon–Fri • 5:00 PM – 6:00 PM",
        fee: "100% Free",
        totalSeats: 25,
        enrolled: 19,
        audience: "Students, Graduates & Professionals",
        instructor: "English Language Faculty",
        image: "assets/images/program-coaching.jpg",
        summary:
          "Completely free 6-month structured mastery program divided into three 2-month levels: Foundation (Parts of Speech & Vocabulary), Intermediate Structure (Tenses & Conversation), and Advanced Proficiency (Voice, Narration & Fluency).",
        topics: ["Foundation Grammar", "Structure & Tenses", "Active/Passive & Narration", "Spoken Fluency", "Presentation Skills"]
      },
      {
        id: "crs-female-computer",
        title: "Basic Computer Course for Females",
        category: "Computer Skills",
        status: "Active",
        published: true,
        featured: true,
        startDate: "19 Oct 2026",
        duration: "3 Months",
        schedule: "5 Days/Week • 3:00 PM – 4:00 PM",
        fee: "100% Free + Certificate",
        totalSeats: 20,
        enrolled: 15,
        audience: "Female-Only Safe Learning Environment",
        instructor: "Female Computer Lab Faculty",
        image: "assets/images/hero-campus.jpg",
        summary:
          "A free, dedicated women-only hands-on digital literacy course designed for complete beginners and learners seeking office readiness, digital confidence, and certified skills.",
        topics: ["Windows & Control Panel", "MS Word", "MS Excel", "MS PowerPoint", "Email & Internet"]
      },
      {
        id: "crs-mobile-app",
        title: "Mobile App Development (MAUI & AI)",
        category: "AI & Software",
        status: "Active",
        published: true,
        featured: true,
        startDate: "11 May 2026",
        duration: "4 Months",
        schedule: "Afternoon Batch • 3:00 PM",
        fee: "100% Free",
        totalSeats: 20,
        enrolled: 16,
        audience: "Tech Enthusiasts & CS Students",
        instructor: "Apex Software Lab",
        image: "assets/images/program-it-lab.jpg",
        summary:
          "Build modern cross-platform mobile applications completely free of tuition using .NET MAUI Hybrid, MudBlazor UI components, and practical AI integrations inside our hands-on IT lab.",
        topics: ["MAUI Hybrid", "MudBlazor UI", "Cross-Platform Apps", "AI Integration", "Capstone App"]
      },
      {
        id: "crs-software-dev",
        title: "Software Development (Web, DB & Vibe Coding)",
        category: "AI & Software",
        status: "Active",
        published: true,
        featured: true,
        startDate: "14 Apr 2026",
        duration: "4 Months",
        schedule: "Lab-Based Evening Sessions",
        fee: "100% Free",
        totalSeats: 20,
        enrolled: 18,
        audience: "Aspiring Developers & Youth",
        instructor: "Sir Adil",
        image: "assets/images/program-it-lab.jpg",
        summary:
          "End-to-end practical software engineering — 100% free of charge — covering responsive web designing, full web development, database management, and modern coding workflows.",
        topics: ["Web Designing", "Web Development", "Database Management", "Vibe Coding", "Portfolio Projects"]
      },
      {
        id: "crs-iba-prep",
        title: "IBA Test Preparation & Sindh Govt Jobs Desk",
        category: "Test Prep & Career",
        status: "Active",
        published: true,
        featured: true,
        startDate: "Ongoing Batches",
        duration: "3 Months",
        schedule: "Mon–Fri • 3:00 PM – 7:00 PM",
        fee: "100% Free",
        totalSeats: 30,
        enrolled: 22,
        audience: "Intermediate & Job Candidates (Malir)",
        instructor: "Test Prep & Counseling Team",
        image: "assets/images/event-seminar.jpg",
        summary:
          "Free targeted preparation for IBA Intermediate-category tests alongside our Sindh Government Jobs Facilitation Desk offering portal registration support and past-paper drills.",
        topics: ["English & Comprehension", "Computer & Math", "General Knowledge", "Islamiat & Urdu", "Sindh Job Portal Support"]
      },
      {
        id: "crs-basic-computer-general",
        title: "Basic Computer Course (General Batch)",
        category: "Computer Skills",
        status: "Upcoming",
        published: true,
        featured: false,
        startDate: "1 June 2026",
        duration: "3 Months",
        schedule: "Mon–Fri • Afternoon",
        fee: "100% Free",
        totalSeats: 20,
        enrolled: 11,
        audience: "Students, Job Seekers & Beginners",
        instructor: "Apex IT Lab",
        image: "assets/images/program-it-lab.jpg",
        summary:
          "Free practical computer fundamentals for school, office work, and daily productivity covering Windows OS, professional MS Word documents, Excel spreadsheets, and PowerPoint decks.",
        topics: ["Windows OS", "MS Word", "MS Excel", "MS PowerPoint", "Office Productivity"]
      },
      {
        id: "crs-career-counseling",
        title: "University Admission & Career Counseling",
        category: "Test Prep & Career",
        status: "Active",
        published: true,
        featured: false,
        startDate: "Year-Round Advisory",
        duration: "1-on-1 Sessions",
        schedule: "Mon–Sat • By Appointment",
        fee: "100% Free",
        totalSeats: 50,
        enrolled: 34,
        audience: "Matric, Intermediate & Undergraduate Students",
        instructor: "Admission & Career Committee",
        image: "assets/images/program-coaching.jpg",
        summary:
          "Free university admission facilitation bridging students from Malir to top public universities in Karachi, plus personalized degree and career path counseling.",
        topics: ["Public University Forms", "Degree Selection", "Scholarship Guidance", "Career Roadmaps"]
      },
      {
        id: "crs-teacher-training",
        title: "Four-Week Teacher Training Program",
        category: "Test Prep & Career",
        status: "Upcoming",
        published: true,
        featured: false,
        startDate: "Next Cohort TBA",
        duration: "4 Weeks",
        schedule: "Structured Workshop Schedule",
        fee: "100% Free",
        totalSeats: 25,
        enrolled: 10,
        audience: "School Teachers & Aspiring Educators",
        instructor: "Sir Nasim Abdul Kareem (Head of Academia)",
        image: "assets/images/event-seminar.jpg",
        summary:
          "Free intensive professional development for educators focused on modern classroom pedagogy, student engagement strategies, and effective academic assessment.",
        topics: ["Modern Pedagogy", "Classroom Strategies", "Student Engagement", "Assessment Design"]
      }
    ],
    events: [
      {
        id: "evt-student-week-2026",
        title: "Student Week 2026 — Grand Finale & Competitions",
        dateDay: "18",
        dateMonth: "SEP 2026",
        category: "Flagship Event",
        status: "Highlight",
        location: "Apex Education Forum Campus, Malir City",
        summary:
          "Celebrated student talent across Speech Competition (Winner: Abdullah; Chief Guest: Psychologist Abdul Salam), Spelling Bee (Winner: Sadia; Chief Guest: Mr. Muhammad Younus, Head of MY Academy), and Quiz 'Brain Battle' (Winner: Hamza Baloch). Guests of Honor included Sir Rustam, Sir Aziz Askani, and Sir Zubair."
      },
      {
        id: "evt-ind-day-2026",
        title: "79th Independence Day Campus Celebration",
        dateDay: "14",
        dateMonth: "AUG 2026",
        category: "Community",
        status: "Past",
        location: "Apex Education Forum, Aso Goth, Malir",
        summary:
          "A vibrant campus celebration bringing students, faculty, and local families together for patriotic speeches, cultural performances, and youth leadership reflections."
      },
      {
        id: "evt-academic-honors-2026",
        title: "Academic Excellence & Top Scorers Recognition",
        dateDay: "2026",
        dateMonth: "SESSION",
        category: "Academic",
        status: "Highlight",
        location: "Apex Education Forum, Karachi",
        summary:
          "Honoring our top-performing students across term assessments — including Zohrain (94.0%), Ayesha M Qadeer (92.0%), and Sameer (91.0%) — celebrating discipline and academic growth."
      },
      {
        id: "evt-students-week-2025",
        title: "Students Week 2025 & Article Writing Workshop",
        dateDay: "08",
        dateMonth: "NOV 2025",
        category: "Workshop & Awards",
        status: "Past",
        location: "Apex Education Forum Campus",
        summary:
          "Featured a dedicated Article Writing Workshop by Sir Saeed (27 Oct), Quiz, Spelling Bee, and Speech Competitions judged by Mr. Abdul Razzaq, culminating in a Prize Distribution graced by Chief Guest Mr. Sameer Baloch (Assistant Commissioner, Shah Mureed)."
      },
      {
        id: "evt-new-session-2026",
        title: "New Session Orientation & IT Lab Open Day",
        dateDay: "OPEN",
        dateMonth: "2026",
        category: "Orientation",
        status: "Upcoming",
        location: "Apex IT Lab & Classrooms, Malir City",
        summary:
          "Interactive orientation introducing newly admitted students to our English Language tracks, modern IT Lab, AI Vibe Coding workflow, and academic mentorship schedule."
      },
      {
        id: "evt-ku-seminar",
        title: "Community Seminars & Annual Youth Forums",
        dateDay: "ANNUAL",
        dateMonth: "ARCHIVE",
        category: "Seminar",
        status: "Past",
        location: "Malir City, Karachi",
        summary:
          "Includes our Annual Youth Development Seminar ('The Role of Community Based Institutions in Youth Development'), Senior Citizens Seminar in collaboration with the University of Karachi & Social Welfare Dept. Sindh, and Health Awareness Sessions."
      }
    ],
    team: [
      {
        id: "tm-director",
        name: "Campus Director",
        role: "Director — Apex Education Forum",
        department: "Leadership & Directors",
        qualification: "Academic Leadership & Community Development",
        photo: "",
        bio: "Oversees institutional strategy, free education initiatives, partnerships, and youth development programs across Malir City. Edit this profile in CRM to add name and photo.",
        published: true
      },
      {
        id: "tm-nasim",
        name: "Sir Nasim Abdul Kareem",
        role: "Head of Academia",
        department: "Leadership & Directors",
        qualification: "Curriculum Design & Teacher Training Lead",
        photo: "",
        bio: "Leads academic quality, assessment standards, and the Four-Week Teacher Training Program at Apex Education Forum.",
        published: true
      },
      {
        id: "tm-adil",
        name: "Sir Adil",
        role: "Web & Software Lab Instructor",
        department: "IT & Tech Instructors",
        qualification: "Web Designing, Databases & Software Development",
        photo: "",
        bio: "Mentors students in hands-on Web Designing, Web Development, Database Management, and practical software projects inside the Apex IT Lab.",
        published: true
      },
      {
        id: "tm-saeed",
        name: "Sir Saeed",
        role: "Academic Writing & Language Mentor",
        department: "Academic Faculty",
        qualification: "Article Writing & Communication Specialist",
        photo: "",
        bio: "Conducts Article Writing Workshops, English communication coaching, and prepares students for Student Week competitions.",
        published: true
      },
      {
        id: "tm-female-it",
        name: "Female IT Lab Faculty",
        role: "Instructor — Female Computer Batches",
        department: "IT & Tech Instructors",
        qualification: "MS Office, Windows & Digital Literacy",
        photo: "",
        bio: "Leads the dedicated 3-Month Basic Computer Course for Females in a supportive, certified women-only lab environment.",
        published: true
      },
      {
        id: "tm-counseling",
        name: "Admissions & Career Committee",
        role: "University & IBA Facilitation Advisors",
        department: "Counseling & Support",
        qualification: "Karachi Public Universities & Sindh Job Portal Guidance",
        photo: "",
        bio: "Guides Matric and Intermediate students through university admissions, IBA test preparation, and career roadmaps.",
        published: true
      }
    ],
    leads: [
      {
        id: "lead-101",
        name: "Areeba Siddiqui",
        phone: "0315-8821409",
        email: "areeba.s@example.com",
        course: "Basic Computer Course for Females",
        status: "New",
        source: "Programs Enroll Modal",
        notes: "Interested in 3:00 PM female-only batch starting 19 Oct.",
        createdAt: "2026-11-22 14:20"
      },
      {
        id: "lead-102",
        name: "Bilal Ahmed Baloch",
        phone: "0321-9043211",
        email: "bilal.baloch@example.com",
        course: "Vibe Coding with Antigravity Pro",
        status: "Counseling",
        source: "Website Contact Form",
        notes: "Has own laptop; confirmed Mon/Wed/Fri 3–4 PM slot.",
        createdAt: "2026-11-21 16:45"
      },
      {
        id: "lead-103",
        name: "Hina Tariq",
        phone: "0333-4190822",
        email: "hina.tariq@example.com",
        course: "English Language Course (3-Level Program)",
        status: "Enrolled",
        source: "Walk-in / CRM Entry",
        notes: "Completed Level 1 placement check; enrolled in 5:00 PM batch.",
        createdAt: "2026-11-20 11:10"
      },
      {
        id: "lead-104",
        name: "Saad Ullah Khan",
        phone: "0300-7721945",
        email: "saad.khan@example.com",
        course: "IBA Test Preparation & Sindh Govt Jobs Desk",
        status: "Contacted",
        source: "Programs Enroll Modal",
        notes: "Needs Sindh Job Portal registration help and IBA intermediate prep.",
        createdAt: "2026-11-19 17:30"
      }
    ]
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = deepClone(DEFAULT_DATA);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
        return seeded;
      }
      const parsed = JSON.parse(raw);
      return {
        settings: Object.assign({}, DEFAULT_DATA.settings, parsed.settings || {}),
        courses: Array.isArray(parsed.courses) ? parsed.courses : deepClone(DEFAULT_DATA.courses),
        events: Array.isArray(parsed.events) ? parsed.events : deepClone(DEFAULT_DATA.events),
        team: Array.isArray(parsed.team) ? parsed.team : deepClone(DEFAULT_DATA.team),
        leads: Array.isArray(parsed.leads) ? parsed.leads : deepClone(DEFAULT_DATA.leads)
      };
    } catch (err) {
      return deepClone(DEFAULT_DATA);
    }
  }

  function saveStore(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error("ApexCRM storage error:", err);
    }
  }

  function formatNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  window.ApexCRM = {
    escapeHtml,

    getAll() {
      return loadStore();
    },

    getSettings() {
      return loadStore().settings;
    },

    saveSettings(partial) {
      const data = loadStore();
      data.settings = Object.assign({}, data.settings, partial);
      saveStore(data);
      return data.settings;
    },

    getCourses() {
      return loadStore().courses;
    },

    getPublishedCourses() {
      return loadStore().courses.filter((c) => c.published && c.status !== "Archived");
    },

    getFeaturedCourses() {
      const published = this.getPublishedCourses();
      const featured = published.filter((c) => c.featured);
      return featured.length > 0 ? featured : published.slice(0, 6);
    },

    saveCourse(courseObj) {
      const data = loadStore();
      const cleanTopics = Array.isArray(courseObj.topics)
        ? courseObj.topics
        : String(courseObj.topics || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);

      const normalized = {
        id: courseObj.id || "crs-" + Date.now(),
        title: String(courseObj.title || "").trim(),
        category: String(courseObj.category || "AI & Software").trim(),
        status: String(courseObj.status || "Active").trim(),
        published: Boolean(courseObj.published),
        featured: Boolean(courseObj.featured),
        startDate: String(courseObj.startDate || "TBA").trim(),
        duration: String(courseObj.duration || "3 Months").trim(),
        schedule: String(courseObj.schedule || "Contact Admissions").trim(),
        fee: String(courseObj.fee || "100% Free").trim(),
        totalSeats: Math.max(1, parseInt(courseObj.totalSeats, 10) || 20),
        enrolled: Math.max(0, parseInt(courseObj.enrolled, 10) || 0),
        audience: String(courseObj.audience || "Open to All Students").trim(),
        instructor: String(courseObj.instructor || "Apex Faculty").trim(),
        image: String(courseObj.image || "assets/images/program-it-lab.jpg").trim(),
        summary: String(courseObj.summary || "").trim(),
        topics: cleanTopics
      };

      const idx = data.courses.findIndex((c) => c.id === normalized.id);
      if (idx >= 0) {
        data.courses[idx] = normalized;
      } else {
        data.courses.unshift(normalized);
      }
      saveStore(data);
      return normalized;
    },

    deleteCourse(id) {
      const data = loadStore();
      data.courses = data.courses.filter((c) => c.id !== id);
      saveStore(data);
    },

    toggleCourseField(id, field) {
      const data = loadStore();
      const target = data.courses.find((c) => c.id === id);
      if (target) {
        target[field] = !target[field];
        saveStore(data);
      }
      return target;
    },

    getEvents() {
      return loadStore().events;
    },

    saveEvent(eventObj) {
      const data = loadStore();
      const normalized = {
        id: eventObj.id || "evt-" + Date.now(),
        title: String(eventObj.title || "").trim(),
        dateDay: String(eventObj.dateDay || "TBA").trim(),
        dateMonth: String(eventObj.dateMonth || "2026").trim(),
        category: String(eventObj.category || "Event").trim(),
        status: String(eventObj.status || "Upcoming").trim(),
        location: String(eventObj.location || "Apex Education Forum, Malir City").trim(),
        summary: String(eventObj.summary || "").trim()
      };
      const idx = data.events.findIndex((e) => e.id === normalized.id);
      if (idx >= 0) {
        data.events[idx] = normalized;
      } else {
        data.events.unshift(normalized);
      }
      saveStore(data);
      return normalized;
    },

    deleteEvent(id) {
      const data = loadStore();
      data.events = data.events.filter((e) => e.id !== id);
      saveStore(data);
    },

    getTeam() {
      return loadStore().team;
    },

    getPublishedTeam() {
      return loadStore().team.filter((m) => m.published);
    },

    saveTeamMember(memberObj) {
      const data = loadStore();
      const normalized = {
        id: memberObj.id || "tm-" + Date.now(),
        name: String(memberObj.name || "").trim(),
        role: String(memberObj.role || "").trim(),
        department: String(memberObj.department || "Academic Faculty").trim(),
        qualification: String(memberObj.qualification || "").trim(),
        photo: String(memberObj.photo || "").trim(),
        bio: String(memberObj.bio || "").trim(),
        published: Boolean(memberObj.published)
      };
      const idx = data.team.findIndex((m) => m.id === normalized.id);
      if (idx >= 0) {
        data.team[idx] = normalized;
      } else {
        data.team.push(normalized);
      }
      saveStore(data);
      return normalized;
    },

    deleteTeamMember(id) {
      const data = loadStore();
      data.team = data.team.filter((m) => m.id !== id);
      saveStore(data);
    },

    toggleTeamPublished(id) {
      const data = loadStore();
      const target = data.team.find((m) => m.id === id);
      if (target) {
        target.published = !target.published;
        saveStore(data);
      }
      return target;
    },

    getLeads() {
      return loadStore().leads;
    },

    addLead(leadObj) {
      const data = loadStore();
      const entry = {
        id: "lead-" + Date.now(),
        name: String(leadObj.name || "").trim(),
        phone: String(leadObj.phone || "").trim(),
        email: String(leadObj.email || "").trim(),
        course: String(leadObj.course || "General Inquiry").trim(),
        status: String(leadObj.status || "New").trim(),
        source: String(leadObj.source || "Website").trim(),
        notes: String(leadObj.notes || "").trim(),
        createdAt: formatNow()
      };
      data.leads.unshift(entry);
      saveStore(data);
      return entry;
    },

    updateLead(id, updates) {
      const data = loadStore();
      const target = data.leads.find((l) => l.id === id);
      if (target) {
        Object.assign(target, updates);
        saveStore(data);
      }
      return target;
    },

    deleteLead(id) {
      const data = loadStore();
      data.leads = data.leads.filter((l) => l.id !== id);
      saveStore(data);
    },

    exportJSON() {
      return JSON.stringify(loadStore(), null, 2);
    },

    importJSON(jsonStr) {
      const parsed = JSON.parse(jsonStr);
      if (!parsed || !Array.isArray(parsed.courses)) {
        throw new Error("Invalid CRM JSON file: missing courses array.");
      }
      saveStore({
        settings: Object.assign({}, DEFAULT_DATA.settings, parsed.settings || {}),
        courses: parsed.courses,
        events: Array.isArray(parsed.events) ? parsed.events : deepClone(DEFAULT_DATA.events),
        team: Array.isArray(parsed.team) ? parsed.team : deepClone(DEFAULT_DATA.team),
        leads: Array.isArray(parsed.leads) ? parsed.leads : []
      });
    },

    resetDefaults() {
      const seeded = deepClone(DEFAULT_DATA);
      saveStore(seeded);
      return seeded;
    }
  };
})();
