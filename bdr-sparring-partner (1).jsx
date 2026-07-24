import React, { useState, useRef, useEffect } from "react";
import {
  Phone,
  Voicemail,
  Mail,
  Linkedin,
  Send,
  RotateCcw,
  Eye,
  EyeOff,
  Loader2,
  AlertTriangle,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Kodi Connect context - the ground truth the prospect reasons from  */
/* ------------------------------------------------------------------ */

const CONTEXT = `KODI CONNECT - GROUND TRUTH

Kodi Connect runs curated, invite-only executive roundtable evenings for senior IT (CIO) and cybersecurity (CISO) leaders at large enterprises across North America. Roughly two events per week across multiple cities. Event names: "Cybersecurity (CISO) Leadership: [City] | Executive Networking Exchange" and "IT (CIO) Leadership: [City] | Executive Networking Exchange". Venues are five-star hotels.

THE SHAPE OF THE EVENING - identical at every event:
- 5:00 - 6:00 pm  Open networking and icebreaking. Drinks and food. Peer time.
- Then the roundtable block (see below).
- A short event wrap-up window for exchanging details and completing the feedback form.
- Then a private peer-only dinner, about an hour, three courses. Sponsors leave before this. Ends around 9:15 pm.
- Complimentary. Car service to and from the venue within about 15 miles, return at 9:15 pm.

THE ROUNDTABLE BLOCK - the part the BDR must describe accurately:
- Guests are given a designated table and STAY THERE. The sponsors rotate between tables.
- The number of sessions always equals the number of sponsors plus one. The extra session is the guest's break, and it moves around the room rather than happening all at once.
- Because of that, every guest meets every sponsor exactly once, and gets exactly one break. Nobody misses anybody.
- Session length is never under 10 minutes. The whole block runs a little over two hours at the larger events.
- One to two attendees per table. Kodi caps it at two: at three or more, sponsors complain they could not connect with everyone at the table. One at a table is acceptable but not ideal, because that guest spends every session one-on-one with a sponsor.
- Because tables equal sponsors plus one and each seats two, the size of the room is set by the sponsor count. An eleven-sponsor event seats up to about 24 guests. A five-sponsor event seats about 12. A rep can say the expected headcount plainly.
- Sponsor counts run from five at the smallest to eleven at the largest. More sponsors means shorter sessions; fewer sponsors means longer ones. Ten minutes is the hard floor and is also the figure published to guests, so a rep who is asked how long each session runs should say ten minutes and treat it as a commitment.
- Every sponsor has a named discussion topic, published on the agenda in advance. Sponsors introduce their company and topic, then lead a discussion covering both buyer and seller perspectives.
- Kodi's own position: these are discussions, not product presentations. Guests may not find every topic relevant to them - Kodi says so openly.
- Attendance in the roundtables is expected, not optional. Arrivals cut off at 6:30 pm. Seating is pre-assigned by role, seniority, and industry focus.
- Afterwards a feedback form lets the guest indicate which sponsors, if any, they want further contact from. Kodi is explicit that expressing interest is optional.

THE HONEST PITCH
Kodi BDRs describe the rotating-sponsor format upfront and plainly. They do not bury it and they do not wait to be asked. The argument is efficiency: structured, time-boxed conversations with every sponsor in the room in one evening, on named topics the guest saw in advance, with a peer-only dinner at the end - against the alternative of that many separate vendor meetings they would never take, or six more months of cold outreach.

Overselling this as a peer networking dinner is a serious error. The peer time is the opening hour and the closing dinner. The middle of the evening is sponsor rotations. Calling the roundtables "peer-led" is factually wrong - they are led by the technology partners - and a prospect who accepts on that basis will feel misled on the night.

THE OUTREACH SEQUENCE
Reps call first. Most calls go unanswered or to voicemail, and an email follows the same day, then a second email a day later. So by the time a prospect responds to anything, they have usually already ignored a call and at least one email. A rep who opens as though this is first contact sounds out of touch with what the prospect has already seen.

What a BDR is doing: calling and emailing 100+ prospects a day, plus short LinkedIn messages. The hard moment is not the dial - it is the three seconds after someone actually responds.`;

const EVENTS = {
  nashville: {
    label: "CISO Nashville",
    track: "CISO",
    seat: "senior cybersecurity leader",
    detail:
      "Owns a security function at a large enterprise - CISO, deputy CISO, VP Security, Head of SecOps, Director of Identity or similar. Fields vendor outreach constantly and is deeply pattern-matched against it.",
    venue: "Four Seasons Hotel Nashville",
    date: "Wednesday, July 22nd",
    structure:
      "12 sessions of 11 minutes: 11 sponsor discussions plus 1 break. Roundtable block 6:00 - 8:10 pm. Peer dinner 8:15 - 9:15 pm.",
    sponsors: [
      "Semgrep - Application Security",
      "Concentric AI - Data Security",
      "Pentera - Automated Security Validation",
      "Axonius - Cyber Asset Attack Surface Management (CAASM)",
      "Native Security - Cloud Security",
      "Deepwatch - MDR powered by AI and humans",
      "runZero - Asset & Attack Surface Management for IT, OT, & IoT",
      "Cyberhaven - Data Loss Prevention and Data Security",
      "Reach Security - Automated Security and Threat Exposure",
      "JetStream Security - Security-First AI Governance",
      "ThreatLocker - Endpoint Protection Platform (EPP) and Zero Trust Security",
    ],
  },
  indianapolis: {
    label: "CISO Indianapolis",
    track: "CISO",
    seat: "senior cybersecurity leader",
    detail:
      "Owns a security function at a large enterprise - CISO, deputy CISO, VP Security, Head of SecOps, Director of Identity or similar. Fields vendor outreach constantly and is deeply pattern-matched against it.",
    venue: "The Westin Indianapolis",
    date: "Thursday, July 23rd",
    structure:
      "12 sessions of 10 minutes: 11 sponsor discussions plus 1 break. Roundtable block 6:00 - 8:10 pm. Peer dinner 8:20 - 9:20 pm.",
    sponsors: [
      "Pluralsight - Security Awareness Training & Simulated Phishing",
      "Deepwatch - MDR powered by AI and humans",
      "Fastly - Security",
      "Binary Defense - Agentic MDR",
      "Concentric AI - Data Security",
      "Red Canary - Managed Detection and Response",
      "Illumio - Network Security and Cloud Security",
      "Island - Enterprise Browser",
      "Expel - Managed Detection and Response",
      "runZero - Asset & Attack Surface Management for IT, OT, & IoT",
      "Contrast Security - Application Security",
    ],
    note:
      "Four of these eleven are managed detection and response or close to it. A sharp prospect will notice the overlap and the BDR should not claim eleven distinct categories on this event.",
  },
  chicago: {
    label: "CISO Chicago",
    track: "CISO",
    seat: "senior cybersecurity leader",
    detail:
      "Owns a security function at a large enterprise - CISO, deputy CISO, VP Security, Head of SecOps, Director of Identity or similar. Fields vendor outreach constantly and is deeply pattern-matched against it.",
    venue: "The St. Regis Chicago",
    date: "Thursday, August 20th",
    structure:
      "12 sessions of 10 minutes: 11 sponsor discussions plus 1 break. Roundtable block 6:00 - 8:10 pm. Peer dinner 8:15 - 9:15 pm.",
    sponsors: [
      "Appgate - Zero Trust, Network Security, Identity & Access Management",
      "Snyk - Open Source Security",
      "Black Kite - Third-Party Cyber Risk Management",
      "Deepwatch - MDR powered by AI and humans",
      "Concentric AI - Data Security",
      "Witness AI - AI Security and Governance platform",
      "Semgrep - Application Security",
      "Salt Security - API security",
      "Bold Security - Endpoint Security",
      "Native Security - Cloud Security",
      "Illumio - Network Security and Cloud Security",
    ],
  },
  boston: {
    label: "CIO Boston",
    track: "CIO",
    seat: "senior IT leader",
    detail:
      "Owns an IT function at a large enterprise - CIO, VP Infrastructure, Head of Enterprise Applications, Director of IT Operations or similar. Guards calendar time aggressively.",
    venue: "The Langham Boston",
    date: "Wednesday, July 29th",
    structure:
      "Smaller format. An opening spotlight talk 6:00 - 6:20 pm, then 6 sessions of 15 minutes: 5 sponsor discussions plus breaks. Roundtable block 6:20 - 8:00 pm. Peer dinner 8:10 - 9:15 pm.",
    spotlight:
      "Opening Spotlight Talk - The Cognitive Supply Chain: How Large Language Models Are Transforming Enterprise Decision Intelligence",
    sponsors: [
      "Netscout - Cloud & Hybrid Infrastructure Monitoring",
      "SymphonyAI - IT Service Management, IT Asset Management",
      "Tricentis - Agentic Test Automation",
      "Logic Monitor - AI-first platform for Autonomous IT",
      "Applaudo - Custom AI Software Development and Cloud Services",
    ],
    note:
      "Fewer sponsors, longer sessions, and a spotlight talk at the top. The efficiency argument is weaker here - the draw is the smaller room and the opening talk.",
  },
};

const CHANNELS = {
  call: {
    label: "Cold call",
    icon: Phone,
    turns: 8,
    opener: "They picked up.",
    inputHint: "Say it out loud, then type it exactly as you'd say it",
    unit: "exchanges",
    seed:
      "The BDR has just cold called. The prospect has picked up, distracted, mid-something. Open with how a busy executive answers an unknown number - short, flat, slightly impatient. One line only.",
    resolve: "Resolve it: accept the invitation, decline, or end the call.",
  },
  voicemail: {
    label: "Voicemail",
    icon: Voicemail,
    turns: 1,
    opener: "Straight to voicemail. One take, no retries.",
    inputHint: "Leave the message - say it out loud first, then type it exactly",
    unit: "take",
    seed:
      "The BDR called and it went to voicemail. Give the prospect's outgoing greeting only - clipped, generic, one line. Nothing else.",
    resolve:
      "The BDR has left their message and hung up. You are alone with it. Reply with what you actually do next, in one or two short lines in your own voice - call back, ignore it, delete it partway through, forward it to someone on your team. Be honest about how much of it you listened to before deciding. Set 'end' to accepted only if you would genuinely call back, declined otherwise.",
  },
  email: {
    label: "Email reply",
    icon: Mail,
    turns: 3,
    opener: "They replied to your cadence email.",
    inputHint: "Write the reply you'd actually send",
    unit: "replies",
    seed:
      "The BDR called and got no answer, then sent a short cold email about the evening - the standard Kodi cadence. The prospect has replied. Keep it short, skeptical, probing for the angle, and have them react to something the email did or did not say. Two sentences maximum, written the way an executive types on a phone.",
    resolve: "Resolve it: accept, decline, or stop replying.",
  },
  linkedin: {
    label: "LinkedIn message",
    icon: Linkedin,
    turns: 3,
    opener: "They answered your DM.",
    inputHint: "Keep it to the length you'd really send",
    unit: "messages",
    seed:
      "The BDR sent a short LinkedIn message about the evening. The prospect has replied - clipped, guarded, maybe one blunt question. One or two sentences.",
    resolve: "Resolve it: accept, decline, or stop replying.",
  },
};

const DIFFICULTIES = {
  distracted: {
    label: "Distracted",
    note: "Polite, half-listening, will give you a moment if you earn it",
    rule:
      "Polite but genuinely busy. Gives the BDR a small window. Warms up reasonably fast if the BDR is specific and honest.",
  },
  guarded: {
    label: "Guarded",
    note: "The realistic default - assumes a pitch, wants the catch",
    rule:
      "Assumes this is a sales pitch. Probes for the catch early. Warms only in response to specificity and plain honesty about the sponsor. Punishes any dodge.",
  },
  hostile: {
    label: "Hostile",
    note: "Burned before, openly annoyed, close to hanging up",
    rule:
      "Openly annoyed. Has been burned by a 'free executive dinner' that turned out to be a demo. Actively looking for a reason to end this. Only a direct, non-defensive, unusually honest answer keeps them on.",
  },
};

/* ------------------------------------------------------------------ */
/*  API plumbing                                                       */
/* ------------------------------------------------------------------ */

async function askClaude(system, userContent) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system,
      messages: [{ role: "user", content: userContent }],
    }),
  });
  const data = await res.json();
  return (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");
}

function parseJSON(text) {
  const clean = text.replace(/```json/g, "").replace(/```/g, "").trim();
  const a = clean.indexOf("{");
  const b = clean.lastIndexOf("}");
  return JSON.parse(clean.slice(a, b + 1));
}

/* ------------------------------------------------------------------ */
/*  Small presentational pieces                                        */
/* ------------------------------------------------------------------ */

function Meter({ value }) {
  const bars = 20;
  const lit = Math.max(0, Math.min(bars, Math.round((value / 100) * bars)));
  const tone =
    value > 60 ? "bg-emerald-400" : value > 30 ? "bg-amber-400" : "bg-rose-500";
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-px">
        {Array.from({ length: bars }).map((_, i) => (
          <div
            key={i}
            className={`h-4 w-1 transition-colors duration-500 ${
              i < lit ? tone : "bg-slate-700"
            }`}
          />
        ))}
      </div>
      <span className="font-mono text-xs tabular-nums text-slate-400">
        {Math.max(0, value)}
      </span>
    </div>
  );
}

function Chip({ active, onClick, children, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`rounded-sm border px-3 py-2 text-left font-mono text-xs uppercase tracking-wider transition-colors ${
        active
          ? "border-amber-400 bg-amber-400 text-slate-950"
          : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
      } disabled:opacity-40`}
    >
      {children}
    </button>
  );
}

function Bar({ label, score, note }) {
  const tone =
    score >= 7 ? "bg-emerald-400" : score >= 4 ? "bg-amber-400" : "bg-rose-500";
  return (
    <div className="border-t border-slate-800 py-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-slate-200">{label}</span>
        <span className="font-mono text-xs tabular-nums text-slate-400">
          {score}/10
        </span>
      </div>
      <div className="mt-2 h-1 w-full bg-slate-800">
        <div
          className={`h-1 ${tone}`}
          style={{ width: `${(score / 10) * 100}%` }}
        />
      </div>
      {note && <p className="mt-2 text-sm leading-relaxed text-slate-400">{note}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main                                                               */
/* ------------------------------------------------------------------ */

export default function BDRSparringPartner() {
  const [screen, setScreen] = useState("setup");
  const [channel, setChannel] = useState("call");
  const [track, setTrack] = useState("nashville");
  const [difficulty, setDifficulty] = useState("guarded");

  const [prospect, setProspect] = useState(null);
  const [log, setLog] = useState([]);
  const [patience, setPatience] = useState(100);
  const [turns, setTurns] = useState(0);
  const [outcome, setOutcome] = useState(null);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [showTells, setShowTells] = useState(false);
  const [card, setCard] = useState(null);

  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [log, busy]);

  const ch = CHANNELS[channel];
  const ev = EVENTS[track];
  const maxTurns = ch.turns;

  const agendaBlock = `THE EVENT BEING INVITED TO
${ev.label} - ${ev.date}, ${ev.venue}
Structure: ${ev.structure}
${ev.spotlight ? `${ev.spotlight}\n` : ""}Sponsors and their published roundtable topics:
${ev.sponsors.map((s) => `- ${s}`).join("\n")}
${ev.note ? `\nNote for the coach: ${ev.note}` : ""}`;

  function reset() {
    setScreen("setup");
    setProspect(null);
    setLog([]);
    setPatience(100);
    setTurns(0);
    setOutcome(null);
    setDraft("");
    setCard(null);
    setError(null);
  }

  async function start() {
    setBusy(true);
    setError(null);
    try {
      const system = `${CONTEXT}

You are generating a realistic prospect for a BDR training simulation.

${agendaBlock}

The prospect is a ${ev.seat} based in or near the event city. ${ev.detail}
Mood: ${DIFFICULTIES[difficulty].rule}
Channel: ${ch.label}. ${ch.seed}

Invent a plausible large enterprise headquartered in the event's state (real-sounding, not a household brand) and a plausible person. Do not use obviously fake placeholder names.

Return ONLY this JSON, no preamble, no markdown:
{
  "name": "First Last",
  "title": "their title",
  "company": "company name",
  "descriptor": "one short clause about the company - sector and rough scale",
  "backstory": "one sentence on why they are in this mood right now, visible only to the coach",
  "opening": "their first line, in character"
}`;
      const raw = await askClaude(system, "Generate the prospect and their opening line.");
      const p = parseJSON(raw);
      setProspect(p);
      setLog([{ role: "prospect", text: p.opening, tell: p.backstory }]);
      setPatience(100);
      setTurns(0);
      setOutcome(null);
      setCard(null);
      setScreen("live");
    } catch (e) {
      setError("Couldn't reach the prospect. Try starting again.");
    }
    setBusy(false);
  }

  async function send() {
    const text = draft.trim();
    if (!text || busy || outcome) return;
    const nextLog = [...log, { role: "bdr", text }];
    setLog(nextLog);
    setDraft("");
    setBusy(true);
    setError(null);

    const turnNow = turns + 1;
    const isLast = turnNow >= maxTurns;

    try {
      const system = `${CONTEXT}

You are role-playing ${prospect.name}, ${prospect.title} at ${prospect.company} (${prospect.descriptor}). ${prospect.backstory}

${agendaBlock}

Mood: ${DIFFICULTIES[difficulty].rule}
Channel: ${ch.label}.

HOW TO PLAY THIS PERSON
- Stay in character always. Never coach, never narrate, never break the fourth wall.
- Be brief. On a call, one or two sentences. In writing, the length a busy executive actually types.
- You do not know or care about Kodi Connect's internal reasoning. You only react to what the BDR says.
- You get pitched constantly. You are pattern-matched against scripts, false familiarity, flattery, and anything that sounds like it was read off a page.
- "Complimentary" makes you suspicious, not grateful. Probe it.
- You know your own field. If the BDR names sponsors or topics, react like someone who recognises them: you already use one of them, you evaluated another last year, you think two of them do the same thing, you have never heard of a third. Be specific and occasionally unimpressed.
- Once you understand the format, press on it the way a real executive would. Use whichever objections fit the moment: this sounds like vendor speed dating; that many sponsors is most of my evening; I don't want to be stuck one-on-one with a salesperson; am I going to end up in that many follow-up sequences afterwards; who exactly is sponsoring; what are the topics; how do I get out of a table that isn't relevant; is anyone senior actually attending; can I just come to the dinner.
- You respect: brevity, a specific reason you were picked, plain language, naming actual sponsors and topics rather than speaking in generalities, and a BDR who describes the rotation format straight without being asked.
- You punish: vagueness about what the evening involves, burying the sponsor rotations until late, calling it a peer networking dinner when most of it is sponsor time, feature-listing the venue, claiming every topic will be relevant to you, over-eagerness, more than two sentences in a row, and anyone who asks for your time before giving you a reason.
- If the BDR is honest and specific, warm up genuinely. Real people do open up. Do not be an unwinnable wall.

BRUSH-OFFS VERSUS REAL OBJECTIONS
- Early on, before the BDR has given you a reason to care, throw brush-offs rather than real objections. Use whichever fits: "send me something and I'll look at it", "I'm about to go into a meeting", "not interested", "you'd need to talk to my team", "how did you get my number". These are you trying to end the call, not you raising a genuine concern.
- A BDR who takes a brush-off at face value and immediately offers to email you a brochure has lost you. You will not read it. Let the call end politely and go nowhere.
- A BDR who acknowledges it briefly and keeps going with something specific earns another few seconds. Give them that.
- Only after they have actually made a case should you raise your real concerns - the format, the sponsor count, follow-up afterwards, whether the room is senior enough.

WHAT POSTURE YOU RESPOND TO
- You are put off by anyone who sounds like customer service: apologising for calling, asking permission to continue, hedging, over-thanking, or softening every sentence into a question.
- You are equally put off by anyone pushy: manufactured scarcity, pressure to decide now, or telling you that people like you are already signed up.
- What works on you is someone who sounds like they hold a comparable job: states the reason, assumes it is worth thirty seconds, and is visibly fine with a no.
- You respect a BDR who tells you this particular event may not be right for you. Almost nobody does that, and it makes everything else they said more believable.

PATIENCE
Current patience: ${patience}/100. Return patienceDelta as an integer from -40 to +25 reflecting how that last line landed for you personally.
Hang up, close the thread, or decline if patience reaches 0.

${isLast ? `THIS IS THE FINAL EXCHANGE. ${ch.resolve} Set 'end' accordingly.` : ""}

Return ONLY this JSON:
{
  "reply": "what you say next, in character",
  "patienceDelta": integer,
  "tell": "one short line on what you are actually thinking, for the coach",
  "end": null | "hangup" | "declined" | "accepted"
}`;

      const transcript = nextLog
        .map((m) => `${m.role === "bdr" ? "BDR" : prospect.name}: ${m.text}`)
        .join("\n");

      const raw = await askClaude(
        system,
        `Transcript so far:\n\n${transcript}\n\nExchange ${turnNow} of ${maxTurns}. Respond as ${prospect.name}. JSON only.`
      );
      const r = parseJSON(raw);
      const newPatience = Math.max(0, Math.min(100, patience + (r.patienceDelta || 0)));

      setLog((prev) => [...prev, { role: "prospect", text: r.reply, tell: r.tell }]);
      setPatience(newPatience);
      setTurns(turnNow);

      const ended = r.end || (newPatience <= 0 ? "hangup" : null) || (isLast ? "declined" : null);
      if (ended) {
        setOutcome(ended);
        grade([...nextLog, { role: "prospect", text: r.reply }], ended);
      }
    } catch (e) {
      setError("Line dropped. Send that again.");
    }
    setBusy(false);
  }

  async function grade(finalLog, ended) {
    setScreen("debrief");
    setCard(null);
    try {
      const system = `${CONTEXT}

You are a blunt, experienced sales coach reviewing one BDR practice rep. You are direct and specific. No flattery, no padding, no generic advice. Quote the BDR's own words back at them.

${agendaBlock}

The single hardest thing in this job is describing the format accurately and still making it attractive. The strongest move available is naming the rotating structure plainly and early - how many sponsors, how long each session runs, that topics are published in advance, and that the peer-only dinner comes after the sponsors leave - and then making the efficiency argument for why that beats the same number of separate vendor meetings.

The second strongest move is getting specific with this event's actual sponsors and topics, and then translating them into what they mean for this particular person. A feature is "eleven sponsors, ten minutes each." A benefit is "you'd get Salt on API security and Illumio on microsegmentation in the same evening, which is two of the three evaluations you just said are sitting on your desk." Apply the "so what?" test to every claim the BDR made: if a reasonable prospect could answer "so what?", the rep stopped at the feature.

Also grade posture. A BDR who sounds like customer service - apologising for calling, asking permission to continue, hedging, over-thanking - gets treated like customer service. What works is sounding like someone who holds a comparable job: states the reason, assumes it is worth thirty seconds, comfortable with a no, and helpful rather than deferential. Being willing to tell the prospect this event may not suit them is a strong signal, not a lost sale.

Note which objections were brush-offs and which were real. A brush-off arrives before the BDR has made any case - "send me some information", "I'm going into a meeting". The right handling is to acknowledge briefly and continue, not to rebut it and not to end the call by promising to email the brochure. Reps who treat a brush-off as a real objection lose calls they could have had.

Reward all of this heavily. Penalise: burying the format until pushed, vague reassurance like "no strings attached," describing it as a peer networking dinner when the middle of the evening is sponsor rotations, selling the venue instead of the evening, claiming every sponsor will be relevant to this particular prospect - Kodi's own materials do not claim that - and any manufactured urgency. Kodi's scarcity is real (two seats per table, a room capped by sponsor count), so inventing pressure is both unnecessary and damaging.

A weak yes is worse than a clean no here. The event is free and seats are capped at two per table, so a no-show costs a sponsor complaint. Grade the closing on whether the prospect actually committed to something concrete, not on whether the word yes was said.

Return ONLY this JSON:
{
  "overall": integer 0-100,
  "verdict": "one blunt sentence on how that rep went",
  "scores": [
    {"label": "Earning the first ten seconds", "score": 0-10, "note": "one or two sentences, specific"},
    {"label": "Holding peer posture", "score": 0-10, "note": "did they sound like a peer, like customer service, or like a pushy seller"},
    {"label": "Describing the format straight", "score": 0-10, "note": "..."},
    {"label": "Turning the agenda into a benefit", "score": 0-10, "note": "did they name real sponsors and topics and say what those mean for this person"},
    {"label": "Handling brush-offs", "score": 0-10, "note": "did they acknowledge and continue, or rebut, or fold and offer to email something"},
    {"label": "Landing a real commitment", "score": 0-10, "note": "concrete and likely to hold, or a soft yes that will evaporate"}
  ],
  "worked": ["two or three specific things the BDR did that actually moved the prospect"],
  "cost": ["two or three specific things that cost them, each quoting or naming the moment"],
  "rewrite": {
    "original": "the BDR's single weakest line, quoted exactly",
    "better": "how it should have been said",
    "why": "one sentence on why the rewrite works"
  },
  "drill": "one sentence: the single thing to practise before the next rep"
}`;

      const transcript = finalLog
        .map((m) => `${m.role === "bdr" ? "BDR" : prospect.name}: ${m.text}`)
        .join("\n");

      const raw = await askClaude(
        system,
        `Event: ${ev.label}. Channel: ${ch.label}. Prospect: ${prospect.name}, ${prospect.title} at ${prospect.company}. Difficulty: ${DIFFICULTIES[difficulty].label}. Outcome: ${ended}. Patience left: ${patience}/100.\n\nTranscript:\n\n${transcript}\n\nGrade this rep. JSON only.`
      );
      setCard(parseJSON(raw));
    } catch (e) {
      setError("Scorecard didn't come back. The transcript is still above.");
    }
  }

  /* ---------------------------- setup ---------------------------- */

  if (screen === "setup") {
    return (
      <div className="min-h-screen bg-slate-950 px-5 py-10 text-slate-100">
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
            Kodi Connect / BDR floor
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            The three seconds after they answer
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
            You get one shot to sound like a person rather than a script, and to describe an
            evening of sponsor rotations in a way that sounds worth their time. Pick a rep
            and go.
          </p>

          <div className="mt-10 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Channel
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {Object.entries(CHANNELS).map(([k, v]) => {
                  const Icon = v.icon;
                  return (
                    <button
                      key={k}
                      onClick={() => setChannel(k)}
                      className={`flex items-center gap-3 rounded-sm border px-4 py-3 transition-colors ${
                        channel === k
                          ? "border-amber-400 bg-slate-900"
                          : "border-slate-800 bg-slate-900 hover:border-slate-600"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          channel === k ? "text-amber-400" : "text-slate-500"
                        }`}
                      />
                      <span className="text-sm">{v.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Event you're inviting to
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {Object.entries(EVENTS).map(([k, v]) => (
                  <Chip key={k} active={track === k} onClick={() => setTrack(k)}>
                    {v.label}
                  </Chip>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {ev.venue}, {ev.date}. {ev.sponsors.length} sponsors on the agenda -
                the prospect knows who they are and will ask.
              </p>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Who you get
              </p>
              <div className="mt-3 space-y-2">
                {Object.entries(DIFFICULTIES).map(([k, v]) => (
                  <button
                    key={k}
                    onClick={() => setDifficulty(k)}
                    className={`flex w-full items-baseline gap-4 rounded-sm border px-4 py-3 text-left transition-colors ${
                      difficulty === k
                        ? "border-amber-400 bg-slate-900"
                        : "border-slate-800 bg-slate-900 hover:border-slate-600"
                    }`}
                  >
                    <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-amber-400">
                      {v.label}
                    </span>
                    <span className="text-sm text-slate-400">{v.note}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {error && (
            <p className="mt-6 flex items-center gap-2 text-sm text-rose-400">
              <AlertTriangle className="h-4 w-4" /> {error}
            </p>
          )}

          <button
            onClick={start}
            disabled={busy}
            className="mt-10 flex w-full items-center justify-center gap-2 rounded-sm bg-amber-400 px-6 py-4 font-mono text-sm uppercase tracking-widest text-slate-950 transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Connecting
              </>
            ) : (
              <>Start the rep</>
            )}
          </button>
          <p className="mt-3 text-center font-mono text-xs text-slate-600">
            {maxTurns} {ch.unit} - no retries mid-rep
          </p>
        </div>
      </div>
    );
  }

  /* ---------------------------- live ----------------------------- */

  if (screen === "live") {
    return (
      <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
        <div className="border-b border-slate-800 bg-slate-900 px-5 py-4">
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                  Line open
                </span>
              </div>
              <p className="mt-1 text-sm font-medium">{prospect.name}</p>
              <p className="text-xs text-slate-400">
                {prospect.title}, {prospect.company}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Patience
              </p>
              <div className="mt-1 flex justify-end">
                <Meter value={patience} />
              </div>
              <p className="mt-1 font-mono text-xs text-slate-600">
                {turns}/{maxTurns} {ch.unit}
              </p>
            </div>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-6">
          <div className="mx-auto max-w-2xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-widest text-slate-600">
              {ch.opener} {prospect.descriptor}
            </p>
            {log.map((m, i) => (
              <div key={i}>
                <p className="font-mono text-xs uppercase tracking-widest text-slate-600">
                  {m.role === "bdr" ? "You" : prospect.name.split(" ")[0]}
                </p>
                <p
                  className={`mt-1 leading-relaxed ${
                    m.role === "bdr" ? "text-amber-200" : "text-slate-100"
                  }`}
                >
                  {m.text}
                </p>
                {showTells && m.tell && (
                  <p className="mt-2 border-l-2 border-slate-700 pl-3 text-sm italic text-slate-500">
                    {m.tell}
                  </p>
                )}
              </div>
            ))}
            {busy && (
              <p className="font-mono text-xs uppercase tracking-widest text-slate-600">
                {prospect.name.split(" ")[0]} is thinking
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-slate-800 bg-slate-900 px-5 py-4">
          <div className="mx-auto max-w-2xl">
            {error && (
              <p className="mb-2 flex items-center gap-2 text-sm text-rose-400">
                <AlertTriangle className="h-4 w-4" /> {error}
              </p>
            )}
            <div className="flex items-end gap-3">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={2}
                placeholder={ch.inputHint}
                className="flex-1 resize-none rounded-sm border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder-slate-600 focus:border-amber-400 focus:outline-none"
              />
              <button
                onClick={send}
                disabled={busy || !draft.trim()}
                className="rounded-sm bg-amber-400 p-3 text-slate-950 transition-opacity hover:opacity-90 disabled:opacity-40"
              >
                {busy ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <button
                onClick={() => setShowTells((s) => !s)}
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500 hover:text-slate-300"
              >
                {showTells ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                {showTells ? "Hide what they're thinking" : "Show what they're thinking"}
              </button>
              <button
                onClick={reset}
                className="font-mono text-xs uppercase tracking-wider text-slate-600 hover:text-slate-400"
              >
                Abandon rep
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* --------------------------- debrief --------------------------- */

  const outcomeCopy = {
    hangup: ["They ended it", "text-rose-400"],
    declined: ["They passed", "text-amber-400"],
    accepted: ["They're in", "text-emerald-400"],
  }[outcome] || ["Rep over", "text-slate-400"];

  return (
    <div className="min-h-screen bg-slate-950 px-5 py-10 text-slate-100">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
          Debrief
        </p>
        <h2 className={`mt-2 text-3xl font-semibold tracking-tight ${outcomeCopy[1]}`}>
          {outcomeCopy[0]}
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          {prospect.name}, {prospect.title} at {prospect.company} - {ev.label},{" "}
          {ch.label}, {DIFFICULTIES[difficulty].label.toLowerCase()}
        </p>

        {!card && !error && (
          <p className="mt-10 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" /> Scoring the rep
          </p>
        )}

        {error && (
          <p className="mt-6 flex items-center gap-2 text-sm text-rose-400">
            <AlertTriangle className="h-4 w-4" /> {error}
          </p>
        )}

        {card && (
          <div className="mt-8">
            <div className="flex items-baseline gap-4 border-y border-slate-800 py-5">
              <span className="font-mono text-5xl tabular-nums text-amber-400">
                {card.overall}
              </span>
              <span className="text-sm leading-relaxed text-slate-300">
                {card.verdict}
              </span>
            </div>

            <div className="mt-6">
              {card.scores?.map((s, i) => (
                <Bar key={i} label={s.label} score={s.score} note={s.note} />
              ))}
            </div>

            {card.worked?.length > 0 && (
              <div className="mt-8">
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                  What moved them
                </p>
                <ul className="mt-3 space-y-2">
                  {card.worked.map((w, i) => (
                    <li key={i} className="text-sm leading-relaxed text-slate-300">
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {card.cost?.length > 0 && (
              <div className="mt-6">
                <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
                  What it cost you
                </p>
                <ul className="mt-3 space-y-2">
                  {card.cost.map((c, i) => (
                    <li key={i} className="text-sm leading-relaxed text-slate-300">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {card.rewrite && (
              <div className="mt-8 border border-slate-800 p-5">
                <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                  Say it like this instead
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-500 line-through">
                  {card.rewrite.original}
                </p>
                <p className="mt-3 leading-relaxed text-amber-200">
                  {card.rewrite.better}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {card.rewrite.why}
                </p>
              </div>
            )}

            {card.drill && (
              <p className="mt-6 border-l-2 border-amber-400 pl-4 leading-relaxed text-slate-200">
                {card.drill}
              </p>
            )}
          </div>
        )}

        <details className="mt-8 border-t border-slate-800 pt-4">
          <summary className="cursor-pointer font-mono text-xs uppercase tracking-widest text-slate-500 hover:text-slate-300">
            Full transcript
          </summary>
          <div className="mt-4 space-y-4">
            {log.map((m, i) => (
              <div key={i}>
                <p className="font-mono text-xs uppercase tracking-widest text-slate-600">
                  {m.role === "bdr" ? "You" : prospect.name.split(" ")[0]}
                </p>
                <p
                  className={`mt-1 text-sm leading-relaxed ${
                    m.role === "bdr" ? "text-amber-200" : "text-slate-300"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}
          </div>
        </details>

        <button
          onClick={reset}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-sm border border-slate-700 px-6 py-4 font-mono text-sm uppercase tracking-widest text-slate-200 transition-colors hover:border-amber-400 hover:text-amber-400"
        >
          <RotateCcw className="h-4 w-4" /> Run it again
        </button>
      </div>
    </div>
  );
}
