import type { Industry } from "@/lib/content/types";

// The products seen from the buyer's industry. Each solution points at modules that already
// exist in a product, and each step at a scene in lib/scenes.ts; lib/content checks both.
// Written for owners and managers, not engineers: no technology names, no figures we can't
// back up.

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    tile: "db",
    summary: "Plan materials, keep production on schedule and buy from suppliers, all from one plan.",
    headline: "From the order book to the shop floor to the supplier, on one plan.",
    intro:
      "Brightseid helps manufacturers work out what to make and what to buy, keep the shop floor on schedule and buy from suppliers with every decision on record. When demand changes, planning, production and purchasing see it the same day.",
    audience: ["Manufacturers", "Contract manufacturers", "Planning and purchase teams"],
    challenges: [
      {
        title: "The plan is out of date by Monday",
        body: "Orders change every day, but the material plan lives in a spreadsheet that takes days to redo.",
      },
      {
        title: "Shortages show up on the line",
        body: "A missing part is found when the line stops, not when there was still time to order it.",
      },
      {
        title: "Buying runs on phone calls",
        body: "Quotes arrive by email and WhatsApp, approvals happen in corridors and invoices are checked by hand.",
      },
    ],
    steps: [
      {
        title: "Orders and forecasts in one place",
        body: "Customer orders and the sales forecast come together, so everyone plans from the same numbers.",
        scene: "demand-collect",
      },
      {
        title: "Every part worked out",
        body: "Each product is broken down into the parts it needs, set against the stock you already have.",
        scene: "mrp-explode",
      },
      {
        title: "A schedule the floor can keep",
        body: "Jobs are placed on machines and lines that have the time for them, so delivery dates are real.",
        scene: "cap-schedule",
      },
      {
        title: "Buying starts with a request",
        body: "What needs buying is raised as a request, approved by the right people and sent out for quotes.",
        scene: "request-create",
      },
      {
        title: "The best quote, on the record",
        body: "Quotes are compared like for like, and the reason for choosing the winner is saved with it.",
        scene: "compare-decide",
      },
      {
        title: "Invoices checked before they're paid",
        body: "Each invoice is matched against the order and the delivery. Only the ones that don't match need a person.",
        scene: "invoice-match",
      },
    ],
    solutions: [
      {
        id: "material-planning",
        name: "Material planning",
        summary: "Turn customer demand into exactly what to make and buy, and when.",
        points: [
          "A forecast built from your own order history",
          "Every product broken down into its parts",
          "Live stock across every store and warehouse",
          "A full re-plan whenever the orders change",
        ],
        product: "mrp",
        modules: ["demand-planning", "bills-of-materials", "inventory", "material-planning"],
      },
      {
        id: "production",
        name: "Production on the floor",
        summary: "A realistic schedule, jobs tracked as they run, and quality checked at every stage.",
        points: [
          "A schedule that fits each machine and line",
          "Work orders released and tracked on the floor",
          "Quality checks with failed batches held back",
          "Alerts when something slips",
        ],
        product: "mrp",
        modules: ["production-scheduling", "work-orders", "quality", "reports-alerts"],
      },
      {
        id: "purchasing",
        name: "Purchasing",
        summary: "From the first request to the purchase order, with every decision on record.",
        points: [
          "Requests raised in a minute, from any phone",
          "Sealed quotes from several vendors",
          "Every quote compared like for like",
          "Purchase orders made without retyping",
        ],
        product: "s2p",
        modules: ["purchase-requests", "approvals", "quotes", "quote-comparison", "purchase-orders"],
      },
      {
        id: "supplier-payments",
        name: "Paying suppliers right",
        summary: "Invoices checked against what was ordered and received, and spend you can see.",
        points: [
          "Invoices matched to the order and the delivery",
          "Only the mismatches need a person",
          "One trusted list of suppliers",
          "Spend by vendor, category and department",
        ],
        product: "s2p",
        modules: ["invoice-matching", "vendors", "spend-analytics"],
      },
    ],
    demoProduct: "mrp",
    services: ["product-engineering", "ai-systems"],
    faqs: [
      {
        q: "Do we need both planning and purchasing?",
        a: "No. Each works on its own. Start with the one that hurts most and add the other when you're ready.",
      },
      {
        q: "Can we start with only a few modules?",
        a: "Yes. Pick the modules you need first, and add more later without starting again.",
      },
      {
        q: "Can it work with the accounting software we already use?",
        a: "Usually, yes. We look at what you run today and connect the two as part of setting up.",
      },
      {
        q: "Who can change the plan or approve a purchase?",
        a: "You decide. Planners, buyers and managers each see and change only what their role allows, and every change is recorded.",
      },
    ],
  },
  {
    slug: "logistics",
    name: "Transport & logistics",
    tile: "queue",
    summary: "Bookings, trips, proof of delivery, billing and payments for transporters and fleet owners.",
    headline: "Every truck, trip and rupee, from the booking to the payment.",
    intro:
      "Brightseid helps transport companies and fleet owners plan trips, track every truck, collect proof of delivery on the driver's phone and bill the same day, with every payment approved before it goes out.",
    audience: ["Transport companies", "Fleet owners", "Transporters working for e-commerce and large shippers"],
    challenges: [
      {
        title: "Where is the truck?",
        body: "Finding out means calling the driver, and late trips only come to light when the customer calls.",
      },
      {
        title: "Billing waits on paperwork",
        body: "Invoices can't go out until the signed delivery note comes back, which can take weeks.",
      },
      {
        title: "Money leaks out quietly",
        body: "Advances, tolls and repairs are paid from many places, so nobody is sure what each trip really earned.",
      },
    ],
    steps: [
      {
        title: "A booking comes in",
        body: "Bookings arrive one at a time or as a whole sheet, and become trips your team can plan.",
        scene: "lg-book-in",
      },
      {
        title: "The right truck, papers checked",
        body: "Use your own truck or hire one. Registration, insurance and the driver's licence are checked first.",
        scene: "lg-veh-check",
      },
      {
        title: "Tracked all the way",
        body: "See every truck on one map, with trips running late flagged before the customer calls.",
        scene: "lg-trip-live",
      },
      {
        title: "Proof of delivery, same day",
        body: "The driver photographs the signed delivery note, so the trip can be billed straight away.",
        scene: "lg-pod-scan",
      },
      {
        title: "Profit for every trip",
        body: "Fuel, tolls, repairs and hire costs are set against what each trip earned, month by month.",
        scene: "lg-pnl",
      },
    ],
    solutions: [
      {
        id: "trips",
        name: "Bookings and trips",
        summary: "From the customer's booking to a delivered, proven trip.",
        points: [
          "Bookings one at a time or a whole sheet at once",
          "Every truck on one map",
          "Late trips flagged early",
          "Proof of delivery on the driver's phone",
        ],
        product: "logistics",
        modules: ["bookings", "trips", "proof-of-delivery"],
      },
      {
        id: "hired-trucks",
        name: "Hired trucks and brokers",
        summary: "Hire with confidence and price every trip the same way.",
        points: [
          "Truck and driver papers checked before the trip",
          "Checked against government records",
          "Brokers' bids compared side by side",
          "Agreed rates for every customer and route",
        ],
        product: "logistics",
        modules: ["vehicles", "contracts"],
      },
      {
        id: "billing",
        name: "Billing and payments",
        summary: "Bill sooner, collect what you're owed and pay only what's approved.",
        points: [
          "Finished trips turned into GST invoices",
          "Always know who still owes you",
          "Advances and settlements approved before they're paid",
          "Bank statements matched to payments",
        ],
        product: "logistics",
        modules: ["billing", "payments"],
      },
      {
        id: "fleet",
        name: "Fleet costs and safety",
        summary: "What each truck costs to run, and alerts when a trip goes wrong.",
        points: [
          "Cost per trip and per kilometre",
          "Repairs and servicing on schedule",
          "Alerts for route changes, long stops and speeding",
          "Monthly profit and reports in one click",
        ],
        product: "logistics",
        modules: ["fleet-costs", "alerts", "profit-reports"],
      },
    ],
    demoProduct: "logistics",
    services: ["product-engineering", "ai-systems"],
    faqs: [
      {
        q: "We only run our own trucks. Is it for us?",
        a: "Yes. The Fleet edition is made for fleet owners running their own and hired trucks. The Enterprise edition adds contracts, rate cards and high-volume bookings for large transporters.",
      },
      {
        q: "Can we start with only a few modules?",
        a: "Yes. Start with the modules you need most, such as trips and billing, and add the rest when you're ready.",
      },
      {
        q: "Can we bring in our existing trucks, customers and rates?",
        a: "Yes. We move your current lists across as part of setting up.",
      },
      {
        q: "Who can approve payments?",
        a: "You decide. Every advance, balance and settlement is approved by the people you choose before any money goes out.",
      },
    ],
  },
  {
    slug: "education",
    name: "Education",
    tile: "vectors",
    summary: "Admissions, fees, tests and results for schools, colleges and coaching institutes.",
    headline: "Run your school on one system, not ten registers.",
    intro:
      "Brightseid helps schools, colleges and coaching institutes run the whole year in one place: from the first enquiry, through daily attendance and fees, to exams and results that parents see on their phone.",
    audience: ["Schools", "Colleges and universities", "Coaching and training institutes"],
    challenges: [
      {
        title: "Enquiries go cold",
        body: "Walk-ins and calls are written in a notebook, and nobody knows who was called back.",
      },
      {
        title: "Fees take the whole office",
        body: "Receipts by hand, reminders by phone and a register that never quite matches the bank.",
      },
      {
        title: "Results arrive too late to help",
        body: "Marks sit in spreadsheets, so weak subjects show up after the board exam instead of before it.",
      },
    ],
    steps: [
      {
        title: "An enquiry, followed up",
        body: "Every walk-in, call and website enquiry goes into one list, with a reminder to call back.",
        scene: "edu-lead-follow",
      },
      {
        title: "Admitted the same day",
        body: "One form sets up the student, their class and their fee plan.",
        scene: "edu-erp-admit",
      },
      {
        title: "Fees paid from the phone",
        body: "Parents pay in the app and get the receipt straight away.",
        scene: "edu-app-pay",
      },
      {
        title: "Tests that mark themselves",
        body: "Students take tests on screen from your own question bank, and scores are ready at once.",
        scene: "edu-cbt-mark",
      },
      {
        title: "Weak spots seen early",
        body: "Results by subject and section show where to help before the board exams.",
        scene: "edu-cbse-subjects",
      },
    ],
    solutions: [
      {
        id: "schools",
        name: "For schools",
        summary: "Admissions, attendance, fees, exams and board results for the whole school.",
        points: [
          "Attendance in a tap, with parents told the same day",
          "Fees collected and receipts sent",
          "Report cards made from the marks, not retyped",
          "Board results broken down by subject and section",
        ],
        product: "institute",
        modules: ["school-erp", "exams", "cbse-results", "mobile-app"],
      },
      {
        id: "colleges",
        name: "For colleges and universities",
        summary: "Courses, semesters, credits, exams, hostels and placements in one place.",
        points: [
          "Each student's credits always up to date",
          "Exams planned, marked and published in one place",
          "Online tests for large batches, marked automatically",
          "Hostels and placements tracked",
        ],
        product: "institute",
        modules: ["college", "exams", "online-assessment"],
      },
      {
        id: "coaching",
        name: "For coaching and training institutes",
        summary: "Batches, fee instalments, regular tests and progress you can show parents.",
        points: [
          "Courses and batches in one place",
          "Fees taken in instalments",
          "Regular tests from your own question bank",
          "Progress parents can see in the app",
        ],
        product: "institute",
        modules: ["institute", "online-assessment", "mobile-app"],
      },
      {
        id: "admissions",
        name: "Admissions and outreach",
        summary: "Turn more enquiries into admissions, and keep your websites up to date.",
        points: [
          "Every enquiry logged and followed up on time",
          "See which enquiries turn into admissions",
          "Blog posts published to all your websites at once",
          "Questions answered from your own records",
        ],
        product: "institute",
        modules: ["enquiries", "blogary", "ai-assistant"],
      },
    ],
    demoProduct: "institute",
    services: ["product-engineering", "ai-systems"],
    faqs: [
      {
        q: "Can we start with just fees and attendance?",
        a: "Yes. Start with the modules you need most and add the rest when you're ready.",
      },
      {
        q: "Can we bring in our current student records?",
        a: "Yes. We move your existing student lists and fee details across as part of setting up.",
      },
      {
        q: "Who can see a student's details?",
        a: "Staff see what their role allows, and parents see only their own child's details.",
      },
      {
        q: "We run a school and a coaching centre. Can both use it?",
        a: "Yes. The school and coaching modules work side by side, so you can run both from one place.",
      },
    ],
  },
];
