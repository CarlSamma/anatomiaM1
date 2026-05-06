# SPEC.md - Anatomia Vet Cavallo

## 1. Concept & Vision

Un'app web progressiva (PWA) gratuita per l'apprendimento dell'anatomia veterinaria del cavallo, basata sulla lezione della Professoressa Botti. L'esperienza è naturale, organica e scientifica - come sfogliare un atlante anatomico moderno con il calore di un libro di testo tradizionale.

**Stack Tecnologico:**
- Framework: Next.js 14+ (App Router, TypeScript)
- Styling: Tailwind CSS
- Icons: Lucide React
- Storage: LocalStorage browser
- Offline: Service Worker con Workbox

## 2. Design Language

### Aesthetic Direction
"Naturale/Avanzato" - evoca un atlante naturalistico moderno con tocchi organici.

### Color Palette
```
Primary Green:    #1B4332 (header, sidebar background)
Secondary Green:  #2D6A4F (accenti, bottoni primari)
Warm Brown:       #8B7355 (elementi secondari, bordi)
Light Beige:      #F5F0E8 (sfondo principale)
Dark Text:        #2C3E2E (testo principale)
Muted Green:      #52796F (testo secondario)
```

### Typography
- **Headings:** System font stack (bold, semibold)
- **Body:** System font stack (regular, medium)
- **Anatomical terms:** Italic per enfasi

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64
- Sidebar width: 280px
- Content max-width: 1200px

### Motion Philosophy
- Transizioni fluide 200-300ms
- Hover states con scale e opacity
- Nessuna animazione excessiva

## 3. Layout & Structure

### Page Structure
```
┌────────────────────────────────────────────────────────┐
│ Sidebar (280px fixed)  │  Main Content Area            │
│ ┌──────────────────┐  │  ┌──────────────────────────┐  │
│ │ Logo + Title     │  │  │ Header (breadcrumb)     │  │
│ ├──────────────────┤  │  ├──────────────────────────┤  │
│ │ Navigation Menu  │  │  │ Content                  │  │
│ │ - Home           │  │  │ (scrollable)             │  │
│ │ - Moduli         │  │  │                          │  │
│ │ - Quiz           │  │  │                          │  │
│ │ - Glossario      │  │  │                          │  │
│ ├──────────────────┤  │  │                          │  │
│ │ Progress        │  │  │                          │  │
│ │ (stored local)  │  │  └──────────────────────────┘  │
│ └──────────────────┘  │                                 │
└────────────────────────────────────────────────────────┘
```

### Responsive Strategy
- Desktop: Full sidebar visible
- Tablet: Collapsible sidebar
- Mobile: Hamburger menu

## 4. Features & Interactions

### Core Features

**4.1 Home Dashboard**
- Cards per modulo didattico
- Progress bar per ogni modulo
- Quick access ai quiz recenti

**4.2 Moduli Didattici**
- Contenuto formattato dalla lezione
- Immagini anatomiche con hotspots
- Navigazione sezione per sezione
- Checkbox per marcare come "appreso"

**4.3 Quiz Interattivi**
- Multiple choice
- Drag & drop sequenze
- Risultati immediati
- Salvataggio punteggio in LocalStorage

**4.4 Glossario**
- Lista alfabetica di termini
- Ricerca full-text
- Toggle "appreso" / "da imparare"
- Filtro per categoria

### Interaction Details

**Hover States:**
- Cards: scale(1.02), shadow increase
- Links: color shift to lighter green
- Buttons: background darken 10%

**Click Feedback:**
- Ripple effect su bottoni
- Checkbox toggle con animation

**Navigation:**
- Sidebar click → page transition
- Breadcrumb click → go back
- Back button → previous page

## 5. Component Inventory

### Components List

| Component | Purpose | States |
|-----------|---------|--------|
| `<Sidebar>` | Navigation menu | default, collapsed |
| `<ModuleCard>` | Module preview card | default, hover, completed |
| `<AnatomyImage>` | Image with hotspots | default, zoomed, hotspot-active |
| `<QuizCard>` | Quiz preview card | default, hover, completed |
| `<QuizQuestion>` | Question with options | unanswered, answered, correct, incorrect |
| `<GlossaryTerm>` | Term with definition | default, expanded, learned |
| `<ProgressBar>` | Progress indicator | empty, partial, complete |
| `<SearchBar>` | Search input | empty, typing, results |
| `<Checkbox>` | Mark as learned | unchecked, checked |
| `<Breadcrumb>` | Navigation trail | default, clickable |

### Visual States

**ModuleCard:**
- Default: white bg, subtle shadow
- Hover: green border, scale 1.02
- Completed: checkmark icon, muted colors

**QuizCard:**
- Default: light beige bg
- Hover: brown border accent
- Completed: score badge

## 6. Technical Approach

### Architecture
```
/src
  /app
    /page.tsx              → Home dashboard
    /moduli/[slug]/page.tsx → Module content
    /quiz/[id]/page.tsx    → Quiz page
    /glossario/page.tsx    → Glossary
    /info/page.tsx         → Info page
    /layout.tsx            → App layout with sidebar
    /globals.css           → Tailwind + custom styles
  /components
    Sidebar.tsx
    ModuleCard.tsx
    AnatomyImage.tsx
    QuizCard.tsx
    GlossaryTerm.tsx
    ProgressBar.tsx
    Breadcrumb.tsx
  /lib
    content.ts            → Module content data
    storage.ts            → LocalStorage utilities
    types.ts              → TypeScript types
  /public
    /images               → Anatomical images
    manifest.json         → PWA manifest
    sw.js                 → Service worker
```

### Data Model
```typescript
interface Module {
  id: string;
  title: string;
  description: string;
  sections: Section[];
  imageUrl?: string;
}

interface Section {
  id: string;
  title: string;
  content: string; // Markdown/HTML content
}

interface Quiz {
  id: string;
  moduleId: string;
  questions: Question[];
}

interface Question {
  id: string;
  type: 'multiple-choice' | 'drag-drop';
  question: string;
  options: string[];
  correctAnswer: string | string[];
}

interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}

interface UserProgress {
  modules: Record<string, { completed: string[]; current: string }>;
  quiz: Record<string, { score: number; date: string }>;
  glossary: string[]; // learned terms
}
```

### LocalStorage Schema
```javascript
{
  "anatomia-vet-progress": {
    "modules": {
      "locomotore": { "completed": ["1.1", "1.3"], "current": "1.4" },
      "cardiovascolare": { "completed": [], "current": "2.1" },
      // ...
    },
    "quiz": {
      "q1": { "score": 80, "date": "2026-05-06" }
    },
    "glossary": ["eponuro", "tendine", "muscolo"]
  }
}
```

### PWA Configuration
- manifest.json with app icons
- Service Worker for offline support
- Cache all static assets

## 7. Content Structure

### Module 1: Apparato Locomotore
1.1 Scheletro e articolazioni
1.2 Muscoli del tronco
1.3 Arto toracico
1.4 Arto pelvico
1.5 Biomeccanica

### Module 2: Sistema Cardiovascolare
2.1 Aorta e rami principali
2.2 Arterie degli arti
2.3 Vene e ritorno venoso

### Module 3: Sistema Nervoso
3.1 Tessuto nervoso
3.2 Encefalo e midollo spinale
3.3 Meningi
3.4 Nervi spinali e plessi
3.5 Sistema nervoso autonomo

### Module 4: Organi di Senso
4.1 Occhio
4.2 Orecchio
4.3 Recettori gustativi e olfattivi