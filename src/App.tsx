import { useMemo, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Input,
  MemberCount,
  MemberGrid,
  List,
  SearchBar,
  Select,
  StatusBadge,
  StatusFilter,
  Tabs,
} from "./components/ui";
import type { TeamMember } from "./components/ui/MemberGrid";
import type { StatusFilterValue } from "./components/ui/StatusFilter";

interface Section {
  id: string;
  title: string;
  description: string;
}

const SECTIONS = [
  {
    id: "buttons",
    title: "Buttons",
    description: "Reusable buttons with variants, sizes, and loading states.",
  },
  {
    id: "feedback",
    title: "Feedback",
    description: "Alerts that communicate important application messages.",
  },
  {
    id: "forms",
    title: "Form controls",
    description: "Accessible inputs and strongly typed select controls.",
  },
  {
    id: "cards",
    title: "Cards",
    description: "Flexible cards that support different HTML elements.",
  },
  {
    id: "tabs",
    title: "Tabs",
    description: "Compound tabs with shared context and selected state.",
  },
  {
    id: "team",
    title: "Team directory",
    description: "Reusable components working together in a team directory.",
  },
] as const satisfies readonly Section[];

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Frontend Developer",
    email: "alice@example.com",
    status: "online",
    avatar: "AJ",
  },
  {
    id: 2,
    name: "Brian Smith",
    role: "Backend Developer",
    email: "brian@example.com",
    status: "busy",
    avatar: "BS",
  },
  {
    id: 3,
    name: "Clara Davis",
    role: "UI/UX Designer",
    email: "clara@example.com",
    status: "offline",
    avatar: "CD",
  },
];

interface District {
  id: number;
  name: string;
}

const DISTRICTS: District[] = [
  { id: 1, name: "Gasabo" },
  { id: 2, name: "Kicukiro" },
  { id: 3, name: "Nyarugenge" },
];

function SectionHeading({ title, description }: Section) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] =
    useState<StatusFilterValue>("all");
  const [selectedDistrict, setSelectedDistrict] = useState<District>(
    DISTRICTS[0],
  );
  const [email, setEmail] = useState("");
  const [showError, setShowError] = useState(false);
  const [alertVisible, setAlertVisible] = useState(true);
  const [loading, setLoading] = useState(false);

  const filteredMembers = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase();

    return TEAM_MEMBERS.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(normalizedSearch) ||
        member.role.toLowerCase().includes(normalizedSearch) ||
        member.email.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        selectedStatus === "all" || member.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, selectedStatus]);

  function handleDemoLoading() {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1200);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              Week 11 · Workshop 2
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              React TypeScript UI Kit
            </h1>
            <p className="mt-2 max-w-2xl text-slate-600">
              A collection of reusable, accessible, and strongly typed React
              components.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
              React 19
            </span>
            <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700">
              TypeScript
            </span>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
              Tailwind v4
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 lg:sticky lg:top-6">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
            Components
          </h2>
          <nav aria-label="Component sections">
            <ul className="space-y-3">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-10">
          <section id="buttons" className="scroll-mt-6">
            <SectionHeading {...SECTIONS[0]} />

            <Card padding="lg">
              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Button variants
              </h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>

              <div className="my-6 border-t border-slate-100" />

              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Button sizes
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>

              <div className="my-6 border-t border-slate-100" />

              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Button states
              </h3>
              <div className="flex flex-wrap gap-3">
                <Button loading={loading} onClick={handleDemoLoading}>
                  {loading ? "Loading..." : "Try loading"}
                </Button>
                <Button disabled>Disabled</Button>
                <Button fullWidth variant="outline">
                  Full width
                </Button>
              </div>
            </Card>
          </section>

          <section id="feedback" className="scroll-mt-6">
            <SectionHeading {...SECTIONS[1]} />

            <div className="space-y-3">
              <Alert type="info" title="Information">
                Your profile settings are up to date.
              </Alert>
              <Alert type="success" title="Success">
                Your changes have been saved successfully.
              </Alert>
              <Alert type="warning" title="Warning">
                Please review your information before continuing.
              </Alert>
              <Alert
                type="error"
                title="Something went wrong"
                onRetry={() => window.alert("Retry action triggered")}
                onClose={() => window.alert("Error alert closed")}
              >
                We could not complete your request. Please try again.
              </Alert>

              {alertVisible && (
                <Alert
                  type="success"
                  title="Dismissible alert"
                  onClose={() => setAlertVisible(false)}
                >
                  You can close this alert using the close button.
                </Alert>
              )}
            </div>
          </section>

          <section id="forms" className="scroll-mt-6">
            <SectionHeading {...SECTIONS[2]} />

            <Card padding="lg">
              <div className="grid gap-6 md:grid-cols-2">
                <Input
                  label="Full name"
                  placeholder="Enter your full name"
                  hint="Use your first and last name."
                />

                <Input
                  label="Email address"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setShowError(false);
                  }}
                  error={
                    showError && !email.includes("@")
                      ? "Enter a valid email address."
                      : undefined
                  }
                />

                <Input
                  label="Password"
                  type="password"
                  placeholder="Enter password"
                  hideLabel={false}
                />

                <Select<District>
                  label="Select district"
                  options={DISTRICTS}
                  value={selectedDistrict}
                  onChange={setSelectedDistrict}
                  getLabel={(district) => district.name}
                  getKey={(district) => district.id}
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button
                  onClick={() => setShowError(!email.includes("@"))}
                >
                  Validate email
                </Button>
                <p className="text-sm text-slate-500">
                  Selected district: {selectedDistrict.name}
                </p>
              </div>
            </Card>
          </section>

          <section id="cards" className="scroll-mt-6">
            <SectionHeading {...SECTIONS[3]} />

            <div className="grid gap-4 md:grid-cols-3">
              <Card padding="lg">
                <p className="text-sm font-medium text-indigo-600">
                  Default div
                </p>
                <h3 className="mt-2 font-semibold">Standard card</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Uses the default div element.
                </p>
              </Card>

              <Card as="section" padding="lg">
                <p className="text-sm font-medium text-indigo-600">
                  Section element
                </p>
                <h3 className="mt-2 font-semibold">Semantic card</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Renders as a section element.
                </p>
              </Card>

              <Card
                as="a"
                href="#team"
                padding="lg"
                className="block transition hover:border-indigo-300 hover:shadow-md"
              >
                <p className="text-sm font-medium text-indigo-600">
                  Anchor element
                </p>
                <h3 className="mt-2 font-semibold">Linked card</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Renders as a link to the Team Directory.
                </p>
              </Card>
              <Card padding="lg">
                <h3 className="mb-3 font-semibold">Generic List</h3>
                <List<District>
                  items={DISTRICTS}
                  getKey={(district) => district.id}
                  renderItem={(district) => (
                    <span className="text-sm text-slate-700">
                      {district.name}
                    </span>
                  )}
                  itemClassName="rounded-md bg-slate-50 px-3 py-2"
                />
              </Card>
            </div>
          </section>

          <section id="tabs" className="scroll-mt-6">
            <SectionHeading {...SECTIONS[4]} />

            <Card padding="lg">
              <Tabs defaultValue="overview">
               <Tabs.List label="Component documentation">
                  <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
                  <Tabs.Trigger value="features">Features</Tabs.Trigger>
                  <Tabs.Trigger value="details">Details</Tabs.Trigger>
                </Tabs.List>

                <Tabs.Content value="overview">
                  <h3 className="font-semibold">Component overview</h3>
                  <p className="mt-2 text-sm text-slate-600">
                    This UI kit provides reusable components with documented
                    TypeScript props.
                  </p>
                </Tabs.Content>

                <Tabs.Content value="features">
                  <h3 className="font-semibold">Component features</h3>
                  <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
                    <li>Reusable component APIs</li>
                    <li>Accessible form controls</li>
                    <li>Strongly typed variants</li>
                    <li>Compound component patterns</li>
                  </ul>
                </Tabs.Content>

                <Tabs.Content value="details">
                  <h3 className="font-semibold">Technical details</h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Built with React 19, TypeScript, Tailwind CSS v4, and clsx.
                  </p>
                </Tabs.Content>
              </Tabs>
            </Card>
          </section>

          <section id="team" className="scroll-mt-6">
            <SectionHeading {...SECTIONS[5]} />

            <Card padding="lg">
              <div className="grid gap-4 md:grid-cols-2">
                <SearchBar
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />
                <StatusFilter
                  selectedStatus={selectedStatus}
                  onStatusChange={setSelectedStatus}
                />
              </div>

              <div className="my-5 flex flex-wrap items-center justify-between gap-3">
                <MemberCount count={filteredMembers.length} />
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status="online" />
                  <StatusBadge status="busy" />
                  <StatusBadge status="offline" />
                </div>
              </div>

              <MemberGrid members={filteredMembers} />
            </Card>
          </section>

          <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
            React TypeScript UI Kit · Week 11 Workshop 2
          </footer>
        </div>
      </div>
    </main>
  );
}

export default App;
