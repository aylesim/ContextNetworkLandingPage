export const problems = [
  {
    label: "Identity",
    title: "Hybrid work does not fit a single title.",
    body: "A developer who is also a musician. An artist who writes software. A researcher who runs a studio. A CV reduces all of it to one line, and the links between those activities disappear.",
  },
  {
    label: "Discovery",
    title: "The useful things are scattered.",
    body: "Studios, labs, collectives, residencies and events live across personal sites, newsletters, directories and word of mouth. Finding them usually depends on already knowing where to look, or who to ask.",
  },
  {
    label: "Contact",
    title: "Reaching out is awkward for both sides.",
    body: "Platforms built for visibility reward volume. A well-matched introduction is rare, and unsolicited messages make everyone more guarded.",
  },
] as const;

export const steps = [
  {
    number: "01",
    title: "Build your Context",
    body: "Onboarding asks what you do, what you have built and what you want to explore. My Context shows you what the agent understood. You can correct it, remove a topic or exclude something from suggestions.",
  },
  {
    number: "02",
    title: "Let the agent look",
    body: "The agent is designed to read the Context you allow and relate it to people, organisations, projects, events and opportunities, both in the network and on the public web.",
  },
  {
    number: "03",
    title: "Read the reason",
    body: "Every Discovery is designed to arrive with its evidence: the project, post or interest it came from, and the source it was found in. You decide whether it is worth opening.",
  },
  {
    number: "04",
    title: "Decide what happens next",
    body: "If the person or organisation is on the network, you can request an introduction. They accept or decline. Nothing opens before both sides agree.",
  },
] as const;

export const scenarios = [
  {
    label: "An artist between projects",
    title: "Find the people behind the work you admire.",
    body: "Preparing a body of work around sound and space, and looking for studios, residencies and curators whose practice connects to it. The useful names are often ones you would never have searched for.",
  },
  {
    label: "A creative developer",
    title: "Meet collaborators outside your usual circle.",
    body: "Building instruments and interactive systems, and looking for people who work with sound, installation or performance. Not because they share a job title, but because the work could meet.",
  },
  {
    label: "A designer or researcher",
    title: "Follow a question across disciplines.",
    body: "Pursuing a problem that does not sit inside one field, and looking for the people and organisations approaching it from another direction.",
  },
  {
    label: "A studio or cultural organisation",
    title: "Find work that fits a programme.",
    body: "Looking for collaborators, projects and people whose practice fits what you are building. Requests are handled by an authorised representative, and accepting one does not commit the whole team.",
  },
] as const;

export const principles = [
  {
    title: "Context, not keywords",
    body: "The Context is a readable model of your work, your projects, your interests and the direction you are moving in. The agent is designed to work from it instead of a one-off query.",
  },
  {
    title: "Reasons, not scores",
    body: "Every Discovery is designed to carry the evidence behind it and the source it came from. You can see why something appeared, and correct what the agent believes.",
  },
  {
    title: "Consent, not volume",
    body: "The Context is private. Contact details are shared one field at a time after a connection, and can be withdrawn. A request becomes a connection only when both people accept.",
  },
  {
    title: "Two environments, one view",
    body: "The Internal Network holds people, organisations, projects and posts with a profile here. External Discovery is designed to read public pages on the web. A reliable match by official domain can turn a web result into an internal connection.",
  },
] as const;

export const developmentStatus = [
  {
    label: "Built",
    body: "Accounts, profiles, projects, posts, internal Discoveries, introduction requests, notifications and messaging.",
  },
  {
    label: "In development",
    body: "The AI agent, live Search and External Discovery. Where output is simulated, the interface says so.",
  },
  {
    label: "Closed",
    body: "Public registration and the closed pilot. Access opens only when the product and its legal foundations are ready.",
  },
] as const;
