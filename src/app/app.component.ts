import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RevealDirective } from './reveal.directive';
import { FlowerComponent } from './flower.component';
import { PetalsComponent } from './petals.component';
import { MonogramComponent } from './monogram.component';

interface Person {
  role: string;
  name: string;
  lines: string[];
}

interface WeddingEvent {
  title: string;
  date: string;
  time: string;
  note: string;
  calendarUrl: string;
}

const MUHURTHAM = new Date('2027-01-14T12:15:00+05:30');
const VENUE_QUERY = 'Sanman Regency, Lamina Cross, Nitte Parapady, Udupi, Karnataka 574110';

function calendarLink(title: string, start: string, end: string, details: string, location: string): string {
  const params = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${start}/${end}`, details, location });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RevealDirective, FlowerComponent, PetalsComponent, MonogramComponent],
  templateUrl: './invitation.html',
  styleUrl: './invitation.scss',
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('hero') hero?: ElementRef<HTMLElement>;
  @ViewChild('timeline') timeline?: ElementRef<HTMLElement>;
  @ViewChild('progress') progress?: ElementRef<HTMLElement>;
  @ViewChild('frame') frame?: ElementRef<HTMLElement>;

  readonly opening = signal(false);
  readonly opened = signal(false);
  readonly introDone = signal(false);

  readonly brideLetters = [...'Yashaswini'];
  readonly groomLetters = [...'Deekshith'];

  readonly bride: Person = {
    role: 'The Bride',
    name: 'Yashaswini',
    lines: [
      'D/o Smt. Vathsala & Sri Lokesh Bangera, Padubidri',
      'Granddaughter of Late Narayana Bangera Kudroli & Late Guruva Poojary',
      'Beloved sister of Nikshith, Padubidri',
    ],
  };

  readonly groom: Person = {
    role: 'The Groom',
    name: 'Deekshith',
    lines: [
      'S/o Smt. Leela & Late Nema Poojary, Mumbai',
      'Grandson of Smt. Kamalamma & Sri Manjappa Poojary, Sunkasale',
    ],
  };

  readonly inviteWords =
    'Request the pleasure of your company as we celebrate our wedding and begin a beautiful journey together.'.split(' ');

  readonly events: WeddingEvent[] = [
    {
      title: 'Mehendi',
      date: '12 January 2027',
      time: '6:30 PM onwards',
      note: 'at our residence',
      calendarUrl: calendarLink(
        'Mehendi · Yashaswini & Deekshith',
        '20270112T130000Z',
        '20270112T163000Z',
        'Mehendi celebration, 6:30 PM onwards at our residence.',
        'Padubidri',
      ),
    },
    {
      title: 'Wedding Ceremony',
      date: 'Thursday, 14 January 2027',
      time: 'Muhurtham · 12:15 PM',
      note: 'Abhijit Lagnam',
      calendarUrl: calendarLink(
        'Wedding · Yashaswini & Deekshith',
        '20270114T064500Z',
        '20270114T103000Z',
        'Muhurtham at 12:15 PM (Abhijit Lagnam).',
        VENUE_QUERY,
      ),
    },
  ];

  readonly venue = {
    name: 'Sanman Regency',
    lines: ['Lamina Cross, Nitte Parapady', 'Udupi District – 574110'],
    directions: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE_QUERY)}`,
  };
  readonly mapUrl: SafeResourceUrl;

  private readonly now = signal(Date.now());
  readonly countdown = computed(() => {
    const diff = Math.max(0, MUHURTHAM.getTime() - this.now());
    return {
      done: diff === 0,
      units: [
        { label: 'Days', value: Math.floor(diff / 86_400_000) },
        { label: 'Hours', value: Math.floor(diff / 3_600_000) % 24 },
        { label: 'Minutes', value: Math.floor(diff / 60_000) % 60 },
        { label: 'Seconds', value: Math.floor(diff / 1000) % 60 },
      ],
    };
  });

  private timer?: ReturnType<typeof setInterval>;
  private rafPending = false;
  private readonly onScroll = () => {
    if (this.rafPending) return;
    this.rafPending = true;
    requestAnimationFrame(() => {
      this.rafPending = false;
      this.updateScrollEffects();
    });
  };

  constructor(
    private zone: NgZone,
    sanitizer: DomSanitizer,
  ) {
    this.mapUrl = sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.google.com/maps?q=${encodeURIComponent(VENUE_QUERY)}&output=embed`,
    );
  }

  ngOnInit(): void {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.body.classList.add('locked');
    this.timer = setInterval(() => this.now.set(Date.now()), 1000);
    // ?open skips the envelope (handy for sharing a direct link)
    if (new URLSearchParams(location.search).has('open')) this.open();
  }

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
    });
    this.updateScrollEffects();
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    document.body.classList.remove('locked');
  }

  open(): void {
    if (this.opening()) return;
    this.opening.set(true);
    setTimeout(() => {
      this.opened.set(true);
      document.body.classList.remove('locked');
    }, 1500);
    setTimeout(() => this.introDone.set(true), 3600);
  }

  scrollToContent(): void {
    document.getElementById('families')?.scrollIntoView({ behavior: 'smooth' });
  }

  pad(n: number): string {
    return n.toString().padStart(2, '0');
  }

  private updateScrollEffects(): void {
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const max = document.documentElement.scrollHeight - vh;

    this.progress?.nativeElement.style.setProperty('--p', `${max > 0 ? scrollY / max : 0}`);
    this.frame?.nativeElement.style.setProperty('--rot', `${scrollY * 0.12}deg`);

    if (this.hero) {
      const p = Math.min(1, scrollY / vh);
      this.hero.nativeElement.style.setProperty('--hp', `${p}`);
    }

    if (this.timeline) {
      const r = this.timeline.nativeElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.7 - r.top) / r.height));
      this.timeline.nativeElement.style.setProperty('--tp', `${p}`);
    }
  }
}
