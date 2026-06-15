"use client";

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Clock,
  Users,
  X,
  Calendar,
  MessageCircle,
  Flag,
  Info,
  MapPin,
  Search,
  Briefcase,
  Trophy,
  ShieldCheck,
  Award,
  Star,
  Activity,
  ArrowRight,
  Linkedin,
  Instagram,
  Twitter,
  Github,
} from "lucide-react";
import styles from "./NewDashboard.module.css";
import DadaBhai from "../assets/images/DadaBhai.jpg";
import AiFest from "../assets/images/AiFest.jpg";
import AIHackFor from "../assets/images/AIHackFor.jpg";
import BudgetManthan from "../assets/images/BudgetManthan.jpg";
import Research from "../assets/images/Research.jpg";
import Kriti from "../assets/images/Kriti.jpg";
import Ansys from "../assets/images/Ansys.jpg";
import DilSe from "../assets/images/DilSe.jpg";
import GameJam from "../assets/images/GameJam.jpg";
import dproto from "../assets/images/dproto.jpg";
import YOC from "../assets/images/YOCLOGO.png";
import socratic from "../assets/images/socratic.png";
import Robo from "../assets/images/Robo.jpeg";
import BrokenConsole from "../assets/images/Brokenconsole.png";

import apiClient from "../config/apiClient";
import Swal from "sweetalert2";
import "./home-mockup.css";
import shark from "./images/shark.png";
import ai from "./images/ai.png";
import ali from "./images/ali.png";
import sat from "./images/sat.png";
import fest from "./images/fest.png";
import alertI from "./images/alert.png";

const AnimatedCounter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      setCount(Math.floor(end * percentage));

      if (progress < duration) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
};

// const CountdownTimer = ({ targetDate }) => {
//   const [timeLeft, setTimeLeft] = useState("");

//   useEffect(() => {
//     const calculateTime = () => {
//       const now = new Date();
//       const target = new Date(targetDate);
//       const diff = target - now;

//       if (diff <= 0) {
//         setTimeLeft("Started");
//         return;
//       }

//       const days = Math.floor(diff / (1000 * 60 * 60 * 24));
//       if (days > 0) {
//         setTimeLeft(`Starts in ${days} Day${days > 1 ? "s" : ""}`);
//       } else {
//         const hours = Math.floor(diff / (1000 * 60 * 60));
//         setTimeLeft(`Starts in ${hours} Hour${hours > 1 ? "s" : ""}`);
//       }
//     };

//     calculateTime();
//     const timer = setInterval(calculateTime, 3600000); 
//     return () => clearInterval(timer);
//   }, [targetDate]);

//   return <span className={styles.countdownTag}>{timeLeft}</span>;
// };

const NewDashboard = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().toLocaleString("default", { month: "long" }));
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const [currentAnnouncementIndex, setCurrentAnnouncementIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("announcement");
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [currentFeatureEventIndex, setCurrentFeatureEventIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeEventFilter, setActiveEventFilter] = useState("All");
  const [entityCounts, setEntityCounts] = useState({
    club: 0,
    departmentSociety: 0,
    professionalSociety: 0,
    community: 0,
  });
  const [publicNotifications, setPublicNotifications] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [newsAndViews, setNewsAndViews] = useState([]);
  const [isHovering, setIsHovering] = useState(false);
  const announcementTimerRef = useRef(null);
  const newsTimerRef = useRef(null);
  const [availableCategories, setAvailableCategories] = useState([]);
  const [featureEvents, setFeatureEvents] = useState([]);
  const [calendarEvents, setCalendarEvents] = useState({});
  const [events, setEvents] = useState([]);
  const [currentAchievementIndex, setCurrentAchievementIndex] = useState(0);
  const navigate = useNavigate();
  const [activeHighlightTab, setActiveHighlightTab] = useState("achievements");
  const [activeTimelineDate, setActiveTimelineDate] = useState(new Date().toISOString().split('T')[0]);
  const [calendarCategoryFilter, setCalendarCategoryFilter] = useState("ALL");

  const [searchQuery, setSearchQuery] = useState("");
  const [guestEventFilter, setGuestEventFilter] = useState("all");
  const [guestAchievementTab, setGuestAchievementTab] = useState("achievements");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPassword, setGuestPassword] = useState("");
  const [guestLoginLoading, setGuestLoginLoading] = useState(false);


  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const guestClubs = [
    { id: "coding", name: "Coding Club", desc: "DSA, competitive programming, and open source collaboration.", members: "248 members", bg: "linear-gradient(135deg, #c62828, #e53935)", icon: <svg viewBox="0 0 24 24" fill="white" style={{width: "24px", height: "24px"}}><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg> },
    { id: "robotics", name: "Robotics Club", desc: "Build autonomous bots and compete in national robotics championships.", members: "189 members", bg: "linear-gradient(135deg, #0d47a1, #1976d2)", icon: <svg viewBox="0 0 24 24" fill="white" style={{width: "24px", height: "24px"}}><path d="M12 3C7.59 3 4 5.24 4 8v8c0 2.76 3.59 5 8 5s8-2.24 8-5V8c0-2.76-3.59-5-8-5zM8 14H7V9h1v5zm9 0h-1V9h1v5zm-2.5-8.5L13 5l-1 1-1.5-1.5L11 3l1 1 1-1 1.5 1.5zM10 13l-2-2 2-2 2 2-2 2zm4 0l-2-2 2-2 2 2-2 2z"/></svg> },
    { id: "music", name: "Music Club", desc: "Classical to contemporary — perform, compose, and collaborate.", members: "312 members", bg: "linear-gradient(135deg, #c62828, #e53935)", icon: <svg viewBox="0 0 24 24" fill="white" style={{width: "24px", height: "24px"}}><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg> },
    { id: "photography", name: "Photography Club", desc: "Capture moments, tell stories, and showcase your lens artistry.", members: "176 members", bg: "linear-gradient(135deg, #0d47a1, #1976d2)", icon: <svg viewBox="0 0 24 24" fill="white" style={{width: "24px", height: "24px"}}><path d="M12 15.2c-1.77 0-3.2-1.43-3.2-3.2s1.43-3.2 3.2-3.2 3.2 1.43 3.2 3.2-1.43 3.2-3.2 3.2zM9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg> },
    { id: "debate", name: "Debate Society", desc: "Sharpen your arguments and compete in national MUN and debate events.", members: "204 members", bg: "linear-gradient(135deg, #c62828, #e53935)", icon: <svg viewBox="0 0 24 24" fill="white" style={{width: "24px", height: "24px"}}><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg> },
    { id: "entrepreneurship", name: "E-Cell", desc: "Turn ideas into startups. Pitching, funding, mentorship, and incubation support.", members: "290 members", bg: "linear-gradient(135deg, #0d47a1, #1976d2)", icon: <svg viewBox="0 0 24 24" fill="white" style={{width: "24px", height: "24px"}}><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg> }
  ];

  const filteredGuestClubs = guestClubs.filter(club =>
    club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    club.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getEventDateObj = (dateString) => {
    try {
      const d = new Date(dateString);
      if (isNaN(d.getTime())) {
        return { day: "??", month: "???" };
      }
      const day = d.getDate();
      const month = d.toLocaleString("default", { month: "short" }).toUpperCase();
      return { day, month };
    } catch {
      return { day: "??", month: "???" };
    }
  };

  const gradients = [
    "linear-gradient(135deg, #1a237e, #0d47a1)",
    "linear-gradient(135deg, #b71c1c, #d32f2f)",
    "linear-gradient(135deg, #0d47a1, #1565c0)",
    "linear-gradient(135deg, #880e4f, #c2185b)",
    "linear-gradient(135deg, #33691e, #558b2f)",
    "linear-gradient(135deg, #e65100, #f57c00)",
  ];

  const guestFilteredEvents = events.filter((event) => {
    if (guestEventFilter === "all") return true;
    if (guestEventFilter === "club") return event.entity_type === "CLUB";
    if (guestEventFilter === "community") return event.entity_type === "COMMUNITY";
    if (guestEventFilter === "professional") return event.entity_type === "PROFESSIONAL SOCIETY";
    if (guestEventFilter === "fest") return event.activity_type === "FEST" || event.entity_type === "FEST" || event.title.toLowerCase().includes("fest");
    return true;
  });

  const guestSearchedEvents = guestFilteredEvents.filter(event =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.organizer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fallbackEvents = [
    {
      id: "fest-1",
      entity_type: "FEST",
      date: "2026-05-15",
      title: "Global Game Jam 2026",
      description: "48-hour international game development marathon. Build, innovate, and compete with top developers.",
      time: "48 Hours",
      attendees: "200+ Participants",
      organizer: "Broken Console Club",
      registration_link: "#"
    },
    {
      id: "club-2",
      entity_type: "CLUB",
      date: "2026-05-22",
      title: "TechTalks Hackathon",
      description: "CU's biggest competitive hackathon with ₹1L prize pool. Open to all branches and batches.",
      time: "24 Hours",
      attendees: "500+ Participants",
      organizer: "Coding Club",
      registration_link: "#"
    },
    {
      id: "community-3",
      entity_type: "COMMUNITY",
      date: "2026-05-28",
      title: "Cultural Fiesta 2026",
      description: "Annual cultural celebration featuring music, dance, drama, and art from across India.",
      time: "3 Days",
      attendees: "2000+ Attendees",
      organizer: "Student Affairs",
      registration_link: "#"
    },
    {
      id: "professional-4",
      entity_type: "PROFESSIONAL SOCIETY",
      date: "2026-06-05",
      title: "Industry Connect Summit",
      description: "Meet industry leaders from top tech companies. Networking, panel discussions, and internship drives.",
      time: "1 Day",
      attendees: "1000+ Attendees",
      organizer: "E-Cell",
      registration_link: "#"
    }
  ];

  const displayedGuestEvents = guestSearchedEvents.length > 0 ? guestSearchedEvents : fallbackEvents.filter(event => {
    if (guestEventFilter === "all") return true;
    if (guestEventFilter === "club") return event.entity_type === "CLUB";
    if (guestEventFilter === "community") return event.entity_type === "COMMUNITY";
    if (guestEventFilter === "professional") return event.entity_type === "PROFESSIONAL SOCIETY";
    if (guestEventFilter === "fest") return event.entity_type === "FEST";
    return true;
  }).filter(event =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.organizer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGuestLoginSubmit = async (e) => {
    e.preventDefault();
    if (!guestEmail || !guestPassword) {
      Swal.fire({
        icon: "error",
        title: "Validation Error",
        text: "Please enter both email and password.",
      });
      return;
    }

    setGuestLoginLoading(true);
    try {
      const response = await apiClient.post("login/", {
        user_email: guestEmail.toLowerCase(),
        password: guestPassword,
      });

      const data = response?.data;
      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("isLoggedIn", "true");

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "Redirecting...",
        timer: 1500,
        showConfirmButton: false
      });

      setTimeout(() => {
        setLoggedInUser(data);
        const role = data?.role_name;
        if (role.includes("Faculty Advisory")) {
          window.location.href = "/faculty-advisory-dashboard";
        } else if (role.includes("Co Curricular Coordinator")) {
          window.location.href = "/Co-Curricular-Coordinator-dashboard";
        } else {
          switch (role) {
            case "Admin":
              window.location.href = "/admin-dashboard";
              break;
            case "Student Secretary":
              window.location.href = "/student-secretary-dashboard";
              break;
            case "Event Data Manager":
              window.location.href = "/event-data-manager-dashboard";
              break;
            default:
              window.location.reload();
              break;
          }
        }
      }, 1500);
    } catch (err) {
      console.error("Login error:", err);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: err.response?.data?.message || "Invalid credentials. Please try again.",
      });
    } finally {
      setGuestLoginLoading(false);
    }
  };


  // Entity type color mapping
  const entityTypeColors = {
    CLUB: "#FF9800", // Orange
    "DEPARTMENT SOCIETY": "#4CAF50", // Green
    "PROFESSIONAL SOCIETY": "#2196F3", // Blue
    COMMUNITY: "#9C27B0", // Purple
    DEFAULT: "#757575", // Gray (default)
  };


  // Fetch entity counts from API
  useEffect(() => {
    const fetchEntityCounts = async () => {
      try {
        const response = await apiClient.get("entity_count/");
        const data = response.data;

        // Map the API response to our state structure
        const counts = {
          club: 0,
          departmentSociety: 0,
          professionalSociety: 0,
          community: 0,
        };

        data.forEach((item) => {
          if (item.entity_name === "CLUB") {
            counts.club = item.entity_count;
          } else if (item.entity_name === "DEPARTMENT SOCIETY") {
            counts.departmentSociety = item.entity_count;
          } else if (item.entity_name === "PROFESSIONAL SOCIETY") {
            counts.professionalSociety = item.entity_count;
          } else if (item.entity_name === "COMMUNITY") {
            counts.community = item.entity_count;
          }
        });

        setEntityCounts(counts);
      } catch (error) {
        console.error("Error fetching entity counts:", error);
      }
    };

    fetchEntityCounts();
    getPublicNotifications();
    getNewsAndViews();
  }, []);

  useEffect(() => {
    getPublicNotifications();
    getNewsAndViews();
    getFeatureEvent();

    // Get the month number (1-12) from the current month name
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const monthNumber = monthNames.indexOf(currentMonth) + 1;

    // Call getCalenderEvent with the current month
    getCalenderEvent(monthNumber);
  }, [currentMonth, currentYear]);

  const announcements = [
    {
      id: 6,
      title: "Global Game Jam Chandigarh 2026",
      content:
        "Global Game Jam Chandigarh 2026 – A Celebration of Creativity & Collaboration concluded on a high note, showcasing the power of passionate minds coming together. Organised by the Office of Academic Affairs at Chandigarh University in collaboration with Broken Console Club, the dynamic 48-hour innovation sprint brought energy and excitement to campus.Students designed immersive games around the thought- provoking theme, “Mask,” pushing creative and technical boundaries.",
      from: "Alert System",
      messageTime: "1Hr ago",
      priority: "high",
      image: GameJam, // Replace with actual image import
      description:
        "Global Game Jam Chandigarh 2026 – A Celebration of Creativity & Collaboration concluded on a high note, showcasing the power of passionate minds coming together. Organised by the Office of Academic Affairs at Chandigarh University in collaboration with Broken Console Club, the dynamic 48-hour innovation sprint brought energy and excitement to campus.Students designed immersive games around the thought- provoking theme, “Mask,” pushing creative and technical boundaries.",
      date: "31st January- 1st February, 2026",
      time: "5:00 PM ONWARD",
      location: "Seminar Hall A",
      registerLink: "#",
    },
    {
      id: 1,
      title: "Advancing Hands-on Learning in 3D Printing",
      content:
        "Join us for an exclusive session with Anupam Mittal, Founder & CEO of Shaadi.com",
      from: "Professional Society: E-Cell",
      messageTime: "2hr ago",
      priority: "high",
      image: dproto, // Replace with actual image import
      description:
        "Under the guidance of the Office of Academic Affairs, RoboX Club at Chandigarh University successfully organised a full-day “From Design to Print: 3D Printing Workshop,” empowering students with practical, industry-relevant skills in additive manufacturing. The event was graced by Prof. (Dr.) Raghuveer V R, Pro-Vice Chancellor, Academic Affairs, whose insights motivated students to embrace innovation. Dr. Ankita Sharma, Assistant Dean, Academic Affairs, encouraged participants to prioritise skill development and experiential learning.",
      date: "3rd February, 2026",
      time: "10:00 AM ONWARD",
      location: "University Incubator",
      registerLink: "#",
    },
    {
      id: 2,
      title: "Dil Se Baatcheet",
      content:
        "Explore how AI is transforming the healthcare industry with Dr. Ritu Raj, Data Scientist at IBM.",
      from: "Department of Computer Science",
      messageTime: "5hr ago",
      priority: "medium",
      image: DilSe, // Replace with actual image import
      description:
        "“Dil Se Baatcheet,” organised by the Baatcheet Club under the guidance of the Office of Academic Affairs at Chandigarh University, was successfully conducted at the D8 Stairs area, creating a safe and inclusive space for meaningful dialogue. Centred on self-reflection, inner peace, trust, and emotional well-being, the session encouraged students to open up, listen with empathy, and connect beyond academics. With enthusiastic participation and interactive activities, the initiative reinforced the importance of community support and mental wellness on campus.",
      date: "6th February, 2026",
      time: "2:00 PM - 4:00 PM",
      location: "Auditorium Hall B",
      registerLink: "#",
    },
    {
      id: 3,
      title: "Hands-on Workshop on ANSYS Basics",
      content:
        "After a decade of growth and success, our alumni have come together to celebrate their journey, reconnect with old friends, and relive the unforgettable memories of their time at Chandigarh University.",
      from: "Student Affairs Committee",
      messageTime: "1 day ago",
      priority: "high",
      image: Ansys, // Replace with actual image import
      description:
        "The Mechanical Engineering Department at Chandigarh University successfully organised a Hands-on Workshop on ANSYS Basics, giving students practical exposure to simulation fundamentals. The workshop went beyond software training, focusing on building a strong conceptual foundation. Participants explored key aspects such as modelling, meshing, boundary conditions, and result interpretation, gaining clarity on the physics behind simulations.",
      date: "10th February, 2026",
      time: "All Day Event",
      location: "Main Ground",
      registerLink: "#",
    },
  ];

  const discussions = [
    {
      title: "Club",
      participants: ["G", "D", "T"],
      additionalCount: 5,
      content: "Discussion about various club activities and events.",
      trending: true,
      lastActive: "Active 5m ago"
    },
    {
      title: "Community",
      participants: ["A", "Q", "S"],
      additionalCount: 3,
      content:
        "Discussion forum for all Chandigarh University Student Tech Community & Community.",
      trending: false,
      lastActive: "Active 1h ago"
    },
    {
      title: "Department Society",
      participants: ["C", "D", "P", "J"],
      additionalCount: 2,
      content:
        "Discussion forum for all Chandigarh University Student Department Society.",
      trending: false,
      lastActive: "Active 3h ago"
    },
    {
      title: "Professional Society (Student Chapters)",
      participants: ["C", "S"],
      additionalCount: 2,
      content:
        "Discussion forum for all Chandigarh University Student Chapters.",
      trending: false,
      lastActive: "Active 1d ago"
    },
  ];

  const trendingClubs = [
    { id: 1, name: "Young Orators Chandigarh University Club", members: "1315 Members", category: "Communication & Media", logo: YOC },
    { id: 2, name: "Robo Chandigarh University Club", members: "249 Members", category: "Robotics", logo: Robo },
    { id: 3, name: "Socratic Circle Chandigarh University Club", members: "131 Members", category: "Communication & Media", logo: socratic },
    // { id: 4, name: "Baat Cheet Chandigarh University Club", members: "500 Members", category: "Health & Wellness", logo: "../assets/images/BC logo.png" },
    { id: 5, name: "Broken Console", members: "500 Members", category: "Game-Development", logo: BrokenConsole },
  ];

  const achievements = [
    {
      id: 1,
      title: "Gold Glory at IndiaSkills 2026",
      description: "Chandigarh University proudly celebrates Shaik Dad Khalandar, a Mechatronics Engineering student, for his outstanding achievement at IndiaSkills 2026. After clearing screening, district, and zonal rounds, he secured the Gold Medal at the state level, representing Andhra Pradesh in the mechatronics trade. Showcasing excellence in automation, robotics, and industrial control systems, he also earned a cash prize of ₹20,000.",
      image: DadaBhai,
      date: "February 2026",
      icon: "🏆"
    },
    {
      id: 2,
      title: "Representing Innovation at AI Summit 2026",
      description: "Chandigarh University students continue to create impact across emerging domains with a globally aware and industry-aligned education. Om Prakash Badal, MBA Flagship (4th Semester), represented the university at the eLets AI Summit and Impact AI Summit 2026 in New Delhi, gaining exposure to advancements in artificial intelligence and digital transformation.",
      image: Research,
      date: "February 2026",
      icon: "📄"
    },
    {
      id: 3,
      title: "Inter-University Sports Meet",
      description: "Excellence takes many forms, and Chandigarh University students and alumni continue to shine across disciplines. The Kirti Chakra conferred upon Arshdeep Singh Gill of Indian Army stands as a powerful testament to courage, leadership, and selfless service to the nation.",
      image: Kriti,
      date: "February 2026",
      icon: "🥇"
    },
  ];

  const userClubs = [
    { id: 1, name: "Coding Club", role: "Core Member", icon: "💻" },
    { id: 2, name: "Photography Society", role: "Volunteer", icon: "📸" },
    { id: 3, name: "Aikya - Community", role: "Member", icon: "🤝" },
  ];

  const pendingTasks = [
    { id: 1, title: "Submit Club Registration Form", deadline: "Tomorrow", priority: "High" },
    { id: 2, title: "RSVP for AI Hack Matrix", deadline: "Feb 15", priority: "Medium" },
    { id: 3, title: "Complete Profile Verification", deadline: "Feb 20", priority: "Low" },
  ];

  const recommendedItems = [
    { id: 1, name: "Robotics Club", category: "Tech", match: "95% Match" },
    { id: 2, name: "Entrepreneurship Cell", category: "Professional", match: "88% Match" },
    { id: 3, name: "Music Society", category: "Cultural", match: "82% Match" },
  ];

  const newsItems = [
    {
      id: 1,
      title:
        "Chandigarh University becomes India's First ABET Accredited Private University",
      content:
        "CU has earned the Accreditation Board for Engineering and Technology (ABET) recognition for its nine engineering programmes, highest in India.",
      image: AiFest,
      date: "April 10, 2025",
      category: "Achievement",
    },
    {
      id: 2,
      title: "University Ranks #1 in Placement Records",
      content:
        "Our university has achieved the highest placement record this year with over 95% students placed in top companies with excellent packages.",
      image: AIHackFor,
      date: "April 5, 2025",
      category: "Placement",
    },
    {
      id: 3,
      title: "Budget Manthan 2026 at Chandigarh University",
      content:
        "Budget Manthan 2026 witnessed insightful discussions on the Union Budget and its impact on industry and society. The event was enriched by the presence of distinguished leaders including Sanjay Kathuria (Founder, Profits First), CMA Anil Kumar Sharma (Founder, ANIL SHARMA and Co.), Dr. Swati Singh (UL Standards & Engagement), Mr. Abhineet Shukla (CFO, Hero Steels Limited), and Mr. Partap Krishan Aggarwal (Founder & CEO, IDS Infotech Limited).",
      image: BudgetManthan,
      date: "February 6, 2026",
      category: "Event",
    },
  ];

  const linkedInPosts = [
    {
      id: 1,
      title: "AI Fest 2026 has officially begun — and the future just got a new face.",
      description: "Chandigarh University marked a historic moment with the inauguration of India’s first AI Fest 2026, setting the stage for innovation, imagination and intelligent futures. Adding a powerful visual identity to the celebration, CU proudly unveiled its official AI Fest mascot — AI-Bro.",
      image: AiFest,
      date: "February 19-21, 2026",
      link: "https://www.linkedin.com/posts/chandigarh-university_aifest2026-aifest-aibro-activity-7420038078792167424-Xje7?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD24T2gBgHRirxE0iypBtZpJCTxUE20eauk"
    },
    {
      id: 2,
      title: "Chandigarh University is hosting AI Hack Matrix, a pre-event bootcamp",
      description: "As part of AI FEST and INNOVFEST 2026, Chandigarh University is hosting AI Hack Matrix, a pre-event bootcamp dedicated to using artificial intelligence to address real world challenges. Scheduled from 2nd to 4th February 2026 on campus, the initiative reflects a strong commitment to innovation that serves society.",
      image: AIHackFor,
      date: "February 2-4, 2026",
      link: "https://www.linkedin.com/posts/chandigarh-university_aifest-innovfest-aihackmatrix-activity-7423594537597562880-9lkg?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD24T2gBgHRirxE0iypBtZpJCTxUE20eauk"
    },
    {
      id: 3,
      title: "International Collaboration with MIT & Stanford",
      description: "Budget Manthan 2026 witnessed insightful discussions on the Union Budget and its impact on industry and society. The event was enriched by the presence of distinguished leaders including Sanjay Kathuria (Founder, Profits First), CMA Anil Kumar Sharma (Founder, ANIL SHARMA and Co.), Dr. Swati Singh (UL Standards & Engagement), Mr. Abhineet Shukla (CFO, Hero Steels Limited), and Mr. Partap Krishan Aggarwal (Founder & CEO, IDS Infotech Limited).",
      image: BudgetManthan,
      date: "February 6, 2026",
      link: "https://www.linkedin.com/posts/chandigarh-university_budgetmanthan-budgetmanthan2026-sanjaykathuria-activity-7425109045100896256-2vg4?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD24T2gBgHRirxE0iypBtZpJCTxUE20eauk"
    },
  ];


  // Calendar data generation
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Function to format date as YYYY-MM-DD
  const formatDateString = (year, month, day) => {
    const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
    const formattedMonth = String(monthIndex + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    return `${year}-${formattedMonth}-${formattedDay}`;
  };

  // Generate calendar days for current month with events from API
  const generateCalendarDays = () => {
    const year = currentYear;
    const month = new Date(`${currentMonth} 1, ${currentYear}`).getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const calendarDays = [];

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      calendarDays.push({
        day: daysInPrevMonth - i,
        month:
          month === 0
            ? "December"
            : new Date(year, month - 1, 1).toLocaleString("default", {
              month: "long",
            }),
        current: false,
        events: [],
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const dateString = formatDateString(year, currentMonth, i);

      // Get events for this date from calendarEvents
      const dayEvents = calendarEvents[dateString] || [];

      // Map API events to our event format
      const formattedEvents = dayEvents.map((event) => ({
        id: `${event.entity_id}-${event.event_name}-${dateString}`,
        date: dateString,
        title: event.event_name,
        time: `${new Date(event.start_date).toLocaleDateString()} - ${new Date(
          event.end_date
        ).toLocaleDateString()}`,
        entity_type: event.entity_type_name,
        activity_type: event.activity_type,
        color:
          entityTypeColors[event.entity_type_name] || entityTypeColors.DEFAULT,
        start_date: event.start_date,
        end_date: event.end_date,
        entity_id: event.entity_id,
        organizer: (event.registration_name && !["CLUB", "COMMUNITY", "DEPARTMENT SOCIETY", "PROFESSIONAL SOCIETY"].includes(event.registration_name)) ? event.registration_name : (event.registeration_name && !["CLUB", "COMMUNITY", "DEPARTMENT SOCIETY", "PROFESSIONAL SOCIETY"].includes(event.registeration_name)) ? event.registeration_name : event.entity_type_name || event.entity_name || 'Campus Entity',
        registration_link: event.registration_link || event.registration_url || null,
      }));

      calendarDays.push({
        day: i,
        month: currentMonth,
        current: true,
        events: formattedEvents,
        dateString: dateString,
      });
    }

    // Next month days
    const remainingDays = 42 - calendarDays.length; // 6 rows of 7 days
    for (let i = 1; i <= remainingDays; i++) {
      calendarDays.push({
        day: i,
        month:
          month === 11
            ? "January"
            : new Date(year, month + 1, 1).toLocaleString("default", {
              month: "long",
            }),
        current: false,
        events: [],
      });
    }

    return calendarDays;
  };

  const calendarDays = generateCalendarDays();

  // Derive all events for the current month for the timeline
  const monthlyEvents = calendarDays
    .filter((day) => day.current && day.events.length > 0)
    .flatMap((day) => day.events)
    .filter((event) => calendarCategoryFilter === "ALL" || event.entity_type === calendarCategoryFilter)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  // Get currently selected day's events for the preview panel
  const selectedDayEvents = calendarDays.find(day => day.dateString === activeTimelineDate)?.events || [];

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handlePrevMonth = () => {
    const date = new Date(`${currentMonth} 1, ${currentYear}`);
    date.setMonth(date.getMonth() - 1);
    setCurrentMonth(date.toLocaleString("default", { month: "long" }));
    setCurrentYear(date.getFullYear());
  };

  const handleNextMonth = () => {
    const date = new Date(`${currentMonth} 1, ${currentYear}`);
    date.setMonth(date.getMonth() + 1);
    setCurrentMonth(date.toLocaleString("default", { month: "long" }));
    setCurrentYear(date.getFullYear());
  };

  const handleDateClick = (day) => {
    setSelectedDate(day);
    setShowCalendarModal(true);
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const handleAnnouncementClick = (announcement) => {
    setSelectedAnnouncement(announcement);
    setShowAnnouncementModal(true);
  };

  const closeModal = () => {
    setShowCalendarModal(false);
    setShowAnnouncementModal(false);
    setSelectedEvent(null);
  };

  const handleCardClick = (event) => {
    const day = calendarDays.find(d => d.dateString === event.date);
    if (day) {
      setSelectedDate(day);
      setSelectedEvent(event);
      setShowCalendarModal(true);
    }
  };

  const handleRegister = async (event) => {
    try {
      // Show loading indicator if possible, or just proceed
      const response = await apiClient.get(`entity-registration-detailed-page/?reg_id=${event.entity_id}`);
      if (response.data) {
        navigate("/join-now-detailed-page", {
          state: {
            society: response.data,
            entity_id: event.entity_id // Passing this as secondary context
          }
        });
      } else {
        // Fallback if no specific detailed page found
        const entityPaths = {
          "CLUB": "/clubs",
          "COMMUNITY": "/communities",
          "DEPARTMENT SOCIETY": "/department-society",
          "PROFESSIONAL SOCIETY": "/professional-society"
        };
        window.location.href = entityPaths[event.entity_type] || "/events";
      }
    } catch (err) {
      console.error("Error fetching entity details for registration:", err);
      // Fallback on error
      const entityPaths = {
        "CLUB": "/clubs",
        "COMMUNITY": "/communities",
        "DEPARTMENT SOCIETY": "/department-society",
        "PROFESSIONAL SOCIETY": "/professional-society"
      };
      window.location.href = entityPaths[event.entity_type] || "/events";
    }
  };

  const getRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  // Redirect functions
  const redirectToClubs = () => {
    window.location.href = "/clubs";
  };

  const redirectToCommunities = () => {
    window.location.href = "/communities";
  };

  const redirectToDepartmentSociety = () => {
    window.location.href = "/department-society";
  };

  const redirectToProfessionalSociety = () => {
    window.location.href = "/professional-society";
  };

  const userData = () => {
    const getUser = JSON.parse(localStorage.getItem("user"));
    if (getUser?.user_name) {
      setLoggedInUser(getUser);
    } else {
      setLoggedInUser(null);
    }
  };

  useEffect(() => {
    userData();
  }, []);

  // Get time difference from now
  const getTimeDifference = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHrs / 24);

    if (diffMins < 60) {
      return `${diffMins}min ago`;
    } else if (diffHrs < 24) {
      return `${diffHrs}hr ago`;
    } else {
      return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
    }
  };

  useEffect(() => {
    if (availableCategories.length > 0 && !activeCategory) {
      setActiveCategory(availableCategories[0]);
    }
  }, [availableCategories]);

  const getPublicNotifications = async () => {
    try {
      const payload = {
        role_id: [8],
      };
      const response = await apiClient.post("get-push-notifications/", payload);
      const data = response.data;

      // Filter notifications with category "public"
      const publicNotifs = data.filter(
        (notification) => notification.roles[0] === 8
      );

      setPublicNotifications(publicNotifs);

      // Extract unique categories
      const uniqueCategories = [
        ...new Set(publicNotifs.map((n) => n.category)),
      ];
      setAvailableCategories(uniqueCategories);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  const getNewsAndViews = async () => {
    try {
      const response = await apiClient.get("news-and-views/active/");
      const data = response.data;

      setNewsAndViews(data);
    } catch (error) {
      console.error("Error fetching news and views:", error);
    }
  };

  const getFeatureEvent = async () => {
    try {
      const response = await apiClient.get("feature-event/active/");
      const data = response.data;

      setFeatureEvents(data);
    } catch (error) {
      console.error("Error fetching feature events:", error);
    }
  };

  // Replace the getCalenderEvent function with this implementation that uses your actual API response format
  const getCalenderEvent = async (month = new Date().getMonth() + 1) => {
    try {
      const response = await apiClient.get(
        `/api/events/monthly-approved-events/?month=${month}`
      );

      // Store the raw calendar events data as received from the API
      setCalendarEvents(response.data);

      // Process events for the events state (used elsewhere in the component)
      const allEvents = [];
      Object.keys(response.data).forEach((date) => {
        response.data[date].forEach((event) => {
          allEvents.push({
            id: `${event.entity_id}-${event.event_name}-${date}`,
            date: date,
            title: event.event_name,
            time: `${new Date(
              event.start_date
            ).toLocaleDateString()} - ${new Date(
              event.end_date
            ).toLocaleDateString()}`,
            price: "Free",
            ticketsLeft: 50,
            attendees: [],
            color:
              entityTypeColors[event.entity_type_name] ||
              entityTypeColors.DEFAULT,
            entity_type: event.entity_type_name,
            activity_type: event.activity_type,
            start_date: event.start_date,
            end_date: event.end_date,
            entity_id: event.entity_id,
            organizer: (event.registration_name && !["CLUB", "COMMUNITY", "DEPARTMENT SOCIETY", "PROFESSIONAL SOCIETY"].includes(event.registration_name)) ? event.registration_name : (event.registeration_name && !["CLUB", "COMMUNITY", "DEPARTMENT SOCIETY", "PROFESSIONAL SOCIETY"].includes(event.registeration_name)) ? event.registeration_name : event.entity_type_name || event.entity_name || 'Campus Entity',
            registration_link: event.registration_link || event.registration_url || null,
          });
        });
      });

      setEvents(allEvents);
    } catch (error) {
      console.error("Error fetching calendar events:", error);
    }
  };

  // Call this function in useEffect
  useEffect(() => {
    getPublicNotifications();
    getNewsAndViews();
    getFeatureEvent();
    getCalenderEvent();
  }, []);

  // Update the auto-scrolling logic to use feature events
  useEffect(() => {
    if (!isHovering) {
      announcementTimerRef.current = setInterval(() => {
        const totalItems =
          featureEvents.length > 0
            ? featureEvents.length
            : announcements.length;
        if (totalItems > 0) {
          setCurrentAnnouncementIndex(
            (prevIndex) => (prevIndex + 1) % totalItems
          );
        }
      }, 20000); // Changed from 5000 to 20000 (20 seconds)
    }

    return () => {
      if (announcementTimerRef.current) {
        clearInterval(announcementTimerRef.current);
      }
    };
  }, [isHovering, featureEvents.length, announcements.length]);

  // Update the auto-scrolling logic for the announcement carousel
  useEffect(() => {
    if (!isHovering) {
      announcementTimerRef.current = setInterval(() => {
        const totalItems = announcements.length;
        if (totalItems > 0) {
          setCurrentAnnouncementIndex(
            (prevIndex) => (prevIndex + 1) % totalItems
          );
        }
      }, 5000);
    }

    return () => {
      if (announcementTimerRef.current) {
        clearInterval(announcementTimerRef.current);
      }
    };
  }, [isHovering, announcements.length]);

  // Update the auto-scrolling logic for the news carousel
  useEffect(() => {
    if (!isHovering) {
      newsTimerRef.current = setInterval(() => {
        const totalItems =
          newsAndViews.length > 0 ? newsAndViews.length : newsItems.length;
        if (totalItems > 0) {
          setCurrentNewsIndex((prevIndex) => (prevIndex + 1) % totalItems);
        }
      }, 5000);
    }

    return () => {
      if (newsTimerRef.current) {
        clearInterval(newsTimerRef.current);
      }
    };
  }, [isHovering, newsAndViews.length, newsItems.length]);

  const renderCalendarDays = () => {
    return calendarDays.map((day, index) => {
      const filteredDayEvents = day.events.filter(
        (event) =>
          calendarCategoryFilter === "ALL" ||
          event.entity_type === calendarCategoryFilter
      );

      // Get the color of the first event to use as a highlight
      const highlightColor = filteredDayEvents.length > 0 ? filteredDayEvents[0].color : null;

      return (
        <div
          key={index}
          className={`${styles.calendarDay} ${!day.current ? styles.otherMonth : ""} ${filteredDayEvents.length > 0 ? styles.highlightedDay : ""} ${activeTimelineDate === day.dateString ? styles.selectedDay : ""}`}
          style={{
            backgroundColor: filteredDayEvents.length > 0 ? `${highlightColor}15` : 'white',
            borderColor: filteredDayEvents.length > 0 ? highlightColor : '#f8fafc'
          }}
          onClick={() => {
            if (day.current) {
              handleDateClick(day);
              setActiveTimelineDate(day.dateString);
            }
          }}
        >
          <span className={styles.dayNumber}>{day.day}</span>
        </div>
      );
    });
  };

  return (
    <div
      className={
        loggedInUser
          ? styles.dashboardContainerLoggedIn
          : "home-mockup-page"
      }
    >
      {!loggedInUser ? (
        <>

          {/* HERO SECTION */}
          <section className="hero" id="hero-section">
            <div className="hero-bg"></div>
            <div className="hero-overlay"></div>
            
            {/* Animated particles */}
            <div className="particles">
              <span className="particle" style={{ left: '10%', animationDelay: '0s', animationDuration: '6s' }}></span>
              <span className="particle" style={{ left: '25%', animationDelay: '2s', animationDuration: '8s' }}></span>
              <span className="particle" style={{ left: '45%', animationDelay: '1s', animationDuration: '7s' }}></span>
              <span className="particle" style={{ left: '60%', animationDelay: '4s', animationDuration: '9s' }}></span>
              <span className="particle" style={{ left: '75%', animationDelay: '3s', animationDuration: '5s' }}></span>
              <span className="particle" style={{ left: '90%', animationDelay: '5s', animationDuration: '8s' }}></span>
            </div>

            <div className="hero-content">
              <div className="hero-badge" id="hero-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '14px', height: '14px' }}>
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                <span>CHANDIGARH UNIVERSITY STUDENT INTRANET</span>
              </div>
              <h1 className="hero-title">
                <span className="word-explore">Explore.</span><br />
                <span className="word-engage">Engage.</span> <span className="word-excel">Excel.</span>
              </h1>
              <p className="hero-subtitle">
                Welcome to the official student activities portal. Discover <strong>{entityCounts.club || 37} Clubs</strong>, <strong>{entityCounts.community || 5} Communities</strong>, <strong>{entityCounts.departmentSociety || 10} Department Societies</strong>, and <strong>{entityCounts.professionalSociety || 30} Professional Societies</strong>.
              </p>
              <div className="hero-buttons">
                <button className="btn btn-red btn-lg" onClick={redirectToClubs} id="explore-clubs-btn">
                  Explore Clubs <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '16px', height: '16px' }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
                <button className="btn btn-white-ghost btn-lg" onClick={() => navigate("/why-join-us")} id="why-join-btn">
                  Why Join Us
                </button>
              </div>
            </div>

            {/* Hero Stats Ticker */}
            <div className="hero-stats-bar" id="stats-section">
              <div className="stat-item" id="stat-clubs" onClick={redirectToClubs} style={{ cursor: "pointer" }}>
                <span className="stat-num"><AnimatedCounter end={entityCounts.club || 37} /></span>
                <span className="stat-label">Clubs</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item" id="stat-communities" onClick={redirectToCommunities} style={{ cursor: "pointer" }}>
                <span className="stat-num"><AnimatedCounter end={entityCounts.community || 5} /></span>
                <span className="stat-label">Communities</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item" id="stat-departments" onClick={() => navigate("/department-society")} style={{ cursor: "pointer" }}>
                <span className="stat-num"><AnimatedCounter end={entityCounts.departmentSociety || 10} /></span>
                <span className="stat-label">Departments</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item" id="stat-societies" onClick={redirectToProfessionalSociety} style={{ cursor: "pointer" }}>
                <span className="stat-num"><AnimatedCounter end={entityCounts.professionalSociety || 30} /></span>
                <span className="stat-label">Societies</span>
              </div>
            </div>
          </section>

          {/* WHY JOIN US SECTION */}
          <section className="features-section" id="features-section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Features</span>
                <h2 className="section-title">Designed for Student Success</h2>
                <p className="section-sub">Get involved in campus activities, develop core skills, and build lifelong networks.</p>
              </div>

              <div className="features-grid">
                <div className="feature-card" id="feature-1">
                  <div className="feature-icon red">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '26px', height: '26px' }}><circle cx="12" cy="12" r="10"></circle><path d="M12 8l4 4-4 4M8 12h8"/></svg>
                  </div>
                  <h3>Leadership Roles</h3>
                  <p>Step up as student coordinator, lead major events, manage budgets, and build your management credentials.</p>
                </div>

                <div className="feature-card" id="feature-2">
                  <div className="feature-icon blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '26px', height: '26px' }}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                  </div>
                  <h3>Vibrant Community</h3>
                  <p>Meet students from different academic branches, share startup ideas, and collaborate on tech projects.</p>
                </div>

                <div className="feature-card" id="feature-3">
                  <div className="feature-icon red">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '26px', height: '26px' }}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </div>
                  <h3>Verified Certificates</h3>
                  <p>Earn official recognition and university credit certificates for your active participation in approved events.</p>
                </div>
              </div>
            </div>
          </section>

          {/* EVENTS SECTION */}
          <section className="events-section" id="events-section">
            <div className="container">
              <div className="section-header light">
                <span className="section-tag tag-white">Events</span>
                <h2 className="section-title">Happening on Campus</h2>
                <p className="section-sub">Don't miss out on tech competitions, hackathons, guest lectures, and cultural events.</p>
              </div>

              {/* Category tabs */}
              <div className="filter-tabs" id="event-tabs">
                {/* {[
                  { id: "all", label: "ALL EVENTS" },
                  { id: "club", label: "CLUBS" },
                  { id: "community", label: "COMMUNITIES" },
                  { id: "professional", label: "PROFESSIONAL SOCIETIES" },
                  { id: "fest", label: "FESTS" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    className={`filter-tab ${guestEventFilter === tab.id ? "active" : ""}`}
                    onClick={() => setGuestEventFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))} */}
              </div>

              <div className="events-grid" id="events-grid">
                {displayedGuestEvents.map((event, index) => {
                  const dateObj = getEventDateObj(event.date || event.start_date);
                  const cardBg = (event.image || event.banner)
                    ? `linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.85)), url(${event.image || event.banner}) center/cover`
                    : gradients[index % gradients.length];
                  
                  return (
                    <div className="event-card" key={event.id || index}>
                      <div className="event-banner" style={{ background: cardBg }}>
                        <div className="event-cat-badge">{event.entity_type}</div>
                        <div className="event-date-badge">
                          <span className="eday">{dateObj.day}</span>
                          <span className="emon">{dateObj.month}</span>
                        </div>
                        <div className="event-title-overlay">{event.title}</div>
                      </div>
                      <div className="event-body">
                        <p>{event.description || "Join us for this exciting event!"}</p>
                        <div className="event-meta">
                          <span>🕒 {event.time || "See details"}</span>
                          <span>📍 {event.location || "In Campus"}</span>
                        </div>
                        <a
                          href="#"
                          className="event-link"
                          onClick={(e) => {
                            e.preventDefault();
                            if (event.id && !event.id.toString().startsWith("fest-") && !event.id.toString().startsWith("club-") && !event.id.toString().startsWith("community-") && !event.id.toString().startsWith("professional-")) {
                              handleRegister(event);
                            } else {
                              Swal.fire({
                                icon: "info",
                                title: event.title,
                                text: `${event.description}\n\nOrganizer: ${event.organizer}\n\nTime: ${event.time}`,
                                confirmButtonText: "Close"
                              });
                            }
                          }}
                        >
                          Register Now →
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* CLUBS SECTION */}
          <section className="clubs-section" id="clubs-section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Clubs Directory</span>
                <h2 className="section-title">Explore by Domain</h2>
                <p className="section-sub">Find clubs that align with your interests. From competitive programming to drama groups.</p>
              </div>

              <div className="clubs-grid" id="clubs-grid">
                {filteredGuestClubs.map((club) => (
                  <div className="club-card" key={club.id}>
                    <div className="feature-icon" style={{ background: club.bg, color: 'white' }}>
                      {club.icon}
                    </div>
                    <h4>{club.name}</h4>
                    <p>{club.desc}</p>
                  </div>
                ))}
              </div>

              <div style={{ textAlign: 'center' }}>
                <button
                  className="btn btn-red btn-lg"
                  onClick={redirectToClubs}
                  id="view-all-clubs-btn"
                >
                  View All Clubs
                </button>
              </div>
            </div>
          </section>

          {/* ACHIEVEMENTS & NEWS SECTION */}
          <section className="achievements-section" id="achievements-section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Highlights</span>
                <h2 className="section-title">Campus Buzz &amp; Glory</h2>
                <p className="section-sub">From National Podiums to International Stages — Our Students Lead the Way.</p>
              </div>

              <div className="tabs-wrapper" id="achievements-tabs">
                <div className="tab-buttons">
                  <button
                    className={`tab-btn ${guestAchievementTab === "achievements" ? "active" : ""}`}
                    onClick={() => setGuestAchievementTab("achievements")}
                  >
                    🏆 Student Achievements
                  </button>
                  <button
                    className={`tab-btn ${guestAchievementTab === "news" ? "active" : ""}`}
                    onClick={() => setGuestAchievementTab("news")}
                  >
                    📰 News &amp; Views
                  </button>
                </div>

                <div className="tab-content-area">
                  {guestAchievementTab === "achievements" ? (
                    <div className="achievement-cards">
                      {(achievements.length > 0 ? achievements : [
                        {
                          title: "Gold Medal at IndiaSkills Mechatronics",
                          description: "Recognizing the outstanding achievement of Rahul Sharma, representing Andhra Pradesh, who secured the Gold Medal with excellence in automation, robotics, and industrial control systems.",
                          tag: "IndiaSkills 2026",
                          color: "linear-gradient(135deg, #1565C0 0%, #4fc3f7 100%)",
                          medal: "🥇", num: "1", subtitle: "CU TALENT SETS", label: "A NATIONAL BENCHMARK"
                        },
                        {
                          title: "Runner-up at Smart India Hackathon",
                          description: "Team Nexus from CU secured 2nd place at SIH 2026 with their AI-powered crop disease detection system, impressing judges from the Ministry of Agriculture.",
                          tag: "SIH 2026",
                          color: "linear-gradient(135deg, #C62828 0%, #ef9a9a 100%)",
                          medal: "🥈", num: "2", subtitle: "CU AT", label: "SMART INDIA HACKATHON"
                        }
                      ]).slice(0, 4).map((ach, idx) => {
                        const gradients = [
                          "linear-gradient(135deg, #1565C0 0%, #4fc3f7 100%)",
                          "linear-gradient(135deg, #C62828 0%, #ef9a9a 100%)",
                          "linear-gradient(135deg, #2e7d32 0%, #81c784 100%)",
                          "linear-gradient(135deg, #6a1b9a 0%, #ce93d8 100%)",
                        ];
                        const medals = ["🥇", "🥈", "🥉", "🏅"];
                        const nums = ["1", "2", "3", "4"];
                        const bgGradient = ach.color || gradients[idx % gradients.length];
                        const medal = ach.medal || medals[idx % medals.length];
                        const num = ach.num || nums[idx % nums.length];
                        const subtitle = ach.subtitle || "CU STUDENT";
                        const label = ach.label || (ach.title || "").toUpperCase().slice(0, 40);
                        const tag = ach.tag || "Achievement";
                        const hasImage = ach.image && ach.image !== "/placeholder.svg";
                        return (
                          <div className="achievement-card" key={idx}>
                            {/* Top panel: image if available, else gradient+medal */}
                            <div className="ach-img" style={hasImage ? {} : { background: bgGradient }}>
                              {hasImage ? (
                                <img
                                  src={ach.image}
                                  alt={ach.title}
                                  className="ach-cover-img"
                                />
                              ) : (
                                <>
                                  <div className="ach-medal">
                                    <span style={{ fontSize: '1.8rem' }}>{medal}</span>
                                    <span style={{
                                      position: 'absolute', top: '50%', left: '50%',
                                      transform: 'translate(-50%, -50%)',
                                      fontSize: '0.65rem', fontWeight: '900',
                                      color: '#fff', lineHeight: 1
                                    }}>{num}</span>
                                  </div>
                                  <div className="ach-label">
                                    {subtitle}
                                    <strong>{label}</strong>
                                  </div>
                                </>
                              )}
                            </div>
                            <div className="ach-body">
                              <span className="ach-tag">{tag}</span>
                              <h4>{ach.title}</h4>
                              <p>{ach.description}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="achievement-cards">
                      {(newsAndViews.length > 0 ? newsAndViews : newsItems).slice(0, 4).map((news, idx) => {
                        const gradients = [
                          "linear-gradient(135deg, #0d47a1 0%, #42a5f5 100%)",
                          "linear-gradient(135deg, #1b5e20 0%, #66bb6a 100%)",
                          "linear-gradient(135deg, #4a148c 0%, #ab47bc 100%)",
                          "linear-gradient(135deg, #e65100 0%, #ffb74d 100%)",
                        ];
                        const icons = ["📰", "📣", "🔔", "📋"];
                        const bgGradient = gradients[idx % gradients.length];
                        const hasImage = news.image && news.image !== "/placeholder.svg";
                        return (
                          <div className="achievement-card" key={idx}>
                            <div className="ach-img" style={hasImage ? {} : { background: bgGradient }}>
                              {hasImage ? (
                                <img
                                  src={news.image}
                                  alt={news.title}
                                  className="ach-cover-img"
                                />
                              ) : (
                                <>
                                  <div className="ach-medal">
                                    <span style={{ fontSize: '2.2rem' }}>{icons[idx % icons.length]}</span>
                                  </div>
                                  <div className="ach-label">
                                    NEWS &amp; VIEWS
                                    <strong>{(news.title || "").toUpperCase().slice(0, 35)}</strong>
                                  </div>
                                </>
                              )}
                            </div>
                            <div className="ach-body">
                              <span className="ach-tag" style={{ background: '#e3f2fd', color: '#1565c0' }}>📰 News &amp; Views</span>
                              <h4>{news.title}</h4>
                              <p>{news.description || news.content}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* LOGIN SECTION */}
          <section className="login-section" id="login-section">
            <div className="login-wrapper">
              {/* Left Side: Form */}
              <div className="login-form-side">
                <div className="login-form-inner">
                  <div className="login-logo">
                    <img
                      src="/chandigarh-university-cu-logo-png_seeklogo-432515.png"
                      alt="CU Logo"
                    />
                    <span>CU Intranet</span>
                  </div>
                  <h3 className="login-title">Welcome Back</h3>
                  <p className="login-sub">Sign in to access your dashboard, clubs, and events.</p>
                  
                  <form className="login-form" onSubmit={handleGuestLoginSubmit} id="login-form">
                    <div className="form-group" id="email-group">
                      <label htmlFor="email-input">University Email</label>
                      <div className="input-wrap">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '16px', height: '16px' }}>
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                          <polyline points="22,6 12,12 2,6"/>
                        </svg>
                        <input
                          type="email"
                          id="email-input"
                          name="email"
                          placeholder="you@cumail.in"
                          required
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-group" id="password-group">
                      <label htmlFor="password-input">Password</label>
                      <div className="input-wrap">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '16px', height: '16px' }}>
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                        </svg>
                        <input
                          type="password"
                          id="password-input"
                          name="password"
                          placeholder="••••••••"
                          required
                          value={guestPassword}
                          onChange={(e) => setGuestPassword(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-footer-row">
                      
                    </div>

                    <button type="submit" className="btn btn-red btn-block btn-lg" id="submit-login-btn" disabled={guestLoginLoading}>
                      {guestLoginLoading ? "Signing in..." : "Sign In"}
                    </button>
                  </form>
                </div>
              </div>

              {/* Right Side: Promo/Visual */}
              <div className="login-promo-side">
                <div className="promo-content">
                  <h2>Welcome to <br /><span>CU-Intranet</span></h2>
                  <p>Your gateway to a connected campus experience.</p>
                  <ul className="promo-features">
                    <li><span className="featico">✦</span> Personalized Dashboard</li>
                    <li><span className="featico">✦</span> Seamless Communication</li>
                    <li><span className="featico">✦</span> Real-time Event Updates</li>
                    <li><span className="featico">✦</span> Club & Society Management</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="footer" id="footer">
            <div className="container footer-inner">

              {/* Brand Column */}
              <div className="footer-brand">
                <img
                  src="/chandigarh-university-cu-logo-png_seeklogo-432515.png"
                  alt="CU Logo"
                  className="footer-logo"
                />
                <p className="footer-brand-name">Chandigarh University</p>
                <p className="footer-brand-desc">Empowering students to explore, learn, and grow through vibrant club activities and events.</p>
              </div>

              {/* Quick Links Column */}
              <div className="footer-col">
                <h5>Quick Links</h5>
                <ul>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToClubs(); }}>Clubs</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToCommunities(); }}>Communities</a></li>
                  <li><a href="#" onClick={(e) => { e.preventDefault(); redirectToProfessionalSociety(); }}>Societies</a></li>
                  <li><a href="/join-now" onClick={(e) => { e.preventDefault(); navigate("/join-now"); }}>Join Now</a></li>
                  <li><a href="/join-now" onClick={(e) => { e.preventDefault(); navigate("/join-now"); }}>Register Now</a></li>
                </ul>
              </div>

              {/* Resources Column */}
              <div className="footer-col">
                <h5>Resources</h5>
                <ul>
                  <li><a href="/sop">SOP Portal</a></li>
                  <li><a href="#" onClick={(e) => e.preventDefault()}>Academic Calendar</a></li>
                  <li><a href="#" onClick={(e) => e.preventDefault()}>Student Handbook</a></li>
                  <li><a href="#" onClick={(e) => e.preventDefault()}>Grievance Portal</a></li>
                </ul>
              </div>

              {/* Connect With Us Column */}
              <div className="footer-col">
                <h5>Connect With Us</h5>
                <div className="social-links">
                  <a
                    href="https://www.linkedin.com/company/academics-cu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn linkedin"
                    title="LinkedIn"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/daa_chandigarhuniversity"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn instagram"
                    title="Instagram"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                    </svg>
                  </a>
                </div>
                <p className="footer-contact">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '14px', height: '14px', marginRight: '6px', verticalAlign: 'middle' }}>
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,12 2,6"/>
                  </svg>
                  cocurr.clubs@cumail.in
                </p>
              </div>
            </div>

            <div className="container footer-bottom">
              <p>&copy; {new Date().getFullYear()} Chandigarh University. All rights reserved.</p>
              <div className="footer-legal">
                <a href="/privacy">Privacy Policy</a>
                <a href="/terms">Terms of Service</a>
              </div>
            </div>
          </footer>
        </>
      ) : (
        <>
          <div className={styles.personalizedSection}>
            <div className={styles.welcomeBanner}>
              <div className={styles.welcomeText}>
                <h1 className={styles.welcomeHeader}>
                  Welcome back, {loggedInUser.user_name || "Student"}! 👋
                </h1>
                <p className={styles.welcomeSubtitle}>Here's what's happening in your campus life today.</p>
              </div>
              <div className={styles.userProfileSummary}>
              </div>
            </div>
          </div>

          {/* Main Content Flow */}
          <div className={styles.mainContent}>

            {/* Feature Events */}
            <div className={styles.sectionWrapper}>
              <div className={styles.announcementSection}>
                <div className={styles.sectionHeader}>
                  <h2>Events</h2>
                  <div className={styles.carouselControls}>
                    <button
                      className={styles.carouselNavBtn}
                      onClick={() => setCurrentFeatureEventIndex(prev => prev === 0 ? (featureEvents.length > 0 ? featureEvents.length : announcements.length) - 1 : prev - 1)}
                      aria-label="Previous"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <div className={styles.carouselIndicators}>
                      {(featureEvents.length > 0 ? featureEvents : announcements).map(
                        (_, index) => (
                          <span
                            key={index}
                            className={`${styles.indicator} ${currentFeatureEventIndex === index
                              ? styles.activeIndicator
                              : ""
                              }`}
                            onClick={() => setCurrentFeatureEventIndex(index)}
                          ></span>
                        )
                      )}
                    </div>
                    <button
                      className={styles.carouselNavBtn}
                      onClick={() => setCurrentFeatureEventIndex(prev => (prev + 1) % (featureEvents.length > 0 ? featureEvents.length : announcements.length))}
                      aria-label="Next"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>

                <div className={styles.linkedInCarousel}>
                  <div
                    className={styles.linkedInSlides}
                    style={{ transform: `translateX(-${currentFeatureEventIndex * 100}%)` }}
                  >
                    {(featureEvents.length > 0 ? featureEvents : announcements).map(
                      (event, index) => (
                        <div key={index} className={styles.linkedInCard}>
                          <div className={styles.linkedInImageContainer}>
                            <img
                              src={event.image || event.banner || DadaBhai}
                              alt={event.title}
                              className={styles.linkedInImage}
                            />
                            <div className={styles.imageOverlay}></div>
                            <span className={styles.categoryTag}>Event</span>
                          </div>
                          <div className={styles.linkedInContent}>
                            <div className={styles.linkedInHeader}>
                              <h3 className={styles.linkedInTitle}>{event.title}</h3>
                              <span className={styles.linkedInDate}>{event.date || "Coming Soon"}</span>
                            </div>
                            <p className={styles.linkedInDescription}>
                              {event.description || event.content || "Join us for this exciting event!"}
                            </p>
                            <div className={styles.announcementFooter} style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

              </div>
            </div>

            {/* Expanded Campus Calendar Section */}
            <div className={styles.sectionWrapper}>
              <div className={styles.premiumCalendarSection}>
                <div className={styles.sectionHeader}>
                  <div className={styles.headerInfo}>
                    <h2 className={styles.premiumTitle}>Calendar</h2>
                    <p className={styles.premiumSubtitle}>Stay updated with Co-Curricularevents across campus</p>
                  </div>

                  {/* Category Filters */}
                  <div className={styles.categoryFilters}>
                    {["ALL", "CLUB", "COMMUNITY", "PROFESSIONAL SOCIETY"].map((cat) => (
                      <button
                        key={cat}
                        className={`${styles.categoryTab} ${calendarCategoryFilter === cat ? styles.activeCategoryTab : ""}`}
                        onClick={() => setCalendarCategoryFilter(cat)}
                      >
                        {cat.replace("_", " ")}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.calendarLayout}>
                  {/* Panel 1: Interactive Grid */}
                  <div className={styles.calendarPanel}>
                    <div className={styles.calendarGridHeader}>
                      <div className={styles.monthNavigator}>
                        <button onClick={handlePrevMonth} className={styles.navIconBtn}><ChevronLeft size={20} /></button>
                        <span className={styles.currentMonthDisplay}>{currentMonth} {currentYear}</span>
                        <button onClick={handleNextMonth} className={styles.navIconBtn}><ChevronRight size={20} /></button>
                      </div>
                    </div>
                    <div className={styles.calendarMainGrid}>
                      {["S", "M", "T", "W", "T", "F", "S"].map((day, idx) => (
                        <div key={`header-${day}-${idx}`} className={styles.dayNameLabel}>{day}</div>
                      ))}
                      {renderCalendarDays()}
                    </div>
                  </div>

                  {/* Panel 2: Scrollable Timeline */}
                  <div className={styles.timelinePanel}>
                    <h3 className={styles.panelTitle}>Monthly Timeline</h3>
                    <div className={styles.timelineList}>
                      {monthlyEvents.length > 0 ? (
                        monthlyEvents.map((event, index) => (
                          <div
                            key={index}
                            className={`${styles.timelineItem} ${activeTimelineDate === event.date ? styles.activeTimelineItem : ""}`}
                            onClick={() => setActiveTimelineDate(event.date)}
                          >
                            <div className={styles.timelineMarker}>
                              <div className={styles.markerDot} style={{ backgroundColor: event.color }}></div>
                              <div className={styles.markerLine}></div>
                            </div>
                            <div className={styles.timelineContent}>
                              <span className={styles.timelineDate}>{new Date(event.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</span>
                              <h4 className={styles.timelineEventTitle}>{event.title}</h4>
                              <span className={styles.timelineOrganizer}>{event.organizer}</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className={styles.emptyTimeline}>
                          <Calendar size={40} strokeWidth={1} />
                          <p>No {calendarCategoryFilter.toLowerCase()} events this month</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Panel 3: Event Preview */}
                  <div className={styles.previewPanel}>
                    <h3 className={styles.panelTitle}>Selected Date</h3>
                    <div className={styles.previewContent}>
                      {selectedDayEvents.length > 0 ? (
                        <div className={styles.previewStack}>
                          {selectedDayEvents.map((event, idx) => (
                            <div key={idx} className={styles.previewCard} style={{ borderLeft: `4px solid ${event.color}` }}>
                              <div className={styles.previewHeader}>
                                <span className={styles.previewType} style={{ color: event.color }}>{event.entity_type}</span>
                                <span className={styles.previewTime}><Clock size={14} /> {event.time.split(' - ')[0]}</span>
                              </div>
                              <h4 className={styles.previewTitle}>{event.title}</h4>
                              <p className={styles.previewOrganizer}>{event.organizer}</p>
                              <div className={styles.previewFooter}>
                                <span className={styles.previewLocation}><MapPin size={14} /> {event.location || 'In Campus'}</span>
                                <div className={styles.previewActions}>
                                  <button className={styles.previewActionBtn} onClick={() => handleCardClick(event)}>Details</button>
                                  <button className={styles.premiumRegisterBtn} onClick={() => handleRegister(event)}>Register</button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className={styles.noEventsPreview}>
                          <div className={styles.emptyCircle}>
                            <Info size={32} />
                          </div>
                          <p>Select a marked date to view and Register for event</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Combined Highlights Section: Achievements & News */}
            <div className={styles.sectionWrapper}>
              <div className={styles.newsSection}>
                <div className={styles.sectionHeader}>
                  <div className={styles.highlightTabs}>
                    <button
                      className={`${styles.highlightTab} ${activeHighlightTab === 'achievements' ? styles.activeHighlightTab : ''}`}
                      onClick={() => setActiveHighlightTab('achievements')}
                    >
                      Student Achievements
                    </button>
                    <button
                      className={`${styles.highlightTab} ${activeHighlightTab === 'news' ? styles.activeHighlightTab : ''}`}
                      onClick={() => setActiveHighlightTab('news')}
                    >
                      News & Views
                    </button>
                  </div>

                  <div className={styles.carouselControls}>
                    <button
                      className={styles.carouselNavBtn}
                      onClick={() => {
                        if (activeHighlightTab === 'achievements') {
                          setCurrentAchievementIndex(prev => prev === 0 ? achievements.length - 1 : prev - 1);
                        } else {
                          setCurrentNewsIndex(prev => prev === 0 ? linkedInPosts.length - 1 : prev - 1);
                        }
                      }}
                      aria-label="Previous"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <div className={styles.carouselIndicators}>
                      {(activeHighlightTab === 'achievements' ? achievements : linkedInPosts).map((_, index) => (
                        <span
                          key={index}
                          className={`${styles.indicator} ${(activeHighlightTab === 'achievements' ? currentAchievementIndex : currentNewsIndex) === index ? styles.activeIndicator : ''}`}
                          onClick={() => activeHighlightTab === 'achievements' ? setCurrentAchievementIndex(index) : setCurrentNewsIndex(index)}
                        ></span>
                      ))}
                    </div>
                    <button
                      className={styles.carouselNavBtn}
                      onClick={() => {
                        if (activeHighlightTab === 'achievements') {
                          setCurrentAchievementIndex(prev => (prev + 1) % achievements.length);
                        } else {
                          setCurrentNewsIndex(prev => (prev + 1) % linkedInPosts.length);
                        }
                      }}
                      aria-label="Next"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>

                <div className={styles.linkedInCarousel}>
                  {activeHighlightTab === 'achievements' ? (
                    <div className={styles.linkedInSlides} style={{ transform: `translateX(-${currentAchievementIndex * 100}%)` }}>
                      {achievements.map((achievement, index) => (
                        <div key={index} className={styles.linkedInCard}>
                          <div className={styles.linkedInImageContainer}>
                            <img src={achievement.image} alt={achievement.title} className={styles.linkedInImage} />
                            <div className={styles.achievementShine}></div>
                            <span className={styles.achievementBadge}>Achievement {achievement.icon}</span>
                          </div>
                          <div className={styles.linkedInContent}>
                            <div className={styles.linkedInHeader}>
                              <h3 className={styles.linkedInTitle}>{achievement.title}</h3>
                              <span className={styles.linkedInDate}>{achievement.date}</span>
                            </div>
                            <p className={styles.linkedInDescription}>{achievement.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className={styles.linkedInSlides} style={{ transform: `translateX(-${currentNewsIndex * 100}%)` }}>
                      {linkedInPosts.map((post, index) => (
                        <div key={index} className={styles.linkedInCard}>
                          <div className={styles.linkedInImageContainer}>
                            <img src={post.image} alt={post.title} className={styles.linkedInImage} />
                          </div>
                          <div className={styles.linkedInContent}>
                            <div className={styles.linkedInHeader}>
                              <h3 className={styles.linkedInTitle}>{post.title}</h3>
                              <span className={styles.linkedInDate}>{post.date}</span>
                            </div>
                            <p className={styles.linkedInDescription}>{post.description}</p>
                            <div className={styles.linkedInFooter}>
                              <a
                                href={post.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.linkedInButton}
                              >
                                View on LinkedIn
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Footer */}
          <footer className={styles.footer}>
            <div className={styles.footerContent}>
              <div className={styles.footerSection}>
                <h3>Chandigarh University</h3>
                <p>Empowering students to explore, learn, and grow through vibrant club activities and events.</p>
              </div>

              <div className={styles.footerSection}>
                <h4>Quick Links</h4>
                <ul>
                  <li><a href="/clubs">Clubs</a></li>
                  <li><a href="/communities">Communities</a></li>
                  <li><a href="/societies">Socities</a></li>
                  <li><a href="/join-now">Join Now</a></li>
                  <li><a href="/register">Register Now</a></li>
                </ul>
              </div>

              <div className={styles.footerSection}>
                <h4>Resources</h4>
                <ul>
                  <li><a href="/sop">SOP Portal</a></li>
                </ul>
              </div>

              <div className={styles.footerSection}>
                <h4>Connect With Us</h4>
                <div className={styles.socialLinks}>
                  <a href="https://www.linkedin.com/company/academics-cu/" target="_blank" rel="noopener noreferrer">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.footerBottom}>
              <p>&copy; 2024 Chandigarh University. All rights reserved.</p>
              <div className={styles.footerBottomLinks}>
                <a href="/privacy">Privacy Policy</a>
                <a href="/terms">Terms of Service</a>
              </div>
            </div>
          </footer>
        </>
      )}

      {showCalendarModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.calendarModal}>
            <div className={styles.modalHeader}>
              <h2>
                {selectedDate
                  ? `Events for ${selectedDate.month} ${selectedDate.day}`
                  : `${currentMonth} ${currentYear} Calendar`}
              </h2>
              <button className={styles.closeButton} onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <div className={styles.modalContent}>
              <div className={styles.calendarModalGrid}>
                <div className={styles.calendarModalDays}>
                  {daysOfWeek.map((day) => (
                    <div key={day} className={styles.modalDayHeader}>
                      {day}
                    </div>
                  ))}

                  {calendarDays.map((day, index) => (
                    <div
                      key={index}
                      className={`${styles.modalCalendarDay} ${!day.current ? styles.modalOtherMonth : ""
                        }
                        ${day.events.length > 0 ? styles.modalHasEvents : ""}
                        ${selectedDate &&
                          selectedDate.day === day.day &&
                          selectedDate.month === day.month
                          ? styles.modalSelectedDay
                          : ""
                        }`}
                      onClick={() => setSelectedDate(day)}
                    >
                      <span className={styles.modalDayNumber}>{day.day}</span>
                      {day.events.length > 0 && (
                        <div className={styles.modalEventIndicators}>
                          {day.events.slice(0, 3).map((event, i) => (
                            <span
                              key={i}
                              className={styles.modalEventDot}
                              style={{ backgroundColor: event.color }}
                              title={event.entity_type}
                            ></span>
                          ))}
                          {day.events.length > 3 && (
                            <span className={styles.modalMoreEvents}>
                              +{day.events.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className={styles.eventsList}>
                  <h3 className={styles.eventsListTitle}>
                    {selectedDate
                      ? `Events on ${selectedDate.month} ${selectedDate.day}`
                      : "Select a date to view events"}
                  </h3>

                  {selectedDate && selectedDate.events.length > 0 ? (
                    selectedDate.events.map((event) => (
                      <div
                        key={event.id}
                        className={`${styles.eventItem} ${selectedEvent?.id === event.id
                          ? styles.selectedEvent
                          : ""
                          }`}
                        onClick={() => handleEventClick(event)}
                      >
                        <div className={styles.eventHeader}>
                          <h3 className={styles.eventTitle}>{event.title}</h3>
                          <p className={styles.modalEventOrganizer}>{event.organizer}</p>
                          <div className={styles.eventTime}>
                            <Clock size={14} />
                            <span>{event.time}</span>
                          </div>
                        </div>
                        <div className={styles.eventDetails}>
                          <div className={styles.eventType}>
                            <span
                              className={styles.eventTypeBadge}
                              style={{ backgroundColor: event.color }}
                            >
                              {event.entity_type}
                            </span>
                            <span className={styles.eventActivityType}>
                              {event.activity_type}
                            </span>
                          </div>
                        </div>
                        {selectedEvent?.id === event.id && (
                          <div className={styles.eventExpandedDetails}>
                            <div className={styles.eventDates}>
                              <div className={styles.eventDateItem}>
                                <span className={styles.eventDateLabel}>
                                  Start:
                                </span>
                                <span className={styles.eventDateValue}>
                                  {new Date(
                                    event.start_date
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                              <div className={styles.eventDateItem}>
                                <span className={styles.eventDateLabel}>
                                  End:
                                </span>
                                <span className={styles.eventDateValue}>
                                  {new Date(
                                    event.end_date
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                            </div>

                            <button
                              className={styles.modalRegisterBtn}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRegister(event);
                              }}
                            >
                              Register Now
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  ) : selectedDate ? (
                    <div className={styles.noEvents}>
                      <p>No events scheduled for this day.</p>
                    </div>
                  ) : (
                    <div className={styles.noDateSelected}>
                      <Calendar
                        size={48}
                        className={styles.calendarPlaceholderIcon}
                      />
                      <p>Select a date from the calendar to view events</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAnnouncementModal && selectedAnnouncement && (
        <div className={styles.modalOverlay}>
          <div className={styles.announcementModal}>
            <div className={styles.modalHeader}>
              <h2>{selectedAnnouncement.title}</h2>
              <button className={styles.closeButton} onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <div className={styles.announcementModalContent}>
              <div className={styles.announcementModalImageContainer}>
                <img
                  src={
                    selectedAnnouncement.banner || // featureEvents
                    selectedAnnouncement.image || // announcements
                    "/placeholder.svg"
                  }
                  alt={selectedAnnouncement.title}
                  className={styles.announcementModalImage}
                />
              </div>

              <div className={styles.announcementModalDetails}>
                <div className={styles.announcementModalInfo}>
                  {(selectedAnnouncement.date ||
                    selectedAnnouncement.messageTime) && (
                      <div className={styles.announcementModalInfoItem}>
                        <Calendar size={18} />
                        <span>
                          {selectedAnnouncement.date ||
                            new Date(
                              selectedAnnouncement.messageTime
                            ).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  {selectedAnnouncement.time && (
                    <div className={styles.announcementModalInfoItem}>
                      <Clock size={18} />
                      <span>{selectedAnnouncement.time}</span>
                    </div>
                  )}
                  {selectedAnnouncement.location && (
                    <div className={styles.announcementModalInfoItem}>
                      <MapPin size={18} />
                      <span>{selectedAnnouncement.location}</span>
                    </div>
                  )}
                </div>

                <div className={styles.announcementModalDescription}>
                  <h3>Description</h3>
                  <p>
                    {selectedAnnouncement.description ||
                      selectedAnnouncement.content}
                  </p>
                </div>

                <div className={styles.announcementModalFrom}>
                  <Info size={18} />
                  <span>{selectedAnnouncement.from || "Feature Event"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewDashboard;
