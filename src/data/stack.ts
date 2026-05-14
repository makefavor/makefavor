export type StackRow = { key: string; val: string }

export type StackGroup = {
  intro: string
  rows: StackRow[]
}

export const stackGroups: StackGroup[] = [
  {
    intro: '요즘 자주 쓰는 것들.',
    rows: [
      { key: 'Languages', val: 'TypeScript · Python · C/C++ · Dart' },
      { key: 'Frontend', val: 'React · Next.js · Flutter' },
      { key: 'Backend', val: 'Node.js · FastAPI · Flask' },
      { key: 'Data', val: 'PostgreSQL · PostGIS · Redis · pgvector' },
      { key: 'AI', val: 'LLM (Claude, GPT) · RAG · LlamaIndex' },
      { key: 'Infra', val: 'Vultr · AWS · Vercel · Cloudflare · Linux' },
    ],
  },
  {
    intro: '예전에 자주 썼던 것들.',
    rows: [{ key: 'Embedded', val: 'Android · Linux · OSEK · DSP (TI DM642)' }],
  },
]
