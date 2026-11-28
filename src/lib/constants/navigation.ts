export interface NavItem {
  title: string;
  href: string;
  badge?: string;
  description?: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Courses", href: "/courses" },
];

export const MORE_NAV_ITEMS: NavItem[] = [
  { title: "Videos", href: "/#videos" },
  { title: "Faculty", href: "/faculty" },
  { title: "Results", href: "/results" },
  { title: "Gallery", href: "/gallery" },
  { title: "Contact", href: "/contact" },
];

export const PORTAL_NAV_ITEMS: NavItem[] = [
  // Student Portal temporarily hidden per request:
  // { title: "Student Portal", href: "/parent/dashboard", description: "Attendance, marks & fees" },
  { title: "Admin Login", href: "/login", description: "Faculty & administration" },
];

// Preserved for backward compatibility
export const PUBLIC_NAV_ITEMS: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about" },
  { title: "Courses", href: "/courses" },
  { title: "Videos", href: "/#videos" },
  { title: "Faculty", href: "/faculty" },
  { title: "Results", href: "/results" },
  { title: "Gallery", href: "/gallery" },
  { title: "Contact", href: "/contact" },
];

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { title: "Overview", href: "/dashboard" },
  { title: "Students", href: "/students" },
  { title: "Attendance", href: "/attendance" },
  { title: "Fee Management", href: "/fees" },
  { title: "Academics", href: "/academics" },
  { title: "Analytics", href: "/analytics" },
];

export const STUDENT_NAV_ITEMS: NavItem[] = [
  { title: "My Dashboard", href: "/parent/dashboard" },
  { title: "My Attendance", href: "/parent/dashboard#attendance" },
  { title: "Fee Records", href: "/parent/dashboard#fees" },
];
