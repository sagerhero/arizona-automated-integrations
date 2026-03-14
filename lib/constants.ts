export const COMPANY_NAME = "Arizona Automated Integrations";
export const TAGLINE = "Empowering you with the same tools multi-billion dollar businesses use to automate their businesses.";
export const CONTACT_EMAIL = "admin@arizonaautomatedintegrations.com";
export const CALENDLY_URL = "https://calendly.com/placeholder";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export const SOCIAL_LINKS = {
  instagram: "#",
  tiktok: "#",
  youtube: "#",
  linkedin: "#",
};

export const SERVICES = [
  {
    id: "social-media-automation",
    title: "Social Media Automation",
    shortDescription:
      "Stop spending hours posting and scheduling content. We set up smart automation that keeps your social media active and engaging — while you focus on running your business.",
    description: `Imagine never having to worry about what to post on social media again. With our Social Media Automation service, we build a complete content pipeline that handles scheduling, posting, and even engagement tracking across all your platforms.

Here's how it works: we connect your social media accounts to a centralized automation system. You (or your team) can batch-create content whenever inspiration strikes, and the system handles the rest — posting at optimal times, cross-posting to multiple platforms, and tracking what's working and what's not.

But it goes way beyond just scheduling posts. We set up automated engagement tracking so you can see which posts are driving real results — likes, comments, shares, website clicks, and actual leads. No more guessing whether your social media efforts are paying off.

The best part? This is the exact same approach that companies like Nike and Starbucks use to manage their social presence. The difference is that we've made it accessible and affordable for businesses your size. You don't need a marketing team of 20 — you just need the right systems in place.

Whether you're a real estate agent who wants to stay top-of-mind with your community, or a contractor who wants to showcase your latest projects, social media automation lets you maintain a professional, active online presence without it eating up your entire day.`,
    benefits: [
      "Post consistently without lifting a finger",
      "Track what content actually drives leads",
      "Maintain an active presence across all platforms",
      "Save 10+ hours per week on social media tasks",
      "Look as professional as the big brands in your industry",
    ],
    icon: "social",
    beforeAfter: {
      before: "Spending 2+ hours daily manually posting, forgetting to post for weeks, no idea what's working",
      after: "Content scheduled weeks in advance, posts go out automatically, clear reports on what drives results",
    },
  },
  {
    id: "crm-automation",
    title: "CRM Setup & Automation",
    shortDescription:
      "Never lose track of a lead again. We set up and automate your CRM so every potential customer gets the right follow-up at the right time — automatically.",
    description: `A CRM (Customer Relationship Management system) is basically a smart address book on steroids. It keeps track of every person who's ever shown interest in your business — and helps you turn those people into paying customers.

The problem is, most small businesses either don't have a CRM at all (hello, spreadsheets and sticky notes), or they have one but nobody uses it because it's too complicated. That's where we come in.

We don't just set up your CRM — we automate it. When a new lead comes in (from your website, a phone call, a social media message, wherever), the system automatically captures their info, scores them based on how likely they are to buy, and kicks off the right follow-up sequence. Hot lead? They get a call within minutes. Warm lead? They get a nurturing email sequence. Cold lead? They go into a long-term drip campaign.

Think about what this means: no more leads falling through the cracks because someone forgot to follow up. No more sticky notes on your desk with phone numbers you can't read. No more "I think I talked to them last month but I'm not sure what we discussed."

Every interaction is tracked, every follow-up is automated, and your entire pipeline is visible at a glance. You'll know exactly how many leads you have, where they are in your sales process, and what needs to happen next.

This is how Fortune 500 companies manage millions of customer relationships. We're bringing that same power to your business — configured specifically for your workflow, your industry, and your goals.`,
    benefits: [
      "Automatically capture and organize every lead",
      "Never miss a follow-up again",
      "See your entire sales pipeline at a glance",
      "Score leads so you focus on the hottest opportunities",
      "Track every customer interaction in one place",
    ],
    icon: "crm",
    beforeAfter: {
      before: "Leads tracked on sticky notes, follow-ups forgotten, no idea where deals stand",
      after: "Every lead auto-captured and scored, follow-ups happen automatically, full pipeline visibility",
    },
  },
  {
    id: "email-sms-automation",
    title: "Email & SMS Marketing Automation",
    shortDescription:
      "Build automated email and text message sequences that nurture leads, remind customers about appointments, and keep your business top-of-mind — all on autopilot.",
    description: `Email and text messaging are still two of the most powerful ways to reach your customers — but only if you use them right. Sending one-off blasts whenever you remember isn't a strategy. What works is automated sequences that send the right message to the right person at exactly the right time.

That's what we build for you. Whether it's a welcome sequence for new leads, appointment reminders for existing clients, promotional campaigns for slow seasons, or re-engagement messages for people who haven't heard from you in a while — we create automated flows that run 24/7 without you having to think about them.

Here's a real example: let's say someone fills out a contact form on your website. Within seconds, they get a personalized welcome email. Two days later, they get a helpful tips email related to their inquiry. Four days after that, they get a case study showing how you helped someone just like them. A week later, if they haven't booked, they get a friendly nudge with a special offer. All of this happens automatically.

And with SMS, the impact is even more immediate. Text messages have a 98% open rate (compared to about 20% for email). We set up automated text sequences for things like appointment reminders (which dramatically reduce no-shows), review requests after service completion, and time-sensitive promotions.

The big companies have been doing this for years — that's why you get those perfectly timed emails from Amazon or those appointment reminders from your dentist's office. Now your business can do the same thing, with the same level of sophistication, at a fraction of the cost.`,
    benefits: [
      "Nurture leads automatically with perfectly timed messages",
      "Reduce no-shows with automated appointment reminders",
      "Re-engage past customers who haven't come back",
      "Achieve 98% open rates with SMS automation",
      "Run promotional campaigns without manual effort",
    ],
    icon: "email",
    beforeAfter: {
      before: "Sporadic email blasts, high no-show rates, past customers forgotten about",
      after: "Automated nurture sequences running 24/7, no-shows cut in half, past customers re-engaged",
    },
  },
];

export const STATS = [
  { label: "Businesses Automated", value: 50, suffix: "+" },
  { label: "Hours Saved for Our Clients", value: 10000, suffix: "+" },
  { label: "Client Satisfaction Rate", value: 98, suffix: "%" },
  { label: "Average ROI for Our Clients", value: 3, suffix: "x" },
];

export const FAQS = [
  {
    question: "What exactly is business automation?",
    answer:
      "Think of it like setting up dominoes. Right now, you probably do a lot of repetitive tasks by hand — sending follow-up emails, posting on social media, updating spreadsheets, reminding clients about appointments. Business automation means setting up systems that handle these tasks for you, automatically. You set it up once, and it runs on its own. It's like hiring a super-reliable assistant who works 24/7 and never forgets anything.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Every business is different, so we don't do one-size-fits-all pricing. We start with a free consultation where we learn about your business, figure out what can be automated, and put together a custom plan. Most of our clients see a positive return on their investment within the first month or two — the time and money you save usually far exceeds what you spend on automation. We're not here to sell you stuff you don't need.",
  },
  {
    question: "Will this replace my employees?",
    answer:
      "Nope — and that's not the goal. Automation handles the boring, repetitive stuff so your team can focus on what they're actually good at. Instead of spending two hours a day on data entry or follow-up emails, your team can spend that time on building relationships, closing deals, and doing the creative work that actually grows your business. Think of automation as a power-up for your existing team, not a replacement.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Most of our automation setups are fully running within 2-4 weeks. Simple projects like email sequences might be done in a week. More complex setups involving multiple systems and integrations might take a month. We always give you a clear timeline upfront, and we handle all the technical setup — you just need to answer a few questions about how your business works.",
  },
  {
    question: "Do I need to be tech-savvy?",
    answer:
      "Not at all. If you can use a smartphone and check your email, you have all the technical skills you need. We handle all the setup, configuration, and technical stuff. Once everything is running, we'll walk you through simple dashboards where you can see what's happening. And if you ever get stuck or confused, we're just a call or message away.",
  },
  {
    question: "What if something breaks?",
    answer:
      "We've got you covered. All of our automation setups come with a support period where we monitor everything and fix any issues that pop up. We also build in safeguards and notifications so if something does go wrong, we know about it fast — often before you do. And we document everything so that troubleshooting is quick and painless.",
  },
  {
    question: "Can I customize the automations?",
    answer:
      "Absolutely — that's actually one of the biggest advantages of working with us instead of using off-the-shelf software. Everything we build is tailored to YOUR business, YOUR workflow, and YOUR customers. We don't believe in forcing you to change how you work just to fit some software's template. The automation should adapt to you, not the other way around.",
  },
  {
    question: "What industries do you work with?",
    answer:
      "We specialize in working with local Arizona businesses, especially in real estate and trades/contracting. But our automation tools work for almost any service-based business — from dental offices to landscaping companies, from insurance agencies to fitness studios. If your business involves leads, customers, and follow-ups, we can almost certainly help.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Alex Rivera",
    role: "Founder & Lead Automation Strategist",
    bio: "After spending years building automation systems for Fortune 500 companies, Alex founded Arizona Automated Integrations with a simple mission: give small businesses the same powerful tools that the big guys use. Born and raised in Phoenix, Alex is passionate about helping local businesses thrive.",
  },
  {
    name: "Jordan Chen",
    role: "CRM & Integration Specialist",
    bio: "Jordan has set up and optimized CRM systems for over 100 businesses across a dozen industries. With a background in sales operations and a knack for simplifying complex systems, Jordan makes sure every lead gets the attention it deserves.",
  },
  {
    name: "Sam Martinez",
    role: "Marketing Automation Expert",
    bio: "Sam lives and breathes email and SMS marketing. With certifications in every major marketing platform and a track record of campaigns that consistently outperform industry benchmarks, Sam designs automation sequences that actually convert.",
  },
];

export const VALUES = [
  {
    title: "Accessibility",
    description: "Enterprise-grade tools shouldn't be locked behind enterprise-grade budgets. We make powerful automation accessible to businesses of all sizes.",
  },
  {
    title: "Transparency",
    description: "No hidden fees, no confusing jargon, no black boxes. We explain everything in plain English and show you exactly what you're getting.",
  },
  {
    title: "Partnership",
    description: "We're not just vendors — we're partners in your growth. Your success is our success, and we stick around to make sure things keep running smoothly.",
  },
  {
    title: "Simplicity",
    description: "Just because the technology is powerful doesn't mean it has to be complicated. We obsess over making things simple and intuitive for you and your team.",
  },
];
