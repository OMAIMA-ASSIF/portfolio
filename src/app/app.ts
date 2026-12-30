import { AfterViewInit, Component, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ParticipationComponent } from './components/participation/participation.component';
import { CommunityComponent } from './components/community/community.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { CertificationsComponent } from './components/certifications/certifications.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { LightboxComponent } from './components/shared/lightbox/lightbox.component';
import { SectionHeadingComponent } from './components/shared/section-heading/section-heading.component';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HomeComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ParticipationComponent,
    CommunityComponent,
    ExperienceComponent,
    CertificationsComponent,
    ContactComponent,
    FooterComponent,
    LightboxComponent,
    SectionHeadingComponent,
  ],
  template: `
    <app-navbar [activeSection]="activeSection"></app-navbar>

    <main class="relative">
      <!-- Original background effect: pulsing pink/purple glows + fading grid -->
      <div class="site-backdrop" aria-hidden="true">
        <div class="site-glow site-glow--pink"></div>
        <div class="site-glow site-glow--purple"></div>
        <div class="site-grid"></div>
      </div>

      <app-home></app-home>
      <app-about></app-about>
      <app-skills></app-skills>
      <app-projects></app-projects>

      <section id="community" class="section-pad section-divider">
        <div class="container-shell">
          <app-section-heading
            before="COMM"
            highlight="UN"
            after="ITY"
            subtitle="Learning in public, building"
            subtitleAccent="together"
            lead="Hackathons sharpen how I solve problems under constraints; tech communities are where I share what I learn and help events happen."
          />

          <app-participation></app-participation>
          <app-community></app-community>
        </div>
      </section>

      <app-experience></app-experience>
      <app-certifications></app-certifications>
      <app-contact></app-contact>
    </main>

    <app-footer></app-footer>
    <app-lightbox></app-lightbox>
  `,
})
export class App implements AfterViewInit, OnDestroy {
  private readonly themeService = inject(ThemeService);

  activeSection = 'home';

  private readonly sectionIds = [
    'home',
    'about',
    'skills',
    'projects',
    'community',
    'experience',
    'certifications',
    'contact',
  ];

  private readonly onScroll = (): void => this.updateActiveSection();

  ngAfterViewInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll, { passive: true });
    this.updateActiveSection();
    setTimeout(this.onScroll, 150);
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
  }

  private updateActiveSection(): void {
    const marker = 160;
    let current = this.sectionIds[0];

    for (const id of this.sectionIds) {
      const element = document.getElementById(id);
      if (element && element.getBoundingClientRect().top <= marker) {
        current = id;
      }
    }

    this.activeSection = current;
  }
}
