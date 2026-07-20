const firstNames = ['Aarav','Vivaan','Aditya','Arjun','Sai','Rohan','Vihaan','Krishna','Ishaan','Shaurya','Ananya','Diya','Priya','Neha','Pooja','Sneha','Kavya','Riya','Aisha','Meera','Rahul','Amit','Sanjay','Deepak','Vikram','Manish','Rajesh','Suresh','Prakash','Ravi','Sunita','Geeta','Anita','Suman','Kavita','Rekha','Saroj','Usha','Ashok','Vikas','Tarun','Nikhil','Pankaj','Gaurav','Manoj','Karan','Nitin','Ashish','Alok','Sanjay','Raj','Shobha','Kusum','Meena','Lata','Mamta','Yogesh','Dinesh','Brijesh','Pawan','Himanshu','Chetan','Gopal','Naresh','Jatin','Abhishek','Sumit','Mukesh','Naveen','Anil','Sunil','Vinod','Raju','Mohan','Mukul','Shruti','Divya','Sapna','Pallavi','Jyoti','Neelam','Renu','Alka','Savita','Sangita','Parveen','Farhan','Imran','Rahim','Zara','Naina','Tara','Fatima','Saira','Salma','Hina','Nida','Sana','Noor','Zoya','Komal','Deepika','Sonam','Swati','Trisha','Nisha','Monika','Preeti','Uma','Varsha','Vidya','Shanti','Lakshmi','Parvati','Gita','Devi'];
const lastNames = ['Sharma','Verma','Patel','Gupta','Singh','Kumar','Reddy','Nair','Mishra','Pandey','Jha','Tiwari','Desai','Kulkarni','Rao','Iyer','Chatterjee','Mukherjee','Banerjee','Sen','Das','Mehta','Shah','Chauhan','Yadav','Sinha','Pandit','Trivedi','Bhatt','Rawat','Thakur','Chauhan','Malhotra','Kapoor','Khanna','Saxena','Chopra','Bhatia','Sethi','Grover','Arora','Kaur','Dhawan','Bajaj','Tandon','Nagpal','Suri','Mehra','Kohli','Sehgal','Aggarwal','Jain','Goyal','Oswal','Lodha','Birla','Singhal','Taneja','Mahajan','Bansal','Goel','Ahluwalia','Sodhi','Lamba','Sawhney','Chawla','Rustagi','Gambhir','Kakkar','Wadhwa','Gandhi','Bora','Barua','Phukan','Saikia','Kalita','Dutta','Debnath','Choudhury','Hazarika','Borah','Pegu'];
const cities = ['Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Ahmedabad','Jaipur','Lucknow','Bhopal','Indore','Nagpur','Surat','Patna','Chandigarh','Bhubaneswar','Coimbatore','Visakhapatnam','Kochi','Thiruvananthapuram','Mysore','Agra','Varanasi','Nashik','Aurangabad','Rajkot','Vadodara','Madurai','Kanpur','Meerut','Dehradun','Shimla','Mangalore','Hubli','Belgaum','Tiruchirappalli','Salem','Tirunelveli','Erode','Jodhpur','Udaipur','Jaisalmer','Gwalior','Raipur','Ranchi','Guwahati','Siliguri','Dhanbad','Jamshedpur'];
const institutions = ['DAV Public School','Kendriya Vidyalaya','Delhi Public School','Ryan International School','St. Xavier\'s School','The Doon School','Mayo College','La Martiniere','Little Flower School','Birla Vidya Mandir','Amity International School','GD Goenka School','Salwan Public School','Modern School','Spring Dale School','Carmel School','St. Mary\'s School','Don Bosco School','Loyola School','Sacred Heart School','Jawahar Navodaya Vidyalaya','Sainik School','DPS R.K. Puram','DPS Vasant Kunj','DPS Dwarka','DPS Noida','DPS Gurgaon','DPS Pune','DPS Bangalore','DPS Chennai','Loyola Academy','St. Johns School','Mount Carmel School','Vasant Valley School','Ashoka Hall','The Shri Ram School','Pathways School','Shiv Nadar School','Stonehill International School','Insys International School','Ekya Schools','Bishop Cotton School','Greenwood High','Harvest International','The Valley School','Indus International','TISA','Oakridge International','Chirec International','Mercedes-Benz International'];
const statuses = ['New','Contacted','Qualified','Proposal Sent','Negotiation','Closed Won','Closed Lost','Follow Up','Nurturing','Unqualified'];
const sources = ['Meta Ads','Google Ads','Organic Search','Website','WhatsApp','Referral','LinkedIn','Instagram','Facebook','YouTube','Email Campaign','Landing Page','Cold Call','Event','Webinar'];
const statusesCRM = ['New Lead','Contacted','Qualified','Proposal','Negotiation','Won','Lost'];
const campaignStatuses = ['Active','Paused','Completed','Scheduled','Draft','Failed'];
const platforms = ['Facebook','Instagram','LinkedIn','Twitter','YouTube','Pinterest','Threads','Google Business'];
const adPlatforms = ['Meta','Google','LinkedIn'];
const contentTypes = ['Instagram Post','Facebook Post','LinkedIn Post','Blog','Email','Ad Copy','Hashtag Set','SEO Article','Video Script','Carousel Idea','Thread','Tweet','YouTube Description','Reels Script'];

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pickN(arr, n) { const s = [...arr].sort(() => Math.random() - 0.5); return s.slice(0, n); }
function genPhone() { return `+91 ${rand(70000,99999)} ${rand(10000,99999)}`; }
function genEmail(first, last) { return `${first.toLowerCase()}.${last.toLowerCase()}@${pick(['gmail.com','yahoo.com','outlook.com','hotmail.com','rediffmail.com','icloud.com'])}`; }
function genDate(daysBack) { const d = new Date(); d.setDate(d.getDate() - rand(0, daysBack)); return d.toISOString(); }
function genFutureDate(daysAhead) { const d = new Date(); d.setDate(d.getDate() + rand(1, daysAhead)); return d.toISOString(); }
function genScore() { return rand(10, 100); }
function randomAmount(min, max) { return parseFloat((Math.random() * (max - min) + min).toFixed(2)); }

function genLeads(n) {
  const leads = [];
  for (let i = 0; i < n; i++) {
    const first = pick(firstNames);
    const last = pick(lastNames);
    leads.push({
      id: `lead-${i + 1}`,
      name: `${first} ${last}`,
      email: genEmail(first, last),
      phone: genPhone(),
      institution: pick(institutions),
      city: pick(cities),
      state: pick(['Maharashtra','Delhi','Karnataka','Tamil Nadu','Gujarat','Rajasthan','Uttar Pradesh','West Bengal','Madhya Pradesh','Kerala','Telangana','Andhra Pradesh','Punjab','Haryana','Bihar','Jharkhand','Chhattisgarh','Odisha','Assam','Uttarakhand']),
      status: pick(statuses),
      source: pick(sources),
      score: genScore(),
      value: rand(50000, 2500000),
      lastActivity: genDate(30),
      createdAt: genDate(365),
      assignedTo: pick(['Rajesh Kumar','Priya Sharma','Amit Verma','Neha Gupta','Sanjay Patel','Deepika Singh','Vikram Reddy','Kavya Nair']),
      tags: pickN(['School','College','University','Coaching','EdTech','Government','Private','International'], rand(1,3)),
      notes: pick(['Interested in annual package','Referred by existing client','Budget approved','Need demo first','Decision in 2 weeks','Comparing with competitors','High priority','Follow up next week']),
      meetings: rand(0, 5),
      calls: rand(0, 15),
      emails: rand(0, 20),
      whatsapp: rand(0, 10),
      stage: pick(statusesCRM),
    });
  }
  return leads;
}

function genCampaigns(n) {
  const names = ['Annual Day Promotion','Admissions Campaign 2026','Summer Camp Marketing','Board Results Campaign','Independence Day Offer','Diwali Special','Republic Day Campaign','Teacher\'s Day Campaign','Science Exhibition','Cultural Fest Promo','Sports Day Marketing','Placement Drive Campaign','Webinar Series','Open House Event','Scholarship Drive','Campus Tour Campaign','Parent Engagement','Student Recruitment','Alumni Meetup','Career Counseling','Workshop Promotion','Technology Summit','Leadership Program','STEM Education Drive','Arts Festival','Literary Week','Math Olympiad','Debate Competition','Science Fair','Art Exhibition','Music Concert','Drama Festival','Fashion Show','Photography Contest','Essay Competition','Spelling Bee','Quiz Competition','Spoken English','Personality Development','Vedic Mathematics'];
  const campaigns = [];
  for (let i = 0; i < n; i++) {
    const name = i < names.length ? names[i] : `${pick(['Q1','Q2','Q3','Q4'])} ${pick(['Marketing','Promotion','Awareness','Engagement','Conversion'])} ${pick(['Campaign','Initiative','Drive','Push','Strategy'])} ${rand(1,100)}`;
    campaigns.push({
      id: `camp-${i + 1}`,
      name,
      platform: pick([...platforms, 'Multi-Platform']),
      status: pick(campaignStatuses),
      budget: rand(10000, 1500000),
      spent: rand(0, 800000),
      reach: rand(5000, 500000),
      impressions: rand(10000, 1000000),
      clicks: rand(100, 25000),
      conversions: rand(5, 2000),
      ctr: randomAmount(0.5, 8.0),
      cpc: randomAmount(1, 50),
      roas: randomAmount(1.5, 12.0),
      cpa: randomAmount(50, 500),
      startDate: genDate(-60),
      endDate: genFutureDate(90),
      createdAt: genDate(180),
      assignedTo: pick(['Rajesh Kumar','Priya Sharma','Amit Verma','Neha Gupta']),
      type: pick(['Social Media','Paid Ads','Email','WhatsApp','SEO','Content Marketing','Influencer']),
      description: `Comprehensive ${name.toLowerCase()} targeting educational institutions across India.`,
      targetAudience: pickN(['Parents','Students','Teachers','Admins','Principals','Trustees'], rand(1,3)),
      engagement: rand(1000, 50000),
      followers: rand(100, 10000),
    });
  }
  return campaigns;
}

function genPosts(n) {
  const captions = [
    'Exciting news! Our admission for the new academic session are now open. Enroll today and give your child the gift of quality education.',
    'Congratulations to our students for outstanding board results! 95% pass rate with distinction.',
    'Join us for the Annual Cultural Fest 2026! A celebration of talent, creativity, and innovation.',
    'We are proud to announce our partnership with leading tech companies for campus placements.',
    'Early bird registration now open for Summer Camp 2026. Limited seats available!',
    'Our students brought laurels at the National Science Olympiad. 12 gold medals!',
    'Discover excellence in education. Schedule your campus visit today.',
    'World-class infrastructure, experienced faculty, holistic development. That\'s our promise.',
    'Alumni network of 10,000+ professionals across the globe. Join the legacy.',
    'STEM Education at its finest. Our new robotics lab is now operational.',
    'Parent-Teacher meeting scheduled for next Friday. Book your slot now.',
    'New batch starting for competitive exam preparation. Limited seats available.',
    'Scholarships available for meritorious students. Apply before the deadline.',
    'Career counseling session with industry experts. Free registration.',
    'Digital learning platforms now integrated into our curriculum for enhanced learning.',
  ];
  const posts = [];
  for (let i = 0; i < n; i++) {
    posts.push({
      id: `post-${i + 1}`,
      platform: pick(platforms),
      type: pick(['Image','Video','Carousel','Story','Reel','Text','Link']),
      caption: captions[i % captions.length],
      hashtags: pickN(['#Education','#[School]','#[College]','#[QualityEducation]','#StudyInIndia','#EdTech','#DigitalLearning','#SmartClassroom','#FutureReady','#StudentLife','#CampusLife','#LearningNeverStops','#EducationMatters','#TopSchool','#BestCollege','#AdmissionsOpen','#JoinUs','#Excellence'], rand(3,8)).join(' '),
      status: pick(['Published','Scheduled','Draft','Pending Approval','Rejected']),
      scheduledDate: genFutureDate(30),
      publishedDate: genDate(30),
      createdAt: genDate(60),
      reach: rand(500, 100000),
      impressions: rand(1000, 250000),
      likes: rand(10, 5000),
      comments: rand(0, 500),
      shares: rand(0, 200),
      saves: rand(0, 100),
      engagement: randomAmount(1.0, 8.0),
      assignedTo: pick(['Priya Sharma','Neha Gupta','Kavya Nair','Deepika Singh']),
    });
  }
  return posts;
}

function genAds(n) {
  const adNames = ['Lead Gen - Schools','Admissions Push','Summer Camp Promo','Webinar Registration','Campus Tour Sign-up','Scholarship Awareness','Brand Awareness Campaign','Retargeting - Website Visitors','Lookalike Audience - Parents','Engagement Campaign','Video Views Campaign','App Install Campaign','Store Traffic Campaign','Catalog Sales Campaign','Message Campaign'];
  const ads = [];
  for (let i = 0; i < n; i++) {
    ads.push({
      id: `ad-${i + 1}`,
      name: i < adNames.length ? adNames[i] : `Ad Campaign ${i + 1}`,
      platform: pick(adPlatforms),
      status: pick(campaignStatuses),
      objective: pick(['Brand Awareness','Lead Generation','Traffic','Conversions','Engagement','Video Views','App Installs','Messages']),
      budget: rand(5000, 500000),
      dailyBudget: rand(200, 15000),
      spent: rand(0, 300000),
      remainingBudget: rand(0, 500000),
      reach: rand(1000, 2000000),
      impressions: rand(5000, 5000000),
      clicks: rand(50, 50000),
      conversions: rand(1, 5000),
      ctr: randomAmount(0.3, 6.0),
      cpc: randomAmount(0.5, 40),
      cpm: randomAmount(10, 500),
      cpa: randomAmount(30, 400),
      roas: randomAmount(1.0, 15.0),
      frequency: randomAmount(1.0, 4.0),
      startDate: genDate(-90),
      endDate: genFutureDate(60),
      createdAt: genDate(120),
      age: pick(['18-24','25-34','35-44','25-54','18-65']),
      gender: pick(['All','Male','Female']),
      placement: pickN(['Feed','Stories','Reels','Sidebar','Search','Display','In-Stream'], rand(1,4)),
      health: pick(['Excellent','Good','Average','Needs Attention']),
    });
  }
  return ads;
}

function genEmailCampaigns(n) {
  const names = ['Welcome Series','Monthly Newsletter','Admission Alert','Event Invitation','Results Announcement','Holiday Special','Parent Update','Alumni Connect','Career Update','Webinar Invite'];
  const emails = [];
  for (let i = 0; i < n; i++) {
    emails.push({
      id: `email-${i + 1}`,
      name: i < names.length ? names[i] : `Email Campaign ${i + 1}`,
      subject: pick(['Your Journey to Excellence Starts Here!','Admissions Open 2026-27','Don\'t Miss Our Annual Celebration','Results Are Out!','Special Holiday Offer Inside','Stay Connected With Your Alma Mater','Career Opportunities Await','Join Our Exclusive Webinar','New Programs Launched','Thank You For Being Part Of Our Family']),
      status: pick(['Sent','Draft','Scheduled','Paused']),
      subscribers: rand(1000, 50000),
      sent: rand(500, 45000),
      delivered: rand(400, 42000),
      opens: rand(100, 20000),
      clicks: rand(10, 5000),
      bounces: rand(5, 500),
      unsubscribes: rand(0, 100),
      openRate: randomAmount(15, 55),
      clickRate: randomAmount(2, 15),
      bounceRate: randomAmount(0.1, 3),
      conversions: rand(5, 500),
      revenue: rand(10000, 500000),
      sentAt: genDate(90),
      createdAt: genDate(120),
      template: pick(['Modern','Minimal','Bold','Professional','Colorful','Corporate']),
    });
  }
  return emails;
}

function genReports(n) {
  const types = ['Marketing Report','Ads Report','Lead Report','Revenue Report','Campaign Report','Social Media Report','SEO Report','Email Report','WhatsApp Report','Client Report'];
  const reports = [];
  for (let i = 0; i < n; i++) {
    reports.push({
      id: `report-${i + 1}`,
      name: i < types.length ? types[i] : `Report ${i + 1}`,
      type: pick(types),
      period: pick(['Last 7 Days','Last 30 Days','Last Quarter','This Month','This Week','Custom Range']),
      status: pick(['Completed','In Progress','Scheduled']),
      generatedAt: genDate(30),
      generatedBy: pick(['Rajesh Kumar','Priya Sharma','Amit Verma']),
      metrics: {
        impressions: rand(10000, 500000),
        reach: rand(5000, 200000),
        clicks: rand(500, 25000),
        conversions: rand(10, 2000),
        revenue: rand(50000, 2000000),
        roi: randomAmount(1.5, 8.0),
      },
    });
  }
  return reports;
}

function genClients(n) {
  const clientNames = ['Sunrise Academy','Bright Future School','Apex Learning Hub','Knowledge Tree Academy','Pioneer International School','Excellence College','Vidya Mandir','Saraswati Vidyalaya','Guru Nanak Public School','St. Joseph\'s Academy','Ramakrishna Mission School','Bharatiya Vidya Bhavan','DPS Society','D.A.V. Management','Vibgyor High','Oakridge School','The Heritage School','Amity School','Shriram School','Cambridge School'];
  const clients = [];
  for (let i = 0; i < n; i++) {
    const name = i < clientNames.length ? clientNames[i] : `Education Partner ${i + 1}`;
    clients.push({
      id: `client-${i + 1}`,
      name,
      contact: pick(firstNames) + ' ' + pick(lastNames),
      email: genEmail(pick(firstNames), pick(lastNames)),
      phone: genPhone(),
      city: pick(cities),
      type: pick(['School','College','University','Coaching Center','EdTech','Training Institute']),
      status: pick(['Active','Onboarding','Paused','Churned']),
      monthlyBudget: rand(50000, 2000000),
      totalSpent: rand(100000, 25000000),
      projects: rand(1, 20),
      activeCampaigns: rand(0, 10),
      satisfaction: rand(70, 100),
      joinDate: genDate(730),
      lastActivity: genDate(15),
      assignedTo: pick(['Rajesh Kumar','Priya Sharma','Amit Verma','Neha Gupta']),
      tags: pickN(['Premium','Enterprise','Growth','Starter','VIP','Education'], rand(1,3)),
    });
  }
  return clients;
}

function genTeam(n) {
  const roles = ['Marketing Manager','Social Media Specialist','Content Writer','SEO Analyst','Ads Specialist','Graphic Designer','CRM Executive','Email Marketer','Data Analyst','Project Manager','Business Development','Account Manager','Client Relations','WhatsApp Executive','AI Specialist'];
  const members = [];
  for (let i = 0; i < n; i++) {
    const first = pick(firstNames);
    const last = pick(lastNames);
    members.push({
      id: `team-${i + 1}`,
      name: `${first} ${last}`,
      email: genEmail(first, last),
      phone: genPhone(),
      role: roles[i % roles.length],
      department: pick(['Marketing','Sales','Content','Design','Technology','Operations','Client Services']),
      status: pick(['Active','Away','Offline','Busy']),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${first}`,
      tasksCompleted: rand(10, 200),
      tasksPending: rand(0, 15),
      joinedAt: genDate(730),
      lastActive: genDate(7),
      performance: rand(70, 99),
    });
  }
  return members;
}

function genWhatsAppChats(n) {
  const chats = [];
  for (let i = 0; i < n; i++) {
    const first = pick(firstNames);
    const last = pick(lastNames);
    chats.push({
      id: `wa-${i + 1}`,
      name: `${first} ${last}`,
      phone: genPhone(),
      lastMessage: pick(['Hi, I\'m interested in admission details.','Can you share the fee structure?','When is the next open house?','Do you offer transport facilities?','What are the extracurricular activities?','Can we schedule a campus visit?','I received your brochure. Thanks!','Is there a scholarship program?','What is the student-teacher ratio?','Do you have boarding facilities?']),
      timestamp: genDate(7),
      unread: rand(0, 5),
      status: pick(['Active','Archived','Blocked']),
      messages: rand(5, 100),
      lastMessageTime: genDate(2),
    });
  }
  return chats;
}

function genAutomation(n) {
  const automations = [
    { name: 'New Lead Welcome Series', trigger: 'New Lead Captured', actions: 4 },
    { name: 'Admission Follow-up', trigger: 'Form Submitted', actions: 3 },
    { name: 'Event Reminder Flow', trigger: 'Before Event (3 days)', actions: 5 },
    { name: 'Re-engagement Campaign', trigger: 'Inactive 30 Days', actions: 3 },
    { name: 'Webinar Registration', trigger: 'Landing Page Conversion', actions: 6 },
    { name: 'Parent Onboarding', trigger: 'Admission Confirmed', actions: 4 },
    { name: 'Alumni Newsletter', trigger: 'Monthly Schedule', actions: 2 },
    { name: 'Feedback Collection', trigger: 'After Event', actions: 3 },
    { name: 'Social Media Auto-post', trigger: 'New Blog Published', actions: 5 },
    { name: 'Lead Scoring Update', trigger: 'Activity Detected', actions: 2 },
  ];
  const result = [];
  for (let i = 0; i < n; i++) {
    const base = automations[i % automations.length];
    result.push({
      id: `auto-${i + 1}`,
      name: i < automations.length ? base.name : `Automation Flow ${i + 1}`,
      trigger: i < automations.length ? base.trigger : pick(['New Lead','Form Submission','Schedule','Event','Activity']),
      actions: i < automations.length ? base.actions : rand(2, 8),
      status: pick(['Active','Paused','Draft']),
      executed: rand(10, 5000),
      converted: rand(1, 500),
      createdAt: genDate(180),
      lastRun: genDate(30),
      conversionRate: randomAmount(2, 25),
    });
  }
  return result;
}

function genSEOData() {
  const keywords = [
    { keyword: 'best schools in Mumbai', position: rand(1, 10), volume: rand(1000, 15000), difficulty: rand(30, 80), trend: pick(['up','down','stable']) },
    { keyword: 'admission 2026 27', position: rand(1, 20), volume: rand(500, 10000), difficulty: rand(20, 60), trend: pick(['up','down','stable']) },
    { keyword: 'top CBSE schools', position: rand(1, 15), volume: rand(2000, 20000), difficulty: rand(40, 75), trend: pick(['up','down','stable']) },
    { keyword: 'ICSE schools near me', position: rand(5, 25), volume: rand(1000, 8000), difficulty: rand(25, 65), trend: pick(['up','down','stable']) },
    { keyword: 'boarding schools India', position: rand(1, 30), volume: rand(5000, 25000), difficulty: rand(50, 90), trend: pick(['up','down','stable']) },
    { keyword: 'best coaching classes', position: rand(3, 20), volume: rand(3000, 15000), difficulty: rand(35, 70), trend: pick(['up','down','stable']) },
    { keyword: 'international schools Delhi', position: rand(1, 15), volume: rand(2000, 12000), difficulty: rand(40, 80), trend: pick(['up','down','stable']) },
    { keyword: 'pre primary school', position: rand(5, 25), volume: rand(1000, 8000), difficulty: rand(20, 55), trend: pick(['up','down','stable']) },
    { keyword: 'Nursery admission Delhi', position: rand(2, 18), volume: rand(3000, 18000), difficulty: rand(30, 70), trend: pick(['up','down','stable']) },
    { keyword: 'quality education India', position: rand(1, 20), volume: rand(2000, 10000), difficulty: rand(35, 65), trend: pick(['up','down','stable']) },
    { keyword: 'digital learning platform', position: rand(10, 40), volume: rand(5000, 30000), difficulty: rand(50, 90), trend: pick(['up','down','stable']) },
    { keyword: 'STEM education schools', position: rand(5, 25), volume: rand(1500, 8000), difficulty: rand(30, 60), trend: pick(['up','down','stable']) },
    { keyword: 'school management software', position: rand(1, 15), volume: rand(2000, 12000), difficulty: rand(40, 75), trend: pick(['up','down','stable']) },
    { keyword: 'online classes platform', position: rand(8, 30), volume: rand(4000, 20000), difficulty: rand(45, 85), trend: pick(['up','down','stable']) },
    { keyword: 'parent teacher app', position: rand(3, 20), volume: rand(1000, 6000), difficulty: rand(25, 55), trend: pick(['up','down','stable']) },
  ];
  const competitors = [
    { name: 'competitor1.edu', da: rand(50, 80), pa: rand(40, 75), backlinks: rand(5000, 50000), traffic: rand(50000, 500000) },
    { name: 'schooltech.in', da: rand(40, 70), pa: rand(35, 65), backlinks: rand(3000, 30000), traffic: rand(30000, 300000) },
    { name: 'eduhub.co.in', da: rand(35, 65), pa: rand(30, 60), backlinks: rand(2000, 25000), traffic: rand(20000, 250000) },
    { name: 'learningcampus.com', da: rand(45, 75), pa: rand(38, 70), backlinks: rand(4000, 40000), traffic: rand(40000, 400000) },
    { name: 'brightminds.edu', da: rand(30, 60), pa: rand(25, 55), backlinks: rand(1500, 20000), traffic: rand(15000, 200000) },
  ];
  return { keywords, competitors };
}

function genNotificationMessages() {
  return [
    { type: 'lead', message: 'New lead captured from Meta Ads campaign', icon: 'user-plus', color: '#22C55E' },
    { type: 'campaign', message: 'Campaign "Admissions Push" is performing 23% above average', icon: 'trending-up', color: '#2563EB' },
    { type: 'budget', message: 'Budget threshold reached for "Summer Camp Promo"', icon: 'alert-triangle', color: '#F59E0B' },
    { type: 'post', message: 'Instagram post published successfully', icon: 'check-circle', color: '#22C55E' },
    { type: 'message', message: 'New WhatsApp message from DPS Bangalore', icon: 'message-circle', color: '#7C3AED' },
    { type: 'client', message: 'Sunrise Academy approved the new campaign', icon: 'check-circle', color: '#22C55E' },
    { type: 'lead', message: 'Lead score updated for 15 contacts', icon: 'user-plus', color: '#3B82F6' },
    { type: 'campaign', message: 'Email campaign open rate exceeded 35%', icon: 'mail', color: '#2563EB' },
    { type: 'seo', message: 'Keyword ranking improved for "best schools"', icon: 'trending-up', color: '#22C55E' },
    { type: 'alert', message: 'Website traffic increased by 45% this week', icon: 'activity', color: '#7C3AED' },
    { type: 'task', message: 'Task assigned: Review Q2 campaign strategy', icon: 'check-square', color: '#F59E0B' },
    { type: 'team', message: 'Priya Sharma completed the content calendar', icon: 'users', color: '#22C55E' },
  ];
}

function genLandingPages(n) {
  const pages = [];
  for (let i = 0; i < n; i++) {
    pages.push({
      id: `lp-${i + 1}`,
      name: pick(['Admission Landing Page','Summer Camp Registration','Webinar Sign-up','Scholarship Application','Campus Tour Booking','Newsletter Subscribe','Event Registration','Free Demo Request','Career Page','Alumni Network']),
      template: pick(['Modern Education','Classic Academy','Tech Forward','Minimal Clean','Bold Statement']),
      status: pick(['Published','Draft','Archived']),
      views: rand(100, 50000),
      conversions: rand(5, 2000),
      conversionRate: randomAmount(1, 15),
      leads: rand(10, 1000),
      createdAt: genDate(180),
      lastUpdated: genDate(15),
      url: `https://ozoneeducation.io/pages/${pick(['admission','summer-camp','webinar','scholarship','tour','newsletter','event','demo','career','alumni'])}-${rand(100,999)}`,
    });
  }
  return pages;
}

function genCreativeAssets(n) {
  return Array.from({ length: n }, (_, i) => ({
    id: `creative-${i + 1}`,
    name: pick(['Banner Design','Social Media Post','Video Thumbnail','YouTube Banner','Instagram Story','Facebook Cover','LinkedIn Post','Ad Creative','Email Header','Brochure Design']),
    type: pick(['Image','Video','Banner','Thumbnail','Logo','Carousel']),
    status: pick(['Ready','In Review','Draft']),
    createdAt: genDate(90),
    downloads: rand(5, 200),
    dimensions: pick(['1080x1080','1920x1080','1080x1920','1200x628','1500x500','1200x1200']),
  }));
}

function genAllData() {
  return {
    leads: genLeads(4950),
    campaigns: genCampaigns(294),
    posts: genPosts(250),
    ads: genAds(170),
    emailCampaigns: genEmailCampaigns(65),
    reports: genReports(110),
    clients: genClients(55),
    team: genTeam(22),
    whatsappChats: genWhatsAppChats(80),
    automations: genAutomation(35),
    seo: genSEOData(),
    landingPages: genLandingPages(25),
    creativeAssets: genCreativeAssets(40),
    notifications: genNotificationMessages(),
    recentActivities: [
      { text: 'New lead captured from Google Ads', time: '2 minutes ago', type: 'lead' },
      { text: 'Campaign "Annual Day Promotion" reached 50K reach', time: '15 minutes ago', type: 'campaign' },
      { text: 'Priya Sharma published 3 Instagram posts', time: '1 hour ago', type: 'post' },
      { text: 'Email campaign sent to 12,500 subscribers', time: '2 hours ago', type: 'email' },
      { text: 'DPS Bangalore signed annual contract', time: '3 hours ago', type: 'client' },
      { text: 'SEO ranking improved for 8 keywords', time: '4 hours ago', type: 'seo' },
      { text: 'Meta Ads campaign CTR increased to 4.2%', time: '5 hours ago', type: 'ads' },
      { text: '25 new WhatsApp inquiries received', time: '6 hours ago', type: 'whatsapp' },
      { text: 'Content calendar for July finalized', time: '8 hours ago', type: 'content' },
      { text: 'Monthly marketing report generated', time: '12 hours ago', type: 'report' },
      { text: 'New landing page "Admission 2026" published', time: '1 day ago', type: 'landing' },
      { text: 'CRM pipeline updated with 15 new deals', time: '1 day ago', type: 'crm' },
    ],
  };
}

export { genAllData, genLeads, genCampaigns, genPosts, genAds, genEmailCampaigns, genReports, genClients, genTeam, genWhatsAppChats, genAutomation, genSEOData, genLandingPages, genCreativeAssets, genNotificationMessages, rand, pick, pickN, randomAmount, genPhone, genEmail, genDate, genFutureDate, genScore, firstNames, lastNames, cities, institutions, statuses, sources, campaignStatuses, platforms, adPlatforms, contentTypes, statusesCRM, genPhone as genPhoneNum };
