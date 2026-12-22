export const roles = ["Candidate", "Recruiter", "Curator"] as const;
export const notice = {
  id: "warehouse-associate-j01",
  title: "Warehouse Associate",
  company: "Harbour Logistics",
  place: "Vashi",
  mode: "Walk-in",
  pay: "₹22,000 / month",
  date: "12 Jan 2027",
  time: "09:30",
  venue: "Hall B, Harbour Training Centre, Vashi",
  description:
    "Check inbound deliveries, label stock and help the dispatch team prepare orders.",
  requirement: "Class 12 · Freshers welcome",
  color: 0,
};
export type Job = typeof notice;
export const jobs: Job[] = [
  [
    "Accounts Assistant",
    "Ledger House",
    "Vashi",
    "Full-time",
    "₹25,000 / month",
    "Reconcile invoices and maintain the monthly sales ledger.",
    "BCom · Excel basics",
  ],
  [
    "Junior Java Developer",
    "Banyan Systems",
    "Airoli",
    "Hybrid",
    "₹4.5 lakh / year",
    "Build and test small APIs with the platform team.",
    "Java, SQL and Spring Boot",
  ],
  [
    "Customer Support Associate",
    "Coral Desk",
    "Nerul",
    "Walk-in",
    "₹23,000 / month",
    "Resolve order queries and document customer feedback.",
    "Hindi and English · Freshers welcome",
  ],
  [
    "Graphic Design Intern",
    "Paperkite Studio",
    "Belapur",
    "Internship",
    "₹15,000 / month",
    "Design campaign layouts and prepare print artwork.",
    "Portfolio of two design projects",
  ],
  [
    "Operations Trainee",
    "Anchor Works",
    "Vashi",
    "Full-time",
    "₹24,000 / month",
    "Track vendor shipments and prepare dispatch reports.",
    "Class 12 · Freshers welcome",
  ],
  [
    "Product Design Intern",
    "Fieldnote",
    "Airoli",
    "Internship",
    "₹18,000 / month",
    "Prototype accessible layouts and test them with the design team.",
    "Figma · Student projects accepted",
  ],
].map(([title, company, place, mode, pay, description, requirement], i) => ({
  title,
  company,
  place,
  mode,
  pay,
  description,
  requirement,
  id: title.toLowerCase().replaceAll(" ", "-") + "-s" + i,
  color: i + 1,
  date: mode === "Walk-in" ? "12 Jan 2027" : "18 Jan 2027",
  time: mode === "Walk-in" ? "10:00" : "",
  venue: mode === "Walk-in" ? "Coral Learning Hall, Nerul" : "",
}));

const entries = [
  [
    "Inventory Assistant",
    "Harbour Logistics",
    "Vashi",
    "Count inbound stock and reconcile bin records.",
  ],
  [
    "Dispatch Coordinator",
    "Harbour Logistics",
    "Vashi",
    "Check delivery manifests and coordinate drivers.",
  ],
  [
    "Accounts Assistant",
    "Meridian Services",
    "Nerul",
    "Maintain purchase records and prepare reconciliations.",
  ],
  [
    "Customer Support Associate",
    "Coral Desk",
    "Ghansoli",
    "Resolve customer queries by email.",
  ],
  [
    "Junior Java Developer",
    "Banyan Labs",
    "Airoli",
    "Write integration tests for Java services.",
  ],
  [
    "Front Desk Executive",
    "Lakeview Centre",
    "Seawoods",
    "Welcome visitors and manage reservations.",
  ],
  ["HR Intern", "Indigo Works", "Vashi", "Coordinate onboarding sessions."],
  [
    "Sales Coordinator",
    "Summit Traders",
    "Belapur",
    "Prepare quotations and follow up on orders.",
  ],
  [
    "Data Entry Assistant",
    "Meadow Records",
    "Kopar Khairane",
    "Review and enter customer records.",
  ],
  [
    "Graphic Design Intern",
    "Paperkite Design",
    "Nerul",
    "Illustrate educational workbooks.",
  ],
  [
    "Retail Associate",
    "Pine Stores",
    "Kharghar",
    "Support shoppers and manage shelves.",
  ],
  [
    "Billing Executive",
    "Crescent Services",
    "Panvel",
    "Prepare invoices and process refunds.",
  ],
  [
    "IT Support Trainee",
    "Willow Networks",
    "Airoli",
    "Help staff with device setup.",
  ],
  [
    "Operations Intern",
    "Anchor Services",
    "Belapur",
    "Prepare daily service reports.",
  ],
  [
    "Office Assistant",
    "Juniper Press",
    "Vashi",
    "Maintain the dispatch register.",
  ],
];
export const batchJobs = [
  notice,
  ...entries.map(([title, company, place, description], i): Job => ({
    ...notice,
    title,
    company,
    place,
    description,
    id:
      title.toLowerCase().replaceAll(" ", "-") +
      "-j" +
      String(i + 2).padStart(2, "0"),
    color: (i % 6) + 1,
    pay: "Undisclosed",
    ...(i < 2
      ? {}
      : {
          venue: "",
          time: "",
          date: "15 Jan 2027",
          mode: title.endsWith("Intern") ? "Internship" : "Full-time",
          requirement: "Freshers welcome",
        }),
  })),
];
export const internal = jobs[0];
export const inventory = batchJobs[1];
export const studio = [
  {
    ...internal,
    id: "billing-trainee-h01",
    title: "Billing Trainee",
    description: "Prepare sales invoices and reconcile daily receipts.",
  },
  {
    ...internal,
    id: "ledger-trainee-h02",
    title: "Ledger Trainee",
    company: "Quay Finance",
    place: "Nerul",
    description: "Maintain account records and reconcile invoices.",
  },
];
export const managed = [internal, ...studio];
export const catalog = [...jobs, ...batchJobs, ...studio];
export const revisions = [
  { ...jobs[1], pay: "₹5 lakh / year" },
  { ...jobs[2], time: "11:30" },
  { ...inventory, time: "11:00" },
];
export const byId = (id: string) => catalog.find((j) => j.id === id);
export const link = (j: Job) => "/jobs/" + j.id + "/";
