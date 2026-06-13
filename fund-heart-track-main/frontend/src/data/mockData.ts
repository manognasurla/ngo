export interface NGO {
  id: string;
  name: string;
  mission: string;
  location: string;
  contact: string;
  registrationId: string;
  logo: string;
  totalDonations: number;
  totalExpenses: number;
}

export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  ngoId: string;
  date: string;
  paymentMethod: string;
}

export interface Expense {
  id: string;
  ngoId: string;
  category: string;
  amount: number;
  description: string;
  date: string;
}

export const EXPENSE_CATEGORIES = [
  "Food & Nutrition",
  "Education",
  "Healthcare",
  "Administration",
  "Infrastructure",
  "Emergency Relief",
  "Community Development",
];

export const mockNGOs: NGO[] = [
  {
    id: "1",
    name: "Green Earth Foundation",
    mission: "Empowering communities through sustainable agriculture and clean water initiatives across rural regions.",
    location: "Nairobi, Kenya",
    contact: "info@greenearth.org",
    registrationId: "NGO-2019-4521",
    logo: "🌍",
    totalDonations: 125000,
    totalExpenses: 98000,
  },
  {
    id: "2",
    name: "Bright Futures Academy",
    mission: "Providing quality education and mentorship programs for underprivileged children worldwide.",
    location: "Mumbai, India",
    contact: "hello@brightfutures.org",
    registrationId: "NGO-2020-7832",
    logo: "📚",
    totalDonations: 89000,
    totalExpenses: 72000,
  },
  {
    id: "3",
    name: "Hope Medical Aid",
    mission: "Delivering essential healthcare services and medical supplies to conflict-affected regions.",
    location: "Geneva, Switzerland",
    contact: "support@hopemedical.org",
    registrationId: "NGO-2018-1245",
    logo: "🏥",
    totalDonations: 210000,
    totalExpenses: 185000,
  },
  {
    id: "4",
    name: "Ocean Guardians",
    mission: "Protecting marine ecosystems and promoting ocean conservation through community engagement.",
    location: "Sydney, Australia",
    contact: "team@oceanguardians.org",
    registrationId: "NGO-2021-9087",
    logo: "🌊",
    totalDonations: 67000,
    totalExpenses: 54000,
  },
  {
    id: "5",
    name: "Shelter for All",
    mission: "Building safe housing and providing disaster relief for displaced families around the globe.",
    location: "Manila, Philippines",
    contact: "info@shelterforall.org",
    registrationId: "NGO-2017-3456",
    logo: "🏠",
    totalDonations: 156000,
    totalExpenses: 132000,
  },
  {
    id: "6",
    name: "Feed the World",
    mission: "Fighting global hunger by distributing meals and teaching sustainable farming techniques.",
    location: "São Paulo, Brazil",
    contact: "hello@feedtheworld.org",
    registrationId: "NGO-2022-6789",
    logo: "🍽️",
    totalDonations: 94000,
    totalExpenses: 81000,
  },
];

export const mockDonations: Donation[] = [
  { id: "d1", donorName: "Alice Johnson", amount: 5000, ngoId: "1", date: "2025-12-15", paymentMethod: "Credit Card" },
  { id: "d2", donorName: "Bob Williams", amount: 2500, ngoId: "2", date: "2025-12-18", paymentMethod: "PayPal" },
  { id: "d3", donorName: "Carol Davis", amount: 10000, ngoId: "3", date: "2025-11-20", paymentMethod: "Bank Transfer" },
  { id: "d4", donorName: "David Brown", amount: 1500, ngoId: "1", date: "2026-01-05", paymentMethod: "Credit Card" },
  { id: "d5", donorName: "Eva Martinez", amount: 3000, ngoId: "4", date: "2026-01-10", paymentMethod: "PayPal" },
  { id: "d6", donorName: "Frank Wilson", amount: 7500, ngoId: "3", date: "2026-02-01", paymentMethod: "Bank Transfer" },
  { id: "d7", donorName: "Grace Lee", amount: 4000, ngoId: "5", date: "2026-02-14", paymentMethod: "Credit Card" },
  { id: "d8", donorName: "Henry Clark", amount: 2000, ngoId: "6", date: "2026-03-01", paymentMethod: "PayPal" },
  { id: "d9", donorName: "Ivy Rodriguez", amount: 6000, ngoId: "2", date: "2026-03-10", paymentMethod: "Bank Transfer" },
  { id: "d10", donorName: "Jack Thompson", amount: 8500, ngoId: "1", date: "2026-03-20", paymentMethod: "Credit Card" },
];

export const mockExpenses: Expense[] = [
  { id: "e1", ngoId: "1", category: "Food & Nutrition", amount: 15000, description: "Monthly food distribution program", date: "2025-12-01" },
  { id: "e2", ngoId: "1", category: "Administration", amount: 5000, description: "Office rent and utilities", date: "2025-12-15" },
  { id: "e3", ngoId: "2", category: "Education", amount: 20000, description: "School supplies and teacher salaries", date: "2026-01-01" },
  { id: "e4", ngoId: "3", category: "Healthcare", amount: 35000, description: "Medical equipment purchase", date: "2026-01-15" },
  { id: "e5", ngoId: "3", category: "Emergency Relief", amount: 25000, description: "Disaster relief supplies", date: "2026-02-01" },
  { id: "e6", ngoId: "4", category: "Community Development", amount: 12000, description: "Beach cleanup campaign", date: "2026-02-10" },
  { id: "e7", ngoId: "5", category: "Infrastructure", amount: 45000, description: "Housing construction materials", date: "2026-02-20" },
  { id: "e8", ngoId: "6", category: "Food & Nutrition", amount: 18000, description: "Meal preparation and distribution", date: "2026-03-01" },
  { id: "e9", ngoId: "2", category: "Education", amount: 8000, description: "Online learning platform", date: "2026-03-10" },
  { id: "e10", ngoId: "1", category: "Community Development", amount: 10000, description: "Clean water well project", date: "2026-03-15" },
];

export const monthlyData = [
  { month: "Oct", donations: 45000, expenses: 38000 },
  { month: "Nov", donations: 52000, expenses: 41000 },
  { month: "Dec", donations: 68000, expenses: 55000 },
  { month: "Jan", donations: 41000, expenses: 35000 },
  { month: "Feb", donations: 55000, expenses: 48000 },
  { month: "Mar", donations: 72000, expenses: 60000 },
];
