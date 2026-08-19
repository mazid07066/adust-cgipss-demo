export type LeadershipMember = {
  name: string;
  position: string;
  academicPosition: string;
  department: string;
  responsibility?: string;
  image: string;
};

export type Center = {
  slug: string;
  acronym: string;
  name: string;
  shortDescription: string;
  established: string;
  category: "Centre" | "Institute";
  status: "Active" | "Upcoming";
  logo: string;
  href: string;
  focusAreas: string[];
};

export const centers: Center[] = [
  {
    slug: "cgipss",
    acronym: "CGIPSS",
    name: "Center for Geospatial Intelligence, Planetary Science and Space Systems",
    shortDescription:
      "An interdisciplinary platform advancing research, technological innovation, training and academic collaboration in geospatial intelligence, planetary science and space systems.",
    established: "2026",
    category: "Centre",
    status: "Active",
    logo: "/images/cgipss/cgipss-logo.png",
    href: "/centers-institutes/cgipss",
    focusAreas: [
      "Geospatial Intelligence",
      "GeoAI",
      "Earth Observation",
      "Planetary Science",
      "Space Systems",
    ],
  },
];

export const cgipssLeadership: LeadershipMember[] = [
  {
    name: "Dr. Muhammad Rezaul Hoque Khan",
    position: "Director",
    academicPosition: "Professor and Chairman",
    department: "Department of Electrical and Electronic Engineering",
    responsibility: "Strategic and Scientific Leadership",
    image:
      "/images/cgipss/leadership/director-rezaul-hoque-khan.webp",
  },
  {
    name: "Dr. Md. Mosharraf Hossain",
    position: "Deputy Director",
    academicPosition: "Associate Professor and Chairman",
    department: "Department of Agribusiness",
    responsibility:
      "Scientific Quality Assurance and Ethical Standards",
    image:
      "/images/cgipss/leadership/deputy-mosharraf-hossain.webp",
  },
  {
    name: "Dr. Engr. Zaber Ahmed",
    position: "Deputy Director",
    academicPosition: "Associate Professor and Chairman",
    department: "Department of Civil Engineering",
    responsibility: "Operations and Outreach",
    image:
      "/images/cgipss/leadership/deputy-zaber-ahmed.webp",
  },
  {
    name: "Ms. Munny Das",
    position: "Deputy Director",
    academicPosition: "Associate Professor and Coordinator",
    department: "Department of Pharmacy",
    responsibility: "Training and Capacity Development",
    image:
      "/images/cgipss/leadership/deputy-munny-das.webp",
  },
  {
    name: "Mr. Mazid Ishtique Ahmed",
    position: "Deputy Director",
    academicPosition: "Assistant Professor",
    department:
      "Department of Electrical and Electronic Engineering; Chairman, Department of Robotics and Automation Engineering",
    responsibility: "Research and Technology",
    image:
      "/images/cgipss/leadership/deputy-mazid-ishtique-ahmed.webp",
  },
];

export const cgipssResearchAreas = [
  {
    number: "01",
    title: "Geospatial Intelligence",
    description:
      "Research involving geospatial data integration, spatial analytics, geographic information systems and intelligence-driven decision support.",
  },
  {
    number: "02",
    title: "Earth Observation & Remote Sensing",
    description:
      "Satellite and remotely sensed data for environmental monitoring, disaster studies, land assessment and evidence-based planning.",
  },
  {
    number: "03",
    title: "Geospatial Artificial Intelligence",
    description:
      "Artificial intelligence, machine learning and advanced computational approaches applied to spatial and Earth-observation datasets.",
  },
  {
    number: "04",
    title: "Planetary Science",
    description:
      "Scientific study and analysis of planetary environments, planetary datasets and interdisciplinary space-science problems.",
  },
  {
    number: "05",
    title: "Space Systems Engineering",
    description:
      "Research and capability development related to satellite technologies, small-satellite systems and associated engineering platforms.",
  },
  {
    number: "06",
    title: "Climate, Environment & Disaster Applications",
    description:
      "Application of geospatial and Earth-observation technologies for climate-related analysis, environmental assessment and disaster resilience.",
  },
];

export const cgipssPillars = [
  {
    number: "01",
    title: "Research & Technology",
    description:
      "Guides research and technological development in GeoAI, remote sensing, planetary science, Earth observation and space systems.",
  },
  {
    number: "02",
    title: "Scientific Quality Assurance & Ethical Standards",
    description:
      "Supports research quality, data integrity, ethical compliance and responsible applications of artificial intelligence and emerging technologies.",
  },
  {
    number: "03",
    title: "Operations & Outreach",
    description:
      "Coordinates laboratories, infrastructure, partnerships, external engagement and institutional communication.",
  },
  {
    number: "04",
    title: "Training & Capacity Development",
    description:
      "Develops short courses, certifications, student research engagement and academic capacity-building initiatives.",
  },
];
