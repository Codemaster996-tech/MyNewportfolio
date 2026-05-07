import React, { useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import {
  BookOpen,
  BriefcaseBusiness,
  Calculator,
  Facebook,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  MonitorSmartphone,
  Palette,
  Phone,
  Send,
  Sparkles,
  Table2,
  TrendingUp,
  X
} from "https://esm.sh/lucide-react@0.468.0?deps=react@18.3.1";

const e = React.createElement;

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];

const skills = [
  { title: "Tally Prime", icon: Calculator, tone: "bg-sage/15 text-ocean" },
  { title: "Digital Marketing", icon: TrendingUp, tone: "bg-coral/20 text-[#b66e60]" },
  { title: "MS Excel", icon: Table2, tone: "bg-ocean/10 text-ocean" },
  { title: "Accounting Basics", icon: BriefcaseBusiness, tone: "bg-emerald-100 text-emerald-700" },
  { title: "Canva Designing", icon: Palette, tone: "bg-rose-100 text-rose-700" },
  { title: "Social Media Management", icon: MonitorSmartphone, tone: "bg-sky-100 text-sky-700" }
];

const projects = [
  {
    title: "Basic Accounting Management Project",
    description:
      "A beginner-friendly concept for managing simple transactions, ledgers, and monthly summaries."
  },
  {
    title: "Social Media Marketing Campaign Design",
    description:
      "A sample campaign plan with post ideas, captions, and simple visuals for a small business page."
  },
  {
    title: "College Portfolio Website",
    description:
      "A clean student portfolio layout created to present education, skills, and learning projects."
  },
  {
    title: "Excel Expense Tracker",
    description:
      "A spreadsheet-based tracker for daily expenses, categories, and monthly spending insights."
  }
];

const education = [
  "BCA",
  "Accounting & Tally Prime Training",
  "Digital Marketing Learning"
];

function IconBadge({ icon: Icon, className = "" }) {
  return e(
    "span",
    {
      className: `inline-flex h-11 w-11 items-center justify-center rounded-lg ${className}`,
      "aria-hidden": "true"
    },
    e(Icon, { size: 22, strokeWidth: 1.8 })
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass =
    "rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-ocean";

  return e(
    "header",
    { className: "sticky top-0 z-50 border-b border-white/70 bg-mist/85 backdrop-blur-xl" },
    e(
      "nav",
      { className: "mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8" },
      e(
        "a",
        { href: "#home", className: "text-base font-extrabold tracking-normal text-ink" },
        "Meenakshi Sahu"
      ),
      e(
        "div",
        { className: "hidden items-center gap-1 md:flex" },
        navLinks.map((link) =>
          e("a", { key: link.href, href: link.href, className: linkClass }, link.label)
        )
      ),
      e(
        "button",
        {
          className:
            "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white bg-white text-ink shadow-sm md:hidden",
          type: "button",
          "aria-label": open ? "Close navigation" : "Open navigation",
          onClick: () => setOpen((value) => !value)
        },
        e(open ? X : Menu, { size: 21 })
      )
    ),
    open &&
      e(
        "div",
        { className: "border-t border-white/80 bg-mist px-5 py-3 md:hidden" },
        e(
          "div",
          { className: "mx-auto grid max-w-6xl gap-1" },
          navLinks.map((link) =>
            e(
              "a",
              {
                key: link.href,
                href: link.href,
                className: linkClass,
                onClick: () => setOpen(false)
              },
              link.label
            )
          )
        )
      )
  );
}

function Hero() {
  return e(
    "section",
    {
      id: "home",
      className: "relative overflow-hidden bg-gradient-to-br from-mist via-cream to-[#edf7f4]"
    },
    e(
      "div",
      { className: "mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8" },
      e(
        "div",
        { className: "fade-up" },
        e(
          "span",
          { className: "mb-5 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-ocean shadow-sm" },
          e(Sparkles, { size: 16 }),
          "Fresher Portfolio"
        ),
        e(
          "h1",
          { className: "max-w-3xl text-5xl font-extrabold leading-tight tracking-normal text-ink sm:text-6xl lg:text-7xl" },
          "Meenakshi Sahu"
        ),
        e(
          "p",
          { className: "mt-5 text-xl font-semibold text-ocean sm:text-2xl" },
          "BCA Student & Accounting Enthusiast"
        ),
        e(
          "p",
          { className: "mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg" },
          "I am learning digital marketing, accounting, and practical computer skills to build a strong foundation for modern business work."
        ),
        e(
          "div",
          { className: "mt-8 flex flex-col gap-3 sm:flex-row" },
          e(
            "a",
            {
              href: "#contact",
              className:
                "inline-flex items-center justify-center gap-2 rounded-lg bg-ocean px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#356d79]"
            },
            e(Mail, { size: 18 }),
            "Contact Me"
          ),
          e(
            "a",
            {
              href: "#projects",
              className:
                "inline-flex items-center justify-center gap-2 rounded-lg border border-sage/40 bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-ocean/40"
            },
            e(BriefcaseBusiness, { size: 18 }),
            "View Projects"
          )
        )
      ),
      e(
        "div",
        { className: "fade-up-delay-long flex justify-center lg:justify-end" },
        e(
          "div",
          {
            className:
              "soft-grid relative aspect-[4/5] w-full max-w-sm rounded-lg border border-dashed border-ocean/35 bg-white/70 shadow-soft"
          },
          e("div", { className: "absolute inset-6 rounded-lg border border-white/80 bg-white/45" }),
          e("div", { className: "absolute bottom-6 left-6 right-6 h-24 rounded-lg bg-gradient-to-r from-sage/25 via-coral/20 to-ocean/15" })
        )
      )
    )
  );
}

function SectionHeader({ eyebrow, title, description }) {
  return e(
    "div",
    { className: "mx-auto mb-12 max-w-2xl text-center" },
    e("p", { className: "text-sm font-bold uppercase tracking-[0.18em] text-ocean" }, eyebrow),
    e("h2", { className: "mt-3 text-3xl font-extrabold tracking-normal text-ink sm:text-4xl" }, title),
    description &&
      e("p", { className: "mt-4 text-base leading-7 text-slate-600" }, description)
  );
}

function About() {
  return e(
    "section",
    { id: "about", className: "section-pad bg-white" },
    e(
      "div",
      { className: "mx-auto max-w-6xl px-5 lg:px-8" },
      e(SectionHeader, {
        eyebrow: "About",
        title: "A learner with a business-focused mindset",
        description:
          "I am a BCA student building practical skills in accounting, marketing, and computer applications."
      }),
      e(
        "div",
        { className: "grid gap-5 md:grid-cols-3" },
        [
          ["Passionate about accounting and digital marketing", Calculator],
          ["Learning modern business and computer skills", BookOpen],
          ["Looking for opportunities to grow and learn", Sparkles]
        ].map(([text, Icon]) =>
          e(
            "article",
            {
              key: text,
              className:
                "rounded-lg border border-slate-100 bg-mist p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
            },
            e(IconBadge, { icon: Icon, className: "bg-white text-ocean shadow-sm" }),
            e("p", { className: "mt-5 text-lg font-semibold leading-8 text-ink" }, text)
          )
        )
      )
    )
  );
}

function Skills() {
  return e(
    "section",
    { id: "skills", className: "section-pad bg-mist" },
    e(
      "div",
      { className: "mx-auto max-w-6xl px-5 lg:px-8" },
      e(SectionHeader, {
        eyebrow: "Skills",
        title: "Practical skills for entry-level roles",
        description:
          "A simple mix of accounting, office, design, and digital marketing skills."
      }),
      e(
        "div",
        { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3" },
        skills.map((skill) =>
          e(
            "article",
            {
              key: skill.title,
              className:
                "group rounded-lg border border-white bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
            },
            e(IconBadge, { icon: skill.icon, className: skill.tone }),
            e("h3", { className: "mt-5 text-lg font-bold text-ink" }, skill.title),
            e("div", { className: "mt-4 h-1.5 rounded-full bg-slate-100" },
              e("div", { className: "h-full w-3/4 rounded-full bg-sage transition group-hover:w-[86%]" })
            )
          )
        )
      )
    )
  );
}

function Projects() {
  return e(
    "section",
    { id: "projects", className: "section-pad bg-white" },
    e(
      "div",
      { className: "mx-auto max-w-6xl px-5 lg:px-8" },
      e(SectionHeader, {
        eyebrow: "Projects",
        title: "Beginner-friendly demo projects",
        description:
          "These projects show learning, practice, and readiness to explore real work."
      }),
      e(
        "div",
        { className: "grid gap-5 md:grid-cols-2" },
        projects.map((project, index) =>
          e(
            "article",
            {
              key: project.title,
              className:
                "rounded-lg border border-slate-100 bg-gradient-to-br from-white to-mist p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
            },
            e("span", { className: "text-sm font-bold text-coral" }, `0${index + 1}`),
            e("h3", { className: "mt-3 text-xl font-extrabold text-ink" }, project.title),
            e("p", { className: "mt-3 leading-7 text-slate-600" }, project.description)
          )
        )
      )
    )
  );
}

function Education() {
  return e(
    "section",
    { id: "education", className: "section-pad bg-mist" },
    e(
      "div",
      { className: "mx-auto max-w-6xl px-5 lg:px-8" },
      e(SectionHeader, {
        eyebrow: "Education",
        title: "Learning path",
        description:
          "A focused path across graduation, accounting tools, and digital marketing basics."
      }),
      e(
        "div",
        { className: "mx-auto max-w-3xl" },
        education.map((item, index) =>
          e(
            "article",
            {
              key: item,
              className:
                "mb-4 flex items-center gap-4 rounded-lg border border-white bg-white p-5 shadow-sm"
            },
            e(
              "span",
              {
                className:
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ocean/10 text-ocean"
              },
              index === 0
                ? e(GraduationCap, { size: 23 })
                : index === 1
                  ? e(Calculator, { size: 22 })
                  : e(TrendingUp, { size: 22 })
            ),
            e("div", null,
              e("h3", { className: "font-bold text-ink" }, item),
              e("p", { className: "mt-1 text-sm text-slate-500" }, "Currently building confidence through study and practice.")
            )
          )
        )
      )
    )
  );
}

function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setStatus("Thank you. This demo form is ready for email integration.");
    event.currentTarget.reset();
  }

  const socials = [
    { label: "LinkedIn", icon: Linkedin, href: "#" },
    { label: "Instagram", icon: Instagram, href: "#" },
    { label: "Facebook", icon: Facebook, href: "#" }
  ];

  return e(
    "section",
    { id: "contact", className: "section-pad bg-white" },
    e(
      "div",
      { className: "mx-auto max-w-6xl px-5 lg:px-8" },
      e(SectionHeader, {
        eyebrow: "Contact",
        title: "Let's connect",
        description:
          "Open to learning opportunities, internships, and beginner-friendly projects."
      }),
      e(
        "div",
        { className: "grid gap-6 lg:grid-cols-[0.85fr_1.15fr]" },
        e(
          "aside",
          { className: "rounded-lg bg-mist p-6 shadow-sm" },
          e("h3", { className: "text-xl font-extrabold text-ink" }, "Contact Details"),
          e(
            "div",
            { className: "mt-6 space-y-4" },
            e(
              "p",
              { className: "flex items-center gap-3 rounded-lg bg-white p-4 text-slate-600" },
              e(Mail, { size: 19, className: "text-ocean" }),
              "meenakshi.email@example.com"
            ),
            e(
              "p",
              { className: "flex items-center gap-3 rounded-lg bg-white p-4 text-slate-600" },
              e(Phone, { size: 19, className: "text-ocean" }),
              "+91 XXXXX XXXXX"
            )
          ),
          e(
            "div",
            { className: "mt-6 flex gap-3" },
            socials.map((social) =>
              e(
                "a",
                {
                  key: social.label,
                  href: social.href,
                  "aria-label": social.label,
                  className:
                    "flex h-11 w-11 items-center justify-center rounded-lg bg-white text-ocean shadow-sm transition hover:-translate-y-0.5 hover:bg-ocean hover:text-white"
                },
                e(social.icon, { size: 20 })
              )
            )
          )
        ),
        e(
          "form",
          {
            className: "rounded-lg border border-slate-100 bg-white p-6 shadow-soft",
            onSubmit: handleSubmit
          },
          e(
            "div",
            { className: "grid gap-4 sm:grid-cols-2" },
            e(
              "label",
              { className: "grid gap-2 text-sm font-semibold text-ink" },
              "Name",
              e("input", {
                className:
                  "rounded-lg border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-ocean focus:ring-4 focus:ring-ocean/10",
                placeholder: "Your name",
                required: true,
                type: "text"
              })
            ),
            e(
              "label",
              { className: "grid gap-2 text-sm font-semibold text-ink" },
              "Email",
              e("input", {
                className:
                  "rounded-lg border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-ocean focus:ring-4 focus:ring-ocean/10",
                placeholder: "your.email@example.com",
                required: true,
                type: "email"
              })
            )
          ),
          e(
            "label",
            { className: "mt-4 grid gap-2 text-sm font-semibold text-ink" },
            "Message",
            e("textarea", {
              className:
                "min-h-32 rounded-lg border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-ocean focus:ring-4 focus:ring-ocean/10",
              placeholder: "Write your message",
              required: true
            })
          ),
          e(
            "button",
            {
              className:
                "mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ocean px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#356d79] sm:w-auto",
              type: "submit"
            },
            e(Send, { size: 18 }),
            "Send Message"
          ),
          status && e("p", { className: "mt-4 text-sm font-medium text-ocean" }, status)
        )
      )
    )
  );
}

function Footer() {
  return e(
    "footer",
    { className: "border-t border-white bg-ink px-5 py-7 text-center text-sm text-white/75" },
    `Copyright ${new Date().getFullYear()} Meenakshi Sahu. All rights reserved.`
  );
}

function App() {
  return e(
    React.Fragment,
    null,
    e(Navbar),
    e("main", null, e(Hero), e(About), e(Skills), e(Projects), e(Education), e(Contact)),
    e(Footer)
  );
}

createRoot(document.getElementById("root")).render(e(App));
