"use client";

import { useState } from "react";
import { profile } from "@/data/portfolio";
import { GmailIcon, OutlookIcon, MailIcon, CopyIcon} from "./Icons";

const WHAT = ["have a quick chat", "set up an interview", "send you the job description", "just say hi"];

const blank = "mx-0.5 rounded-none border-0 border-b-2 border-dashed border-accent bg-transparent px-1 text-center text-accent placeholder:text-muted/70 focus:border-solid focus:bg-accent/10 focus:outline-none";

type BlankProps = {
    label: string;
    placeholder: string;
    value: string;
    onChange: (v: string) => void;
    autoComplete?: string;
};

function Blank({ label, placeholder, value, onChange, autoComplete }: BlankProps) {
    return (
        <input
            aria-label={label}
            placeholder={placeholder}
            value={value}
            autoComplete={autoComplete}
            onChange={(e) => onChange(e.target.value)}
            style={{ width: `${Math.max(value.length, placeholder.length) + 2}ch` }}
            className={blank}
        />
    );
}

export default function SentenceContact() {
    const [name, setName] = useState("");
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [what, setWhat] = useState(WHAT[0]);
    const [copied, setCopied] = useState(false);

    const secondary = "cursor-pointer rounded-xl border border-line bg-bg px-4 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent";
    const n = name.trim();
    const c = company.trim();
    const r = role.trim();

    const subject = `Hello from ${n || "a recruiter"}${c ? ` at ${c}` : ""}`;
    const body = `Hi Nadun,\n\nI’m ${n || "…"} from ${c || "…"}. We’re hiring a ${r || "…"} and I’d love to ${what}.\n\nBest,\n${n}`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const enc = encodeURIComponent;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${enc(subject)}&body=${enc(body)}`;
    const outlook = `https://outlook.office.com/mail/deeplink/compose?to=${profile.email}&subject=${enc(subject)}&body=${enc(body)}`;

    async function copy() {
        try {
            await navigator.clipboard.writeText(`To: ${profile.email}\nSubject: ${subject}\n\n${body}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch { }
    }

    return (
        <div className="rounded-2xl border border-line bg-soft p-6 sm:p-7">
            <p className="mb-4 inline-flex items-center gap-2 text-sm text-muted">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {profile.status}
            </p>

            <p className="mb-6 text-xl leading-[2.3] tracking-tight sm:text-2xl sm:leading-[2.3]">
                Hi Nadun, I’m <Blank label="Your name" placeholder="your name" value={name} onChange={setName} autoComplete="name" /> from{" "}
                <Blank label="Your company" placeholder="company" value={company} onChange={setCompany} autoComplete="organization" />. We’re hiring a{" "}
                <Blank label="The role" placeholder="role" value={role} onChange={setRole} /> and I’d love to{" "}
                <select
                    aria-label="What you would like to do"
                    value={what}
                    onChange={(e) => setWhat(e.target.value)}
                    className={`${blank} cursor-pointer text-left [&>option]:text-zinc-900`}
                >
                    {WHAT.map((w) => (
                        <option key={w}>{w}</option>
                    ))}
                </select>
                .
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
                <a
                    href={gmail}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-3 font-semibold text-bg transition hover:opacity-85"
                ><GmailIcon />
                    Open in Gmail <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a href={outlook} target="_blank" rel="noopener noreferrer" className={secondary}><OutlookIcon /> Outlook</a>
                <a href={href} className={secondary}><MailIcon /> Email app</a>
                <button onClick={copy} className={secondary}><CopyIcon /> {copied ? "Copied ✓" : "Copy message"}</button>
            </div>

            <p className="mt-4 text-xs text-muted">Opens a ready-to-send email. Nothing is sent from this page.</p>
        </div>
    );
}