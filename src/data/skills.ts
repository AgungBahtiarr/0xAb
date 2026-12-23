import type { Lang } from '../i18n/utils';

/** Shown in the Expertise section and by the console's `skills` command. */
export const skills: Record<Lang, { dt: string; dd: string }[]> = {
  id: [
    { dt: 'Bahasa Pemrograman', dd: 'JavaScript, TypeScript, PHP, Python' },
    { dt: 'Frontend & Native', dd: 'Svelte, Astro, Native Shell (NSH)' },
    { dt: 'Backend & API', dd: 'Hono, Node.js, REST API, integrasi MikroTik' },
    { dt: 'Basis Data', dd: 'PostgreSQL (utama), MySQL, SQLite' },
    { dt: 'Perangkat Jaringan', dd: 'MikroTik, Huawei, Juniper (routing Layer 2 & Layer 3)' },
    { dt: 'Server & Virtualisasi', dd: 'Debian (bare-metal & Proxmox), DNS, Web Server' },
    { dt: 'Kontainer & Deploy', dd: 'Docker, Docker Compose, Nginx' },
    { dt: 'Otomatisasi & ML', dd: 'Alert jaringan otomatis, model ML pemilihan jalur L2' },
  ],
  en: [
    { dt: 'Languages', dd: 'JavaScript, TypeScript, PHP, Python' },
    { dt: 'Frontend & Native', dd: 'Svelte, Astro, Native Shell (NSH)' },
    { dt: 'Backend & APIs', dd: 'Hono, Node.js, REST APIs, MikroTik integration' },
    { dt: 'Databases', dd: 'PostgreSQL (primary), MySQL, SQLite' },
    { dt: 'Networking', dd: 'MikroTik, Huawei, Juniper (Layer 2 & Layer 3 routing)' },
    { dt: 'Servers & Virtualization', dd: 'Debian (bare-metal & Proxmox), DNS, Web Servers' },
    { dt: 'Containers & Deploy', dd: 'Docker, Docker Compose, Nginx' },
    { dt: 'Automation & ML', dd: 'Automated network alerts, ML L2 redundant pathing' },
  ],
};
