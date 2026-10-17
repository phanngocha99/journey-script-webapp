const navbarHomePageData = {
  about: {
    name: "About",
    dropChild: [],
  },
  journeys: {
    name: "Journeys Script",
    dropChild: ["Script your journeys", "Manage your journeys"],
  },
  wishes: {
    name: "Wishes Journeys",
    dropChild: [],
  },
  explore: {
    name: "Tips and Explore",
    dropChild: ["Share your tips", "Explore journeys"],
  },
  contact: {
    name: "Contact",
    dropChild: [],
  },
  language: {
    name: "Language",
    dropChild: ["Vietnamese", "English"],
  },
};

const cardPrepareOfHomePageData = {
  schedule: {
    icon: "CalendarCheck",
    cardIconTitle: "Schedule",
    cardContentTitle: "Schedule",
    cardContent:
      "Overview of daily activities, transportation, accommodation, and planned transit for a smooth trip",
  },
  budget: {
    icon: "CircleDollarSign",
    cardIconTitle: "Budget",
    cardContentTitle: "Budget",
    cardContent:
      "Estimated expenses for transportation, accommodation, food, attractions, shopping, and emergency funds",
  },
  luggage: {
    icon: "Luggage",
    cardIconTitle: "Luggage",
    cardContentTitle: "Luggage",
    cardContent:
      "Packed belongings required for the trip, such as clothing, toiletries, electronics, medications, travel documents, and personal items",
  },
  checklist: {
    icon: "ListChecks",
    cardIconTitle: "Checklist",
    cardContentTitle: "Checklist",
    cardContent:
      "Essential tasks and items to prepare before departure, including documents, bookings, payments, and travel essentials",
  },
  dashboard: {
    icon: "LayoutDashboard",
    cardIconTitle: "Dashboard",
    cardContentTitle: "Dashboard",
    cardContent:
      "A centralized dashboard designed to visualize travel activities, budget utilization",
  },
};

const exploreCategoriesData = [
  {
    id: "best",
    title: "Best",
    heroTitle: "Top this month",
    description: "Best offers this month",
    count: "32 Lists",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "city",
    title: "City",
    heroTitle: "City exploring",
    description: "Architecture, local cafes, museum routes and nightlife maps.",
    count: "45 Cities",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "budget",
    title: "Budget",
    heroTitle: "Budget exploring",
    description: "Backpacking tricks, budget stays, and affordable local eats.",
    count: "28 Guides",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cultural",
    title: "Cultural",
    heroTitle: "Cultural Trails",
    description: "Historic sites, traditions, art galleries, and local events.",
    count: "60 Routes",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
  },
];
export { navbarHomePageData, cardPrepareOfHomePageData, exploreCategoriesData };
