import {
  AppWindow,
  Braces,
  Cable,
  Cloud,
  Cpu,
  Globe,
  KeyRound,
  MonitorDot,
  Network,
  Package,
  Plug,
  Radio,
  Repeat,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { skillGroups } from '../data/skills';
import { SectionHeader } from './SectionHeader';
import { StaggerGroup, StaggerItem } from './Reveal';

// Brand marks from Simple Icons, rendered as a CSS mask so they take the text colour.
const brandSlug = {
  Python: 'python',
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  FastAPI: 'fastapi',
  Django: 'django',
  'Node.js': 'nodedotjs',
  'Express.js': 'express',
  Angular: 'angular',
  React: 'react',
  MySQL: 'mysql',
  PostgreSQL: 'postgresql',
  MongoDB: 'mongodb',
  JWT: 'jsonwebtokens',
  Docker: 'docker',
  Git: 'git',
  Postman: 'postman',
};

// Concepts without a brand mark get a matching line icon.
const lineIcon = {
  SCADA: MonitorDot,
  WebSCADA: Globe,
  OPC: Network,
  'OPC UA': Network,
  Modbus: Cable,
  FINS: Cable,
  'PLC data acquisition': Cpu,
  IIoT: Radio,
  '21 CFR Part 11': ShieldCheck,
  'LabVIEW Connectivity': Plug,
  AWS: Cloud,
  'REST APIs': Braces,
  RBAC: Users,
  PyInstaller: Package,
  'Windows Services': AppWindow,
  Agile: Repeat,
};

function SkillIcon({ name }) {
  const slug = brandSlug[name];
  if (slug) {
    const url = `url(https://cdn.simpleicons.org/${slug})`;
    return (
      <span
        aria-hidden="true"
        className="block h-4 w-4 shrink-0 bg-current"
        style={{
          maskImage: url,
          WebkitMaskImage: url,
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
        }}
      />
    );
  }
  const Icon = lineIcon[name] || KeyRound;
  return <Icon aria-hidden="true" size={16} strokeWidth={1.75} className="shrink-0" />;
}

const pad = (n) => String(n).padStart(2, '0');

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <SectionHeader
          kicker="04 / Toolkit"
          title={
            <>
              The <span className="text-accent-500">stack</span> I reach for.
            </>
          }
          lead="Backend-first, frontend-fluent. Comfortable across the full pipeline — from database schema to React component to AWS deploy."
        />

        <StaggerGroup className="mt-16 border-b border-ink-700">
          {skillGroups.map((group, gi) => (
            <StaggerItem key={group.label}>
              <div className="grid gap-6 border-t border-ink-700 py-8 sm:py-10 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4 lg:col-span-3">
                  <span className="font-mono text-xs text-accent-400">{pad(gi + 1)}</span>
                  <h3 className="mt-2 font-display text-xl text-bone-50 sm:text-2xl">{group.label}</h3>
                </div>

                <ul className="flex flex-wrap gap-x-8 gap-y-4 md:col-span-8 lg:col-span-9 md:pt-6">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group/item flex items-center gap-2.5 text-bone-200 transition-colors duration-200 hover:text-bone-50"
                    >
                      <span className="flex text-bone-400 transition-colors duration-200 group-hover/item:text-accent-400">
                        <SkillIcon name={item} />
                      </span>
                      <span className="text-[15px]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
