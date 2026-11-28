import type { FacultyMember } from "@/types";

/**
 * Placeholder faculty data.
 * Official instructor credentials and profiles will be populated from administrative records.
 */
export const MOCK_FACULTY: FacultyMember[] = [
  {
    id: "fac-001",
    name: "Senior Physics Faculty [Placeholder]",
    designation: "Head of Physics Department",
    subject: "Physics (Mechanics & Electrodynamics)",
    qualification: "M.Sc. Physics, Ex-Premier Coaching Mentor",
    experienceYears: 12,
    bio: "Passionate educator specializing in intuitive visualization of complex physical phenomena and problem-solving methodology.",
  },
  {
    id: "fac-002",
    name: "Senior Chemistry Faculty [Placeholder]",
    designation: "Head of Chemistry Department",
    subject: "Organic & Physical Chemistry",
    qualification: "Ph.D. Chemistry, CSIR NET Qualified",
    experienceYears: 10,
    bio: "Specialist in reaction mechanisms, chemical thermodynamics, and exam-oriented problem-solving frameworks.",
  },
  {
    id: "fac-003",
    name: "Senior Mathematics Faculty [Placeholder]",
    designation: "Head of Mathematics Department",
    subject: "Calculus, Algebra & Coordinate Geometry",
    qualification: "M.Tech / M.Sc. Mathematics",
    experienceYears: 14,
    bio: "Dedicated mentor known for breaking down abstract mathematical theories into structured, repeatable analytical steps.",
  },
  {
    id: "fac-004",
    name: "Senior Biology Faculty [Placeholder]",
    designation: "Head of Life Sciences",
    subject: "Botany & Zoology (NEET Specialist)",
    qualification: "M.Sc. Life Sciences, Gold Medalist",
    experienceYears: 9,
    bio: "Expert in NCERT botanical taxonomies, human physiology, and high-retention mnemonic techniques for NEET.",
  },
];
