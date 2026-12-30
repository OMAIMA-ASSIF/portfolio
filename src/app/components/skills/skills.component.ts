import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeadingComponent } from '../shared/section-heading/section-heading.component';

interface Skill {
  name: string;
  icon?: string;
}

type SkillIcon = 'server' | 'sparkles' | 'database' | 'layout';

interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: SkillIcon;
  featured: boolean;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent],
  template: `
    <section id="skills" class="section-pad section-divider">
      <div class="container-shell">
        <app-section-heading
          before="EXP"
          highlight="ERT"
          after="ISE"
          subtitle="A stack chosen for"
          subtitleAccent="the problem"
          lead="Backend-first, with enough range to own the full delivery. I pick tools for the interaction they handle — not for the logo wall."
        />

        <div class="grid gap-5 lg:grid-cols-12">
          @for (group of groups; track group.id; let i = $index) {
            <article
              class="surface-card lift-card flex flex-col p-6 sm:p-7"
              [ngClass]="group.featured ? 'lg:col-span-7' : 'lg:col-span-5'"
            >
              <div class="flex items-start justify-between gap-4">
                <span
                  class="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  aria-hidden="true"
                >
                  @switch (group.icon) {
                    @case ('server') {
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <rect width="20" height="8" x="2" y="2" rx="2" />
                        <rect width="20" height="8" x="2" y="14" rx="2" />
                        <path d="M6 6h.01M6 18h.01" />
                      </svg>
                    }
                    @case ('sparkles') {
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
                        <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
                      </svg>
                    }
                    @case ('database') {
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <ellipse cx="12" cy="5" rx="9" ry="3" />
                        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
                        <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
                      </svg>
                    }
                    @case ('layout') {
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <rect width="18" height="18" x="3" y="3" rx="2" />
                        <path d="M3 9h18M9 21V9" />
                      </svg>
                    }
                  }
                </span>
                <span class="meta-mono">{{ (i + 1).toString().padStart(2, '0') }}</span>
              </div>

              <h3 class="font-display mt-5 text-[1.45rem] font-bold leading-tight tracking-[-0.025em] text-[var(--text)]">
                {{ group.title }}
              </h3>
              <p class="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-[var(--text-muted)]">
                {{ group.description }}
              </p>

              <div class="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
                @for (skill of group.skills; track skill.name) {
                  <span class="chip">
                    @if (skill.icon) {
                      <img [src]="'/assets/techs/' + skill.icon + '.png'" alt="" width="14" height="14" loading="lazy" decoding="async" />
                    }
                    {{ skill.name }}
                  </span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class SkillsComponent {
  readonly groups: SkillGroup[] = [
    {
      id: 'backend',
      title: 'Backend & distributed systems',
      description:
        'Service boundaries, synchronous and asynchronous messaging, identity and failure handling — the part of the stack I reach for first.',
      icon: 'server',
      featured: true,
      skills: [
        { name: 'Java', icon: 'java' },
        { name: 'Spring Boot', icon: 'spring' },
        { name: 'Spring Cloud' },
        { name: 'Apache Kafka' },
        { name: 'Keycloak / OIDC' },
        { name: 'gRPC', icon: 'grpc' },
        { name: 'OpenFeign' },
        { name: 'Resilience4j' },
        { name: 'REST APIs' },
        { name: 'Node.js', icon: 'nodejs' },
        { name: 'Express', icon: 'express' },
        { name: 'FastAPI', icon: 'fastapi' },
        { name: 'PHP', icon: 'php' },
        { name: 'C', icon: 'c' },
        { name: 'Linux', icon: 'linux' },
        { name: 'Celery', icon: 'celery' },
      ],
    },
    {
      id: 'ai',
      title: 'Applied AI & automation',
      description:
        'LLM features grounded in retrieval and tools, built as understandable pieces rather than magic prompts.',
      icon: 'sparkles',
      featured: false,
      skills: [
        { name: 'Python', icon: 'python' },
        { name: 'Spring AI' },
        { name: 'MCP' },
        { name: 'LangChain', icon: 'langchain' },
        { name: 'RAG' },
        { name: 'Qdrant', icon: 'qdrant' },
        { name: 'ChromaDB', icon: 'chromadb' },
        { name: 'Neo4j', icon: 'neo4j' },
        { name: 'Ollama', icon: 'ollama' },
        { name: 'Scikit-learn', icon: 'scikitlearn' },
        { name: 'Flask', icon: 'flask' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend & delivery',
      description:
        'Enough frontend range to ship the whole product — from typed interfaces to clean, responsive layouts.',
      icon: 'layout',
      featured: false,
      skills: [
        { name: 'Angular', icon: 'angular' },
        { name: 'React', icon: 'react' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'Tailwind CSS', icon: 'tailwind' },
        { name: 'HTML', icon: 'html' },
        { name: 'CSS', icon: 'css' },
        { name: 'Streamlit', icon: 'streamlit' },
        { name: 'Bootstrap', icon: 'bootstrap' },
      ],
    },
    {
      id: 'data',
      title: 'Data & cloud',
      description:
        'Persistence choices and packaging that stay understandable when something breaks.',
      icon: 'database',
      featured: true,
      skills: [
        { name: 'PostgreSQL', icon: 'postgresql' },
        { name: 'MySQL', icon: 'mysql' },
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'Redis', icon: 'redis' },
        { name: 'H2' },
        { name: 'Docker', icon: 'docker' },
        { name: 'AWS', icon: 'aws' },
      ],
    },
  ];
}
