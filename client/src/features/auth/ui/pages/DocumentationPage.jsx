import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  GraduationCap,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router";
import AuthFooter from "../components/AuthFooter";
import AuthNavBar from "../components/AuthNavBar";

const guideSections = [
  { href: "#students", label: "For students" },
  { href: "#question-rules", label: "Question rules" },
  { href: "#administrators", label: "For administrators" },
  { href: "#account-help", label: "Account help" },
];

const GuideCard = ({ icon: Icon, title, children }) => (
  <article className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-info-subtle)] text-[var(--color-primary)]">
        <Icon aria-hidden="true" size={19} />
      </span>
      <h3 className="font-semibold text-[var(--text-primary)]">{title}</h3>
    </div>
    <div className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
      {children}
    </div>
  </article>
);

const GuideList = ({ items }) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2">
        <CheckCircle2
          aria-hidden="true"
          className="mt-1 h-4 w-4 shrink-0 text-[var(--color-success)]"
        />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const DocumentationPage = () => (
  <div className="flex min-h-screen flex-col bg-[var(--bg-app)] font-sans text-[var(--text-primary)]">
    <AuthNavBar />

    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="overflow-hidden rounded-3xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
        <div className="bg-[var(--bg-info-subtle)] px-6 py-10 sm:px-10 sm:py-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)]">
            <BookOpen aria-hidden="true" size={15} />
            PLAYGROUND USER GUIDE
          </div>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
            Get started with PlayGround
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
            A practical guide to practicing coding questions, reviewing
            progress, and managing the learning platform.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--button-primary-text)] transition hover:bg-[var(--color-primary-hover)]"
            >
              Sign in
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link
              to="/register"
              className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
            >
              Create a student account
            </Link>
          </div>
        </div>
      </header>

      <nav
        aria-label="Guide sections"
        className="mt-6 flex flex-wrap gap-2 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)]"
      >
        {guideSections.map((section) => (
          <a
            key={section.href}
            href={section.href}
            className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--color-primary)]"
          >
            {section.label}
          </a>
        ))}
      </nav>

      <section id="students" className="scroll-mt-24 pt-10">
        <div className="mb-5 flex items-center gap-3">
          <GraduationCap
            aria-hidden="true"
            className="h-6 w-6 text-[var(--color-primary)]"
          />
          <div>
            <h2 className="text-2xl font-bold">Student guide</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Practice questions and keep track of your progress.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <GuideCard icon={Users} title="1. Create your account">
            <p>
              Register with your name, institution email, student ID, and
              class or academic section. Choose a password of at least eight
              characters and confirm it.
            </p>
          </GuideCard>

          <GuideCard icon={BookOpen} title="2. Find a question">
            <p>
              Browse the question list. Search by title and use the language,
              difficulty, or progress filters to narrow the results.
            </p>
          </GuideCard>

          <GuideCard icon={ArrowRight} title="3. Read before solving">
            <p>
              Open a question and review its description, examples, and
              constraints. The question indicates whether it uses Python or
              SQL.
            </p>
          </GuideCard>

          <GuideCard icon={CheckCircle2} title="4. Write and submit">
            <p>
              Use the matching editor, follow the requested input and output
              format, and submit your solution to see the result.
            </p>
          </GuideCard>

          <GuideCard icon={BookOpen} title="5. Review your progress">
            <p>
              Check your submissions for previous attempts and results. The
              leaderboard compares student progress; your profile shows your
              account details.
            </p>
          </GuideCard>

          <GuideCard icon={CircleHelp} title="Need account help?">
            <p>
              Check that you are using the email and password associated with
              your account. If your student ID or academic section needs
              correction, contact your administrator.
            </p>
          </GuideCard>
        </div>
      </section>

      <section id="question-rules" className="scroll-mt-24 pt-12">
        <div className="mb-5 flex items-center gap-3">
          <ShieldCheck
            aria-hidden="true"
            className="h-6 w-6 text-[var(--color-primary)]"
          />
          <div>
            <h2 className="text-2xl font-bold">Question rules</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Keep questions clear, fair, and focused on learning.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <GuideCard icon={GraduationCap} title="For students">
            <GuideList
              items={[
                "Follow the language and format requested in the question.",
                "Use the examples to understand the task, but do not assume they cover every valid input.",
                "Handle the stated constraints and relevant edge cases.",
                "Do not hardcode sample answers; write a solution that works for different valid inputs.",
                "Submit work that you understand and that follows your institution's academic integrity rules.",
                "Points are awarded only once per question: acceptance on attempt 1 earns 100%, attempt 2 earns 50%, and attempt 3 or later earns no points. Later accepted submissions add no points.",
              ]}
            />
          </GuideCard>

          <GuideCard icon={BookOpen} title="For question authors">
            <GuideList
              items={[
                "Use a specific title and explain the task, inputs, and expected output clearly.",
                "Choose the correct language and difficulty, and assign points consistently.",
                "Make examples accurate and ensure they agree with the problem statement.",
                "State any input constraints clearly and use test cases that cover typical and boundary inputs.",
                "For SQL questions, provide the sample setup and expected result clearly.",
              ]}
            />
          </GuideCard>
        </div>
      </section>

      <section id="administrators" className="scroll-mt-24 pt-12">
        <div className="mb-5 flex items-center gap-3">
          <ShieldCheck
            aria-hidden="true"
            className="h-6 w-6 text-[var(--color-primary)]"
          />
          <div>
            <h2 className="text-2xl font-bold">Administrator guide</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Tools for maintaining questions and supporting learners.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <GuideCard icon={Activity} title="Dashboard">
            <p>
              Review platform totals, question distribution, recent
              submissions, and shortcuts to common management tasks.
            </p>
          </GuideCard>

          <GuideCard icon={BookOpen} title="Question management">
            <p>
              Create and edit Python or SQL questions, set their difficulty
              and points, and manage examples and evaluation cases. Publish
              questions when they are ready, or unpublish them while making
              changes. Import and export options are available on the
              question-management page.
            </p>
          </GuideCard>

          <GuideCard icon={Users} title="User management">
            <p>
              Review user accounts and update their name, email, student ID,
              academic section, or role. You can also change another user's
              password or remove an account. Deleting an account cannot be
              undone.
            </p>
          </GuideCard>

          <GuideCard icon={CheckCircle2} title="Submissions and leaderboard">
            <p>
              Review student submissions using the available search and
              filters. The leaderboard is for student rankings; administrator
              accounts do not earn student points or receive a student rank.
            </p>
          </GuideCard>
        </div>
      </section>

      <section
        id="account-help"
        className="scroll-mt-24 pb-4 pt-12"
      >
        <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-lg font-semibold">Keep your account safe</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
              Do not share your password. Sign out when using a shared device.
              Contact your administrator if you need help with account access
              or enrollment details.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline"
          >
            Return to sign in
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </main>

    <AuthFooter />
  </div>
);

export default DocumentationPage;
