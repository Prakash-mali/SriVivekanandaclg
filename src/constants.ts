export const COLLEGE_INFO = {
  name: "Sri Vivekananda Degree And PG College",
  shortName: "SVDC",
  location: "Srungavarapukota, Vizianagaram, Andhra Pradesh, India",
  address: "Srungavarapukota, Vizianagaram District, Andhra Pradesh - 535145",
  type: "Degree & PG College",
  studentType: "Co-Education",
  rating: 3.9,
  reviewCount: 174,
  timings: "Opens at 9:00 AM",
  phone: "+91 8966-267555", // Example number, replace if known or keep professional
  email: "info@svdc-skota.edu.in",
  whatsapp: "+919876543210", // Example WhatsApp number
};

export const COURSES = {
  undergraduate: [
    {
      id: "bca",
      category: "Computer Applications",
      name: "BCA (Bachelor of Computer Applications)",
      duration: "3 Years",
      eligibility: "Intermediate (10+2) with Mathematics",
      description: "Comprehensive program focusing on computer applications, software development, and modern IT practices.",
      opportunities: ["Software Engineer", "Web Developer", "System Administrator", "Data Analyst"],
    },
    {
      id: "bsc-cz",
      category: "Science",
      name: "B.Sc (Chemistry, Botany, Zoology)",
      duration: "3 Years",
      eligibility: "Intermediate with Bi.P.C",
      description: "Dive into the biological world with specialized focus on Chemistry, Botany, and Zoology.",
      opportunities: ["Biological Researcher", "Clinical Lab Technician", "Environmental Consultant"],
    },
    {
      id: "bsc-mccs",
      category: "Science",
      name: "B.Sc (Mathematics, Chemistry, Computer Science)",
      duration: "3 Years",
      eligibility: "Intermediate with M.P.C",
      description: "A perfect blend of mathematical logic, chemical science, and computational power.",
      opportunities: ["Software Developer", "Statistical Analyst", "Lab Assistant"],
    },
  ],
  postgraduate: [
    {
      id: "msc-org-chem",
      category: "Science",
      name: "M.Sc Organic Chemistry",
      duration: "2 Years",
      eligibility: "B.Sc with Chemistry as a main subject",
      description: "Advanced study of organic compounds, synthesis, and molecular structures.",
      opportunities: ["Pharmaceutical Scientist", "Chemical Research Lead", "Academician"],
    },
    // Add more if needed
  ]
};

export const FACILITIES = [
  {
    title: "Modern Library",
    description: "Extensive collection of academic books, journals, and digital resources.",
    icon: "Library",
  },
  {
    title: "Computer Labs",
    description: "High-speed internet and latest software for hands-on technical training.",
    icon: "Monitor",
  },
  {
    title: "Smart Classrooms",
    description: "Equipped with projectors and digital tools for interactive learning.",
    icon: "Presentation",
  },
  {
    title: "Sports Facilities",
    description: "Promoting physical fitness and team spirit through various sports.",
    icon: "Dribbble",
  },
  {
    title: "Transportation",
    description: "Safe and reliable bus services connecting nearby villages and towns.",
    icon: "Bus",
  },
  {
    title: "WiFi Campus",
    description: "High-speed connectivity across the campus for students and staff.",
    icon: "Wifi",
  },
];

export const TESTIMONIALS = [
  {
    name: "Rajesh Kumar",
    role: "BCA Student",
    content: "The faculty here is incredibly supportive. The computer labs are well-equipped, which helped me land a great placement.",
    rating: 5,
  },
  {
    name: "Lalitha Kumari",
    role: "B.Sc Alumna",
    content: "Practical knowledge is given high priority. The science labs were the best part of my college life.",
    rating: 4,
  },
  {
    name: "Suresh Babu",
    role: "Parent",
    content: "Discipline and academic focus are standout features. My son has grown tremendously here.",
    rating: 4,
  },
];
