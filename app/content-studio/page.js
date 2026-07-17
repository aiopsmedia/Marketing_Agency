'use client';

import { useState, useEffect } from 'react';
import {
  Sparkles,
  Copy,
  Save,
  History,
  RefreshCw,
  ChevronDown,
  Type,
  Camera,
  Globe,
  Building2,
  AtSign,
  Play,
  FileText,
  Mail,
  Hash,
  Video,
  Layers,
  MessageSquare,
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import AdminRestrictionModal from '../../components/Modal';

const CONTENT_TYPES = [
  { id: 'instagram', label: 'Instagram Post', icon: Camera, color: '#E4405F' },
  { id: 'facebook', label: 'Facebook Post', icon: Globe, color: '#1877F2' },
  { id: 'linkedin', label: 'LinkedIn Post', icon: Building2, color: '#0A66C2' },
  { id: 'blog', label: 'Blog Article', icon: FileText, color: '#2563EB' },
  { id: 'email', label: 'Email Campaign', icon: Mail, color: '#22C55E' },
  { id: 'adcopy', label: 'Ad Copy', icon: Sparkles, color: '#F59E0B' },
  { id: 'hashtags', label: 'Hashtag Pack', icon: Hash, color: '#7C3AED' },
  { id: 'seo', label: 'SEO Article', icon: Layers, color: '#06B6D4' },
  { id: 'videoscript', label: 'Video Script', icon: Video, color: '#EF4444' },
  { id: 'carousel', label: 'Carousel Idea', icon: Layers, color: '#EC4899' },
  { id: 'thread', label: 'Thread / X Post', icon: MessageSquare, color: '#000000' },
  { id: 'tweet', label: 'Tweet', icon: AtSign, color: '#1DA1F2' },
  { id: 'youtube', label: 'YouTube Description', icon: Play, color: '#FF0000' },
  { id: 'reels', label: 'Reels Script', icon: Video, color: '#C13584' },
];

const SAMPLE_CONTENTS = {
  instagram: `🎓 Sunrise Academy — Where Futures Take Flight!

Admissions are now OPEN for the 2026-27 academic session!

What makes us different?
✨ 15+ years of academic excellence
🏆 98% board exam pass rate
👩‍🏫 Award-winning faculty with IIT & NLU alumni
🖥️ Smart classrooms with AI-powered learning
🎨 50+ co-curricular activities

📍 "Education is not preparation for life; education is life itself."
— John Dewey

Your child deserves more than marks. They deserve a foundation for life.

📞 Call us: +91 98765 43210
🌐 Visit: www.sunriseacademy.edu.in
🗓️ Limited seats — Book your campus tour today!

#SunriseAcademy #EducationExcellence #BestSchoolsInIndia #Admissions2026 #QualityEducation #IndianEducation #BoardExamPrep #SmartLearning #FutureReady #TopSchools`,

  facebook: `📣 Attention Parents!

Choosing the right school is one of the most important decisions you'll make for your child's future. At Sunrise Academy, we don't just teach — we inspire, nurture, and prepare students for the real world.

Here's what parents are saying:

"My daughter's confidence has transformed since joining Sunrise Academy. The teachers genuinely care about every student." — Mrs. Priya Sharma, Parent

"We moved from Mumbai specifically for the quality of education here. Best decision we ever made." — Mr. Rajesh Nair, Parent

🎯 For 2026-27, we're introducing:
• AI-integrated curriculum across all grades
• Dedicated STEM innovation lab
• International exchange program with schools in Singapore & Canada
• New sports complex with Olympic-standard facilities

Open House: Every Saturday, 10 AM — 2 PM
Register now: www.sunriseacademy.edu.in/admissions

#SunriseAcademy #ParentCommunity #EducationMatters #SchoolAdmissions`,

  linkedin: `The Indian education system is undergoing a seismic shift — and most institutions aren't keeping up.

At Sunrise Academy, we recognized this transition early. Three years ago, we started building an AI-augmented learning framework that doesn't replace teachers — it empowers them.

Here's what we've learned:

📊 Students in AI-integrated classrooms show 40% better retention rates.
🧠 Personalized learning paths reduce dropout rates by 27%.
🤝 Teacher satisfaction increased by 35% when repetitive tasks were automated.

The future of education isn't about technology vs. tradition. It's about integrating the best of both.

We're now scaling our model. If you're an educator, administrator, or EdTech founder interested in collaboration, let's connect.

#EdTech #FutureOfEducation #AInEducation #IndianEducation #SunriseAcademy #Leadership #InnovationInEducation #K12Education`,

  blog: `Why AI-Augmented Classrooms Are the Future of Indian Education

India's education landscape is at an inflection point. With over 1.5 million schools and 260 million students, even incremental improvements in teaching methodology can create transformative outcomes at scale.

The Challenge

Traditional one-size-fits-the-classroom teaching has served us for decades, but it faces an undeniable reality: every student learns differently. Visual learners struggle in lecture-heavy environments. Advanced students feel held back. Students who need extra support fall further behind — silently.

The AI-Augmented Approach

At Sunrise Academy, we implemented an AI-assisted adaptive learning system in 2023. The results after three academic years speak for themselves:

• Average student performance improved by 22%
• Teacher workload on administrative tasks reduced by 45%
• Parent satisfaction scores rose from 7.2 to 9.1 (out of 10)
• Student engagement metrics doubled across all grade levels

How It Works

The system analyzes individual student performance patterns — not to replace teacher judgment, but to supplement it with data-driven insights. Teachers receive weekly dashboards showing which students need intervention, which topics require re-teaching, and which students are ready for advanced material.

"We still teach the same curriculum," says Principal Mrs. Kavita Mehta. "But now, every student gets a learning path tailored to their pace and style."

Addressing Concerns

We understand the skepticism around AI in education. Our model keeps the teacher at the center of every decision. The AI provides information; the teacher provides wisdom.

Looking Ahead

By 2028, we plan to open-source our adaptive learning framework for schools across India. Education should never be a privilege — and neither should innovation.

If you're an educator or policymaker interested in learning more, reach out to us at partnerships@sunriseacademy.edu.in.

— Sunrise Academy Editorial Team`,

  email: `Subject: Your Child's Future Starts Here — Sunrise Academy Admissions 2026-27

Dear [Parent Name],

Every parent wants the best for their child. At Sunrise Academy, "best" isn't just a promise — it's our track record.

We're thrilled to announce that admissions for the 2026-27 academic session are now open. This year, we're introducing transformative programs that prepare students not just for exams, but for life:

✨ AI-Powered Personalized Learning — Every student receives a customized study plan
🏅 National-Level STEM Competition Team — Join the 12 national awards we've won in the past 3 years
🌍 Global Exchange Program — Semester abroad opportunities in Singapore, Canada, and Japan
💼 Career Guidance & Mentorship — Industry professionals mentor students from Grade 8 onward

What Our Parents Say:

"The decision to enroll my son was the best investment in our family's future. He's now studying computer science at IIT Bombay." — Mr. Anil Gupta, Alumnus Parent

📅 Open House Dates:
• Saturday, January 18, 2026
• Saturday, February 1, 2026
• Saturday, February 15, 2026

📍 Campus: 45 MG Road, Sector 22, Gurugram
📞 +91 98765 43210

Limited seats are available. Early applicants receive priority placement and a complimentary aptitude assessment.

[BOOK YOUR VISIT NOW]

Warm regards,
Admissions Team
Sunrise Academy
admissions@sunriseacademy.edu.in`,

  adcopy: `🎓 Sunrise Academy

Your child's future is too important for ordinary education.

✅ 98% board exam success rate
✅ AI-powered personalized learning
✅ IIT & NLU alumni faculty
✅ Campus tour: FREE this Saturday

Admissions 2026-27 — Limited Seats.

📞 Call: +91 98765 43210
🌐 sunriseacademy.edu.in

Don't just prepare them for exams. Prepare them for life.`,

  hashtags: `Top 30 Education Hashtags for 2026:

#EducationExcellence #QualityEducation #FutureReady #SunriseAcademy #BoardExams2026 #SmartLearning #AInEducation #STEMEducation #LearningNeverStops #EducationMatters #BestSchoolsIndia #StudentLife #ParentingTips #K12Education #EdTechIndia #InnovativeTeaching #DigitalClassroom #Admissions2026 #SchoolAdmissions #AcademicExcellence #IndianEducation #FutureOfEducation #StudentSuccess #TeacherExcellence #HolisticEducation #LifeSkills #CareerReady #CompetitiveExamPrep #StudyMotivation #EducationForAll

Bonus — Niche Hashtags:
#SunriseScholars #LearnWithSunrise #AIInClassroom #SmartCampus #GlobalStudents`,

  seo: `Title: Best Schools in Gurugram 2026 — Sunrise Academy Admission Guide

Meta Description: Discover why Sunrise Academy is ranked among the top schools in Gurugram for 2026-27. AI-powered learning, 98% pass rate, world-class campus. Apply now!

H1: Best Schools in Gurugram 2026 — Why Sunrise Academy Stands Out

Choosing a school is one of the most consequential decisions a family makes. In Gurugram's competitive education market, Sunrise Academy has consistently outperformed — not just in board exam results, but in holistic student development, infrastructure, and innovation.

Why Sunrise Academy?

Founded in 2011, Sunrise Academy has grown from a 200-student institution to a premier school serving over 2,500 students across Nursery to Grade 12. Our CBSE-affiliated curriculum is enhanced with AI-driven personalized learning pathways — a first in the region.

Academic Results (2025):
• Class 10 CBSE Board: 98.2% pass rate | 42 students scored 95%+
• Class 12 CBSE Board: 97.8% pass rate | 38 students scored 95%+
• 12 students cleared JEE Mains on first attempt
• 8 students qualified for CLAT top-50 ranks

Infrastructure:
• 8-acre campus with Olympic-standard sports facilities
• 60+ smart classrooms with interactive AI boards
• Dedicated STEM innovation lab and maker space
• 15,000 sq. ft. library with digital and physical collections
• Performing arts auditorium seating 800

Admissions 2026-27:
Admissions for the 2026-27 session open on January 5, 2026. Early application is recommended as the following categories fill quickly:
• Nursery & KG: 120 seats
• Grade 1-5: 60 seats per grade
• Grade 6-8: 40 seats per grade
• Grade 9-12: 30 seats per grade

Fees:
Annual fees range from ₹1,80,000 (Nursery) to ₹3,20,000 (Grade 12), inclusive of meals, transport, and digital learning resources.

How to Apply:
1. Visit www.sunriseacademy.edu.in/admissions
2. Fill out the online application form
3. Upload required documents (birth certificate, Aadhaar, previous school reports)
4. Schedule a campus visit and aptitude assessment

Contact:
Sunrise Academy
45 MG Road, Sector 22, Gurugram, Haryana 122001
Phone: +91 98765 43210
Email: admissions@sunriseacademy.edu.in

FAQ:

Q: Is Sunrise Academy affiliated with CBSE?
A: Yes, Sunrise Academy is affiliated with CBSE (Affiliation No. 530XXX) and follows the National Education Policy 2020 framework.

Q: Does the school offer transportation?
A: Yes, GPS-tracked buses cover all major sectors of Gurugram, Dwarka, and parts of South Delhi.

Q: What extracurricular activities are available?
A: We offer 50+ activities including robotics, debate, classical dance, cricket, swimming, and Model UN.`,

  videoscript: `[VIDEO SCRIPT — SUNRISE ACADEMY ADMISSIONS 2026-27]
Duration: 60-90 seconds
Format: Testimonial + Campus Walkthrough
Music: Uplifting, cinematic background

---

[SCENE 1 — MORNING CAMPUS SHOT]
NARRATOR (V.O.):
"Every morning, over 2,500 students walk through these gates — carrying dreams, ambitions, and the trust of their families."

[SCENE 2 — SMART CLASSROOM]
STUDENT (ANANYA, Grade 11):
"I used to think physics was impossible. But the way our AI system breaks down problems based on how I learn — it changed everything. I actually look forward to class now."

[SCENE 3 — STEM LAB]
NARRATOR (V.O.):
"At Sunrise Academy, we don't believe in one-size-fits-all. Our adaptive AI learning system creates a unique path for every student."

[SCENE 4 — SPORTS COMPLEX]
ATHLETIC DIRECTOR (MR. KAPIL):
"Championships aren't won in the final game. They're won in the practice sessions nobody sees. Our facilities are designed to develop champions — in sports and in life."

[SCENE 5 — PRINCIPAL'S OFFICE]
PRINCIPAL (MRS. KAVITA MEHTA):
"We're not just preparing students for board exams. We're preparing them for boardrooms, for innovation, for leadership. That's the Sunrise difference."

[SCENE 6 — CAMPUS WIDE SHOT AT SUNSET]
NARRATOR (V.O.):
"Sunrise Academy. Admissions 2026-27 are now open. Give your child the future they deserve."

[END CARD]
📞 +91 98765 43210
🌐 sunriseacademy.edu.in
📍 Sector 22, Gurugram

---

[PRODUCTION NOTES]
• Shoot during golden hour for warm, aspirational tone
• Use 4K drone footage for campus aerials
• Include diversity in student shots
• Add subtle animated graphics for statistics`,

  carousel: `📱 Carousel Post Idea — "5 Signs You've Chosen the Right School"

SLIDE 1 (Cover):
Text: "5 Signs You've Chosen the Right School ✅"
Subtext: "Every parent should ask these questions"
Brand: Sunrise Academy

SLIDE 2:
Heading: "Sign 1: Your Child Talks About School — Excitedly"
Body: "When learning feels like a chore, something is wrong. The right school makes students eager to learn. At Sunrise Academy, 94% of students report enjoying their classes."

SLIDE 3:
Heading: "Sign 2: Teachers Know Your Child's Name — And Their Story"
Body: "With a 1:15 teacher-student ratio, our faculty knows every student — their strengths, their struggles, and their potential."

SLIDE 4:
Heading: "Sign 3: The Report Card Tells a Bigger Story"
Body: "Grades matter, but the right school tracks growth, effort, and character. Our detailed reports go beyond marks."

SLIDE 5:
Heading: "Sign 4: Technology Serves Learning, Not the Other Way Around"
Body: "AI-powered tools that adapt to YOUR child's pace. Not a screen for the sake of screens. Real, personalized learning."

SLIDE 6:
Heading: "Sign 5: Alumni Come Back to Say Thank You"
Body: "Our alumni network spans IITs, IIMs, NLU, and top global universities. They visit, mentor, and give back. That's community."

SLIDE 7 (CTA):
Text: "Ready to find the right school?"
CTA: "Book your campus tour — Link in bio"
Contact: +91 98765 43210

---

Design Notes:
• Use brand colors: Deep blue (#0B0F1A), White, Gold accent (#F59E0B)
• Each slide: Bold heading top, icon or photo middle, body text bottom
• Final slide: Strong CTA with campus photo background
• Consistent Sunrise Academy watermark bottom-right`,

  thread: `🧵 A thread on why Indian schools need to embrace AI in classrooms — not in 10 years, but NOW.

1/7 India has 260 million students. Traditional teaching can't personalize learning for each one. AI can. Not to replace teachers — to empower them.

2/7 At Sunrise Academy, we piloted AI-augmented classrooms in 2023. Result: 22% improvement in average student performance. The teachers loved it — admin work dropped 45%.

3/7 "But AI will make students lazy." Wrong. Our AI gives students practice problems calibrated to their exact skill level. They're challenged, not spoon-fed.

4/7 The biggest win? Students who were falling behind silently — the AI flagged them early. Intervention happened months before it normally would have.

5/7 Teachers now spend 45% more time on actual teaching and mentorship instead of paperwork and grading. That's the real revolution.

6/7 We're open-sourcing our adaptive learning framework by 2028. Every school in India — from Kendriya Vidyalaya to rural government schools — deserves access to this.

7/7 The question isn't "should schools use AI?" It's "can we afford NOT to?" 

The future of 260 million students depends on this answer.

Let's discuss 👇`,

  tweet: `98% board exam pass rate. AI-powered learning. 50+ activities. 8-acre campus.

Sunrise Academy admissions 2026-27 are OPEN.

Stop settling for ordinary education. 🎓

📞 +91 98765 43210
🌐 sunriseacademy.edu.in`,

  youtube: `🎬 VIDEO TITLE: Why Sunrise Academy is Gurugram's Most Innovative School | Campus Tour 2026

📝 DESCRIPTION:

Welcome to Sunrise Academy — where tradition meets innovation.

In this video, take a full tour of our 8-acre campus and discover what makes us one of the most sought-after schools in Gurugram and the NCR region.

⏱️ TIMESTAMPS:
0:00 — Introduction
1:15 — Campus Overview & Infrastructure
3:30 — Smart Classrooms & AI Learning Lab
5:45 — STEM Innovation Center
7:20 — Sports Complex & Facilities
9:10 — Student Testimonials
11:30 — Principal's Vision
13:00 — Admissions Info for 2026-27
14:45 — Closing & Contact Details

🔗 USEFUL LINKS:
• Admissions: https://sunriseacademy.edu.in/admissions
• Virtual Tour: https://sunriseacademy.edu.in/tour
• Fee Structure: https://sunriseacademy.edu.in/fees
• Contact: +91 98765 43210

🏫 ABOUT US:
Sunrise Academy, Sector 22 Gurugram | CBSE Affiliated | Est. 2011
Over 2,500 students | 200+ faculty | 98% board exam pass rate

📱 FOLLOW US:
Instagram: @sunriseacademy.ggn
Facebook: /SunriseAcademyGurugram
LinkedIn: /company/sunrise-academy
Twitter: @SunriseAcademy

📧 Contact: info@sunriseacademy.edu.in
📞 Phone: +91 98765 43210

#SunriseAcademy #SchoolTour #GurugramSchools #CBSE #EdTech #BestSchoolIndia #CampusTour #Education2026 #AIinEducation

---

⚠️ Disclaimer: This video is created for informational purposes. Admission is subject to availability and meeting eligibility criteria.`,

  reels: `🎬 REELS SCRIPT — "Day in the Life of a Sunrise Academy Student"
Duration: 30-45 seconds
Audio: Trending upbeat track or original audio

---

[0-3 sec] HOOK
Text overlay: "POV: You go to the most innovative school in India 🎓"
Visual: Student walking through school gates, sunrise behind

[3-8 sec] MORNING
Visual: Student scanning entry, receiving personalized schedule on tablet
Text: "My AI tells me what I'm learning today"

[8-14 sec] CLASSROOM
Visual: Interactive smart board, students engaged, teacher guiding
Text: "Every lesson adapts to how I learn 🧠"

[14-20 sec] STEM LAB
Visual: Students building robots, 3D printing, coding
Text: "We don't just study science. We DO science 🔬"

[20-26 sec] LUNCH & FRIENDS
Visual: Cafeteria, laughter, diverse friend group
Text: "Friends from 15 different states 🇮🇳"

[26-32 sec] SPORTS
Visual: Swimming pool, cricket ground, basketball
Text: "Champions aren't born. They're made here 🏆"

[32-37 sec] END OF DAY
Visual: Student leaving school, golden hour, waving at friends
Text: "Same school. Different experience."

[37-42 sec] CTA
Text overlay: "Admissions 2026-27 — Link in bio 🎓"
Sunrise Academy logo

---

Editing Notes:
• Fast cuts (1-2 sec per clip)
• Text appears with smooth animation
• Color grade: warm, cinematic
• End with logo reveal and CTA
• Use trending audio for maximum reach`,
};

function TypingText({ text, speed = 12, onComplete }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayed(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setDone(true);
        onComplete && onComplete();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: '0.95rem' }}>
      {displayed}
      {!done && <span className="typing-cursor" style={{
        display: 'inline-block',
        width: '2px',
        height: '1.1em',
        background: '#2563EB',
        marginLeft: '2px',
        animation: 'blink 0.8s infinite',
        verticalAlign: 'text-bottom',
      }} />}
    </div>
  );
}

export default function ContentStudioPage() {
  const [selectedType, setSelectedType] = useState(CONTENT_TYPES[0]);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [typingDone, setTypingDone] = useState(false);
  const [activeTab, setActiveTab] = useState('generate');
  const [history, setHistory] = useState([
    {
      id: 1,
      type: CONTENT_TYPES[0],
      content: SAMPLE_CONTENTS.instagram,
      prompt: 'Sunrise Academy admissions for 2026-27',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: 2,
      type: CONTENT_TYPES[4],
      content: SAMPLE_CONTENTS.email,
      prompt: 'Email campaign for new parents',
      timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
    {
      id: 3,
      type: CONTENT_TYPES[8],
      content: SAMPLE_CONTENTS.videoscript,
      prompt: 'School campus video walkthrough',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
    },
  ]);
  const [savedContents, setSavedContents] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [showAdminModal, setShowAdminModal] = useState(false);

  const formatTimestamp = (iso) => {
    const date = new Date(iso);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHrs < 24) return `${diffHrs}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setTypingDone(false);
    setGeneratedContent('');

    setTimeout(() => {
      const content = SAMPLE_CONTENTS[selectedType.id] || SAMPLE_CONTENTS.instagram;
      setGeneratedContent(content);
      setIsGenerating(false);

      const newEntry = {
        id: Date.now(),
        type: selectedType,
        content: content,
        prompt: prompt,
        timestamp: new Date().toISOString(),
      };
      setHistory((prev) => [newEntry, ...prev]);
    }, 1500);
  };

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSave = (item) => {
    if (!savedContents.find((s) => s.id === item.id)) {
      setSavedContents((prev) => [item, ...prev]);
    }
  };

  const recentHistory = history.slice(0, 8);

  return (
    <>
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .content-studio-container {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 1.5rem;
          padding: 1.5rem;
          max-width: 1440px;
          margin: 0 auto;
          min-height: calc(100vh - 80px);
        }
        @media (max-width: 1024px) {
          .content-studio-container {
            grid-template-columns: 1fr;
          }
          .studio-sidebar {
            display: none;
          }
        }
        .type-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 0.75rem;
        }
        .type-chip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 0.85rem;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.25s ease;
          font-size: 0.82rem;
          font-weight: 500;
          border: 1.5px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          color: var(--color-text-secondary, rgba(255,255,255,0.7));
        }
        .type-chip:hover {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.15);
        }
        .type-chip.active {
          border-color: var(--accent, #2563EB);
          background: rgba(37,99,235,0.12);
          color: #fff;
          box-shadow: 0 0 20px rgba(37,99,235,0.15);
        }
        .tab-bar {
          display: flex;
          gap: 0;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .tab-btn {
          padding: 0.75rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--color-text-secondary, rgba(255,255,255,0.5));
          background: none;
          border: none;
          cursor: pointer;
          position: relative;
          transition: color 0.2s;
        }
        .tab-btn:hover {
          color: var(--color-text-secondary, rgba(255,255,255,0.8));
        }
        .tab-btn.active {
          color: #fff;
        }
        .tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2px;
          background: #2563EB;
          border-radius: 2px 2px 0 0;
        }
        .prompt-area {
          width: 100%;
          min-height: 120px;
          padding: 1rem 1.25rem;
          border-radius: 14px;
          border: 1.5px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          color: #fff;
          font-size: 0.95rem;
          line-height: 1.6;
          resize: vertical;
          outline: none;
          transition: border-color 0.3s;
          font-family: inherit;
        }
        .prompt-area:focus {
          border-color: #2563EB;
          box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
        }
        .prompt-area::placeholder {
          color: var(--color-text-muted, rgba(255,255,255,0.3));
        }
        .generate-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.85rem 2rem;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          background: linear-gradient(135deg, #2563EB, #7C3AED);
          color: #fff;
          box-shadow: 0 4px 20px rgba(37,99,235,0.3);
        }
        .generate-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 25px rgba(37,99,235,0.4);
        }
        .generate-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .output-card {
          border-radius: 16px;
          border: 1.5px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          padding: 1.5rem;
          position: relative;
          animation: fadeIn 0.4s ease;
        }
        .output-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .output-actions {
          display: flex;
          gap: 0.5rem;
        }
        .action-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.45rem 0.85rem;
          border-radius: 8px;
          font-size: 0.78rem;
          font-weight: 500;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          color: var(--color-text-secondary, rgba(255,255,255,0.7));
          cursor: pointer;
          transition: all 0.2s;
        }
        .action-btn:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.2);
          color: #fff;
        }
        .action-btn.copied {
          background: rgba(34,197,94,0.15);
          border-color: #22C55E;
          color: #22C55E;
        }
        .history-item {
          padding: 1rem;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.02);
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 0.75rem;
        }
        .history-item:hover {
          background: rgba(255,255,255,0.05);
          border-color: rgba(255,255,255,0.12);
        }
        .history-item-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.4rem;
        }
        .history-item-preview {
          font-size: 0.8rem;
          color: var(--color-text-muted, rgba(255,255,255,0.35));
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          line-height: 1.5;
        }
        .sidebar-item {
          padding: 0.75rem;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.02);
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 0.5rem;
        }
        .sidebar-item:hover {
          background: rgba(255,255,255,0.06);
        }
        .type-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.2rem 0.5rem;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }
        .platform-indicator {
          width: 3px;
          height: 100%;
          border-radius: 3px;
          position: absolute;
          left: 0;
          top: 0;
        }
        .platform-border-left {
          border-left: 3px solid;
          padding-left: 1rem;
        }
        .generate-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem;
          gap: 1rem;
        }
        .generate-loading .spinner {
          width: 32px;
          height: 32px;
          border: 3px solid rgba(255,255,255,0.1);
          border-top-color: #2563EB;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--color-text-muted, rgba(255,255,255,0.3));
        }
        .empty-state svg {
          margin-bottom: 1rem;
          opacity: 0.3;
        }
        .stat-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.3rem 0.65rem;
          border-radius: 8px;
          font-size: 0.75rem;
          font-weight: 500;
          background: rgba(255,255,255,0.05);
          color: var(--color-text-secondary, rgba(255,255,255,0.6));
        }
        .content-body {
          max-height: 500px;
          overflow-y: auto;
          padding-right: 0.5rem;
        }
        .content-body::-webkit-scrollbar {
          width: 4px;
        }
        .content-body::-webkit-scrollbar-track {
          background: transparent;
        }
        .content-body::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.15);
          border-radius: 4px;
        }
        .history-detail-view {
          animation: fadeIn 0.3s ease;
        }
      `}</style>

      <div className="content-studio-container">
        {/* Main Content */}
        <div>
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <Sparkles size={24} color="#7C3AED" />
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', margin: 0 }}>
                AI Content Studio
              </h1>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted, rgba(255,255,255,0.4))', margin: 0 }}>
              Generate platform-optimized marketing content powered by AI
            </p>
          </div>

          {/* Tab Bar */}
          <div className="tab-bar">
            <button
              className={`tab-btn ${activeTab === 'generate' ? 'active' : ''}`}
              onClick={() => setActiveTab('generate')}
            >
              <Sparkles size={14} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
              Generate
            </button>
            <button
              className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              <History size={14} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
              History
              <span style={{
                marginLeft: '0.5rem',
                padding: '0.1rem 0.45rem',
                borderRadius: '8px',
                fontSize: '0.7rem',
                background: 'rgba(37,99,235,0.15)',
                color: '#2563EB',
              }}>
                {history.length}
              </span>
            </button>
          </div>

          {/* Generate Tab */}
          {activeTab === 'generate' && (
            <div className="animate-fadeIn">
              {/* Content Type Selector */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--color-text-secondary, rgba(255,255,255,0.6))',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  Select Content Type
                </label>
                <div className="type-grid">
                  {CONTENT_TYPES.map((type) => {
                    const Icon = type.icon;
                    return (
                      <div
                        key={type.id}
                        className={`type-chip ${selectedType.id === type.id ? 'active' : ''}`}
                        style={{
                          '--accent': type.color,
                          ...(selectedType.id === type.id ? { borderColor: type.color, background: `${type.color}15` } : {}),
                        }}
                        onClick={() => setSelectedType(type)}
                      >
                        <Icon size={15} color={selectedType.id === type.id ? type.color : undefined} />
                        <span>{type.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Prompt Input */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--color-text-secondary, rgba(255,255,255,0.6))',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  Topic / Prompt
                </label>
                <textarea
                  className="prompt-area"
                  placeholder="Describe your content idea... (e.g., 'Sunrise Academy admissions campaign for 2026-27 session targeting parents in Gurugram')"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                      handleGenerate();
                    }
                  }}
                />
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '0.5rem',
                }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted, rgba(255,255,255,0.3))' }}>
                    Ctrl + Enter to generate
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted, rgba(255,255,255,0.3))' }}>
                    {prompt.length} characters
                  </span>
                </div>
              </div>

              {/* Generate Button */}
              <div style={{ marginBottom: '2rem' }}>
                <button
                  className="generate-btn"
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw size={16} style={{ animation: 'spin 1s linear infinite' }} />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      Generate {selectedType.label}
                    </>
                  )}
                </button>
              </div>

              {/* Generated Output */}
              {isGenerating && (
                <div className="output-card animate-fadeIn">
                  <div className="generate-loading">
                    <div className="spinner" />
                    <span style={{ color: 'var(--color-text-secondary, rgba(255,255,255,0.6))', fontSize: '0.9rem' }}>
                      AI is crafting your {selectedType.label.toLowerCase()}...
                    </span>
                  </div>
                </div>
              )}

              {generatedContent && !isGenerating && (
                <div
                  className="output-card"
                  style={{
                    borderColor: `${selectedType.color}30`,
                    borderLeftColor: selectedType.color,
                    borderLeftWidth: '3px',
                  }}
                >
                  <div className="output-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div
                        className="type-badge"
                        style={{
                          background: `${selectedType.color}15`,
                          color: selectedType.color,
                        }}
                      >
                        <selectedType.icon size={11} />
                        {selectedType.label}
                      </div>
                      <span style={{
                        fontSize: '0.75rem',
                        color: 'var(--color-text-muted, rgba(255,255,255,0.3))',
                      }}>
                        Just now
                      </span>
                    </div>
                    <div className="output-actions">
                      <button
                        className={`action-btn ${copiedId === 'current' ? 'copied' : ''}`}
                        onClick={() => handleCopy(generatedContent, 'current')}
                      >
                        {copiedId === 'current' ? (
                          <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            Copy
                          </>
                        )}
                      </button>
                      <button
                        className="action-btn"
                        onClick={() => handleSave({
                          id: Date.now(),
                          type: selectedType,
                          content: generatedContent,
                          prompt: prompt,
                          timestamp: new Date().toISOString(),
                        })}
                      >
                        <Save size={12} />
                        Save
                      </button>
                    </div>
                  </div>
                  <div className="content-body">
                    <TypingText
                      text={generatedContent}
                      speed={8}
                      onComplete={() => setTypingDone(true)}
                    />
                  </div>
                  {typingDone && (
                    <div style={{
                      display: 'flex',
                      gap: '0.5rem',
                      marginTop: '1rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                      flexWrap: 'wrap',
                    }}>
                      <div className="stat-pill">
                        <span style={{ color: '#22C55E' }}>●</span>
                        {generatedContent.split(/\s+/).length} words
                      </div>
                      <div className="stat-pill">
                        <span style={{ color: '#7C3AED' }}>●</span>
                        {generatedContent.length} characters
                      </div>
                      <div className="stat-pill">
                        <span style={{ color: '#F59E0B' }}>●</span>
                        {generatedContent.split('\n').length} lines
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Empty State */}
              {!generatedContent && !isGenerating && (
                <div className="empty-state" style={{
                  border: '1px dashed rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '3rem',
                }}>
                  <Sparkles size={40} color="rgba(124,58,237,0.3)" />
                  <p style={{ fontSize: '0.95rem', marginBottom: '0.3rem', color: 'var(--color-text-secondary, rgba(255,255,255,0.5))' }}>
                    Your AI-generated content will appear here
                  </p>
                  <p style={{ fontSize: '0.8rem' }}>
                    Select a content type, enter your prompt, and let AI do the rest
                  </p>
                </div>
              )}
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="animate-fadeIn">
              {history.length === 0 ? (
                <div className="empty-state" style={{
                  border: '1px dashed rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '3rem',
                }}>
                  <History size={40} color="rgba(255,255,255,0.15)" />
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary, rgba(255,255,255,0.5))' }}>
                    No content generated yet
                  </p>
                  <p style={{ fontSize: '0.8rem' }}>
                    Your generation history will appear here
                  </p>
                </div>
              ) : (
                history.map((item) => (
                  <div
                    key={item.id}
                    className="history-item platform-border-left"
                    style={{ borderLeftColor: item.type.color }}
                  >
                    <div className="history-item-meta">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div
                          className="type-badge"
                          style={{
                            background: `${item.type.color}15`,
                            color: item.type.color,
                          }}
                        >
                          <item.type.icon size={10} />
                          {item.type.label}
                        </div>
                      </div>
                      <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted, rgba(255,255,255,0.3))' }}>
                        {formatTimestamp(item.timestamp)}
                      </span>
                    </div>
                    <div style={{
                      fontSize: '0.82rem',
                      color: 'var(--color-text-secondary, rgba(255,255,255,0.6))',
                      marginBottom: '0.5rem',
                      fontStyle: 'italic',
                    }}>
                      "{item.prompt}"
                    </div>
                    <div className="history-item-preview">
                      {item.content.slice(0, 200)}...
                    </div>
                    <div style={{
                      display: 'flex',
                      gap: '0.5rem',
                      marginTop: '0.75rem',
                    }}>
                      <button
                        className={`action-btn ${copiedId === item.id ? 'copied' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(item.content, item.id);
                        }}
                      >
                        {copiedId === item.id ? (
                          <>
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={11} />
                            Copy
                          </>
                        )}
                      </button>
                      <button
                        className="action-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSave(item);
                        }}
                      >
                        <Save size={11} />
                        Save
                      </button>
                      <button
                        className="action-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPrompt(item.prompt);
                          setSelectedType(item.type);
                          setActiveTab('generate');
                        }}
                      >
                        <RefreshCw size={11} />
                        Regenerate
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="studio-sidebar">
          <div style={{
            position: 'sticky',
            top: '1.5rem',
          }}>
            {/* Quick Stats */}
            <div style={{
              borderRadius: '14px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.03)',
              padding: '1.25rem',
              marginBottom: '1rem',
            }}>
              <h3 style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--color-text-muted, rgba(255,255,255,0.35))',
                margin: '0 0 1rem 0',
              }}>
                This Month
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div style={{
                  background: 'rgba(37,99,235,0.08)',
                  borderRadius: '10px',
                  padding: '0.85rem',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#2563EB' }}>{history.length}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted, rgba(255,255,255,0.4))', marginTop: '0.15rem' }}>
                    Generated
                  </div>
                </div>
                <div style={{
                  background: 'rgba(34,197,94,0.08)',
                  borderRadius: '10px',
                  padding: '0.85rem',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#22C55E' }}>{savedContents.length}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted, rgba(255,255,255,0.4))', marginTop: '0.15rem' }}>
                    Saved
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Generations */}
            <div style={{
              borderRadius: '14px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.03)',
              padding: '1.25rem',
            }}>
              <h3 style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--color-text-muted, rgba(255,255,255,0.35))',
                margin: '0 0 0.75rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}>
                <History size={12} />
                Recent Generations
              </h3>

              {recentHistory.length === 0 ? (
                <p style={{
                  fontSize: '0.78rem',
                  color: 'var(--color-text-muted, rgba(255,255,255,0.25))',
                  textAlign: 'center',
                  padding: '1.5rem 0',
                }}>
                  No generations yet
                </p>
              ) : (
                recentHistory.map((item) => (
                  <div
                    key={item.id}
                    className="sidebar-item"
                    style={{ position: 'relative', overflow: 'hidden' }}
                    onClick={() => {
                      setPrompt(item.prompt);
                      setSelectedType(item.type);
                      setActiveTab('generate');
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: '3px',
                      background: item.type.color,
                      borderRadius: '0 3px 3px 0',
                    }} />
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      marginBottom: '0.3rem',
                      paddingLeft: '0.4rem',
                    }}>
                      <item.type.icon size={10} color={item.type.color} />
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        color: item.type.color,
                      }}>
                        {item.type.label}
                      </span>
                    </div>
                    <div style={{
                      fontSize: '0.72rem',
                      color: 'var(--color-text-muted, rgba(255,255,255,0.35))',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      paddingLeft: '0.4rem',
                    }}>
                      {item.prompt}
                    </div>
                    <div style={{
                      fontSize: '0.65rem',
                      color: 'var(--color-text-muted, rgba(255,255,255,0.2))',
                      marginTop: '0.2rem',
                      paddingLeft: '0.4rem',
                    }}>
                      {formatTimestamp(item.timestamp)}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Tips */}
            <div style={{
              borderRadius: '14px',
              border: '1px solid rgba(124,58,237,0.15)',
              background: 'rgba(124,58,237,0.05)',
              padding: '1.25rem',
              marginTop: '1rem',
            }}>
              <h3 style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#7C3AED',
                margin: '0 0 0.6rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}>
                <Sparkles size={12} />
                Pro Tips
              </h3>
              <ul style={{
                margin: 0,
                padding: '0 0 0 1rem',
                listStyle: 'none',
              }}>
                {[
                  'Be specific about your target audience',
                  'Include brand name and location for local SEO',
                  'Mention key differentiators in your prompt',
                  'Use Ctrl + Enter to generate quickly',
                ].map((tip, i) => (
                  <li key={i} style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-text-secondary, rgba(255,255,255,0.5))',
                    marginBottom: '0.4rem',
                    lineHeight: 1.5,
                    paddingLeft: '0.75rem',
                    position: 'relative',
                  }}>
                    <span style={{
                      position: 'absolute',
                      left: 0,
                      color: '#7C3AED',
                      fontWeight: 700,
                    }}>
                      →
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {showAdminModal && (
        <AdminRestrictionModal onClose={() => setShowAdminModal(false)} />
      )}
    </>
  );
}