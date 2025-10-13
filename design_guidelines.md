# Excel Automation Tool - Design Guidelines

## Design Approach: Modern SaaS Productivity

**Selected Framework**: Linear-inspired productivity aesthetic with Stripe's color restraint
**Rationale**: Utility-focused financial data processing tool requiring clarity, efficiency, and professional credibility. Users need to trust the tool with their accounting data, making clean, predictable interfaces essential.

**Core Principles**:
- Clarity over decoration: Every element serves a functional purpose
- Data visibility: Tables and results are the hero, not flashy graphics
- Progressive disclosure: Complex processes broken into clear, digestible steps
- Trust through simplicity: Professional appearance without unnecessary embellishment

---

## Color Palette

### Light Mode
- **Background**: 0 0% 98% (near-white base)
- **Surface**: 0 0% 100% (pure white cards)
- **Border**: 220 13% 91% (subtle gray borders)
- **Primary**: 221 83% 53% (professional blue for actions)
- **Text Primary**: 222 47% 11% (near-black)
- **Text Secondary**: 215 16% 47% (muted gray)
- **Success**: 142 71% 45% (processing complete)
- **Error**: 0 84% 60% (validation issues)

### Dark Mode
- **Background**: 224 71% 4% (deep blue-black)
- **Surface**: 226 55% 8% (elevated cards)
- **Border**: 220 13% 18% (subtle separation)
- **Primary**: 221 83% 53% (consistent blue)
- **Text Primary**: 210 40% 98% (near-white)
- **Text Secondary**: 215 20% 65% (muted blue-gray)
- **Success**: 142 71% 45% (unchanged)
- **Error**: 0 84% 60% (unchanged)

---

## Typography

**Font Stack**: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

**Hierarchy**:
- H1 (Page Title): text-3xl font-semibold tracking-tight
- H2 (Section Headers): text-xl font-semibold
- H3 (Card Titles): text-lg font-medium
- Body (Default): text-base font-normal
- Caption (Metadata): text-sm text-secondary
- Code/Data: font-mono text-sm (for Excel column names, file names)

---

## Layout System

**Spacing Scale**: Tailwind units of 2, 4, 6, 8, 12, 16 (p-4, gap-6, mb-8, py-12, etc.)

**Container Strategy**:
- Main container: max-w-5xl mx-auto px-4 (focused width for data tools)
- Content padding: py-12 desktop, py-8 mobile
- Card spacing: p-6 desktop, p-4 mobile
- Component gaps: gap-6 for major sections, gap-4 for related elements

**Grid Usage**:
- Single column for upload and processing flow (avoid distraction)
- Two-column split for results view: schedule list (left) + detail view (right) on desktop
- Always stack to single column on mobile

---

## Component Library

### File Upload Zone
- Large dropzone area: min-h-64 with dashed border-2
- Prominent upload icon (cloud-upload) at 48px size
- Clear instruction text: "Drop Excel file here or click to browse"
- File type indicator: ".xlsx files only" in muted text
- Drag-over state: bg-primary/5 with solid border-primary

### Processing Status
- Stepper component showing: Upload → Process → Generate → Download
- Active step: bg-primary text-white
- Completed step: bg-success with checkmark icon
- Pending step: bg-surface border-border text-secondary
- Progress bar (indeterminate) during processing: thin 2px bar with primary color

### Data Table Display
- Clean table with alternating row backgrounds (zebra striping very subtle)
- Fixed header on scroll for large datasets
- Monospace font for numerical columns (Debit, Credit, Balance)
- Right-align numbers, left-align text
- Highlight totals row with bg-surface border-t-2 font-semibold

### Summary Cards
- Each schedule displays as a card: p-6 bg-surface rounded-lg border
- Schedule name: text-lg font-medium
- Total balance: text-2xl font-semibold (green for positive, red for negative)
- Row count indicator: text-sm text-secondary
- Click to expand/view details interaction

### Buttons & Actions
- Primary action (Process File): bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-md font-medium
- Secondary action (Download): border-2 border-border hover:bg-surface px-6 py-2.5
- Icon buttons (view, refresh): p-2 hover:bg-surface rounded-md
- Download button includes download icon + file size indicator

---

## Page Structure

### Main Upload View
1. **Header**: Tool title, subtitle explaining purpose (py-8)
2. **Upload Section**: Large dropzone centered (my-12)
3. **Instructions Card**: Step-by-step guide below upload, collapsible (p-6 bg-surface)
4. **Sample Data**: Show expected TB sheet format in small table preview

### Processing View
1. **Status Header**: Current step displayed prominently
2. **Progress Indicators**: Stepper + progress bar
3. **Activity Log**: Real-time processing messages in scrollable container (max-h-64)
4. **Cancel Option**: Secondary button to abort process

### Results View
1. **Summary Header**: Success message + overall stats (total schedules processed)
2. **Schedule Grid**: Cards showing each schedule's summary (grid-cols-1 md:grid-cols-2 gap-6)
3. **Action Bar**: Download processed file button (sticky bottom on mobile)
4. **Detailed Table View**: Expandable sections for each schedule showing all rows

---

## Micro-interactions

**Minimal Animation Budget**:
- File upload: Gentle scale-up on drag-over (scale-102)
- Processing: Smooth progress bar animation only
- Success state: Simple checkmark fade-in (200ms)
- Card hover: Subtle lift with shadow transition (150ms)
- NO scroll animations, parallax, or decorative motion

---

## Images

**No Hero Image**: This is a utility tool - file upload interface is the primary focus

**Icon Usage**:
- Material Icons for all UI elements (via CDN)
- Upload: cloud_upload
- Processing: autorenew (spinning)
- Success: check_circle
- Download: download
- Error: error_outline
- Excel file: description (document icon)

**Visual Assets**:
- Sample TB table screenshot: Show in instructions section as reference
- Empty state illustration: Simple icon + text when no file uploaded (not a full illustration, just iconography)

---

## Accessibility & Responsive

- All form controls labeled with sr-only text for screen readers
- Processing status announced via aria-live regions
- Keyboard navigation for all interactive elements (tab order logical)
- Focus indicators: 2px ring-offset-2 ring-primary
- Mobile: Full-width buttons, increased touch targets (min-h-12), stacked layouts
- Error messages: Clear, actionable, with error icons
- Dark mode toggle in header (preserves user preference)

---

## Trust & Professional Elements

- File security notice: "Files processed locally, not stored on servers"
- Format validation feedback: Immediate Excel structure validation
- Error recovery: Clear messages if TB sheet missing or columns incorrect
- Processing transparency: Show what's happening at each step
- Data preservation: Original TB sheet remains unchanged in output