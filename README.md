# Memorable events by Surya 🌟

A complete, production-ready, dark-luxury static website for **Memorable events by Surya**, optimized for zero-cost hosting on Cloudflare Pages. Built with Astro, Tailwind CSS, TypeScript, and Content Collections.

---

## 1. Verified Business Context & Exact NAP Details

- **Business Name:** `Memorable events by Surya`
- **Category:** `Event Planning Service`
- **Description:** `Memorable Events is your trusted partner for planning and organizing unforgettable celebrations. We specialize in creating beautifully planned events tailored to your vision, style, and budget. From birthdays and anniversaries to weddings, engagements, private parties, and special occasions, we take care of every detail to make your event seamless and memorable. Our services include event decoration, theme planning, venue coordination, and customized event arrangements. At Memorable Events, we believe every occasion deserves to be special, and we are committed to delivering creative ideas, quality service, and memorable experiences. Let us turn your special moments into lasting memories!`
- **Address:** `Sarjapur Main Road, Kodathi Gate, Bengaluru, Karnataka 560035, India`
- **Service Areas:** `Sarjapur Road`, `Kodathi`, `Bellandur`, `Marathahalli`, `Carmelaram`, `Bengaluru`
- **Phone Number:** `89710 23674` (`tel:+918971023674`)
- **Primary WhatsApp Link:** `https://wa.me/918971023674`
- **Google Review Link:** `https://g.page/r/CWCBL7vqB-GsEAE/review` (Place ID: `ChIJM5ZRcqkTrjsRYIEvu-oH4aw`)
- **Operating Hours:** `Open Daily, 9:00 AM – 10:00 PM`

---

## 2. Quick Setup & Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview static production build
npm run preview
```

---

## 3. Web3Forms Setup (Lead Capture Form)

The consultation form in [QuoteForm.astro](file:///d:/MemorableEvents/src/components/QuoteForm.astro) is pre-configured to send email leads via Web3Forms without requiring a backend server.

1. Obtain your free access key at **[web3forms.com](https://web3forms.com/)** (enter the email where you want to receive inquiries).
2. Open [src/components/QuoteForm.astro](file:///d:/MemorableEvents/src/components/QuoteForm.astro#L4).
3. Replace the placeholder:
   ```ts
   const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";
   ```
   with your actual key:
   ```ts
   const WEB3FORMS_ACCESS_KEY = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx";
   ```
4. Submissions will automatically include anti-spam honeypot protection, customer phone/WhatsApp, occasion type, guest count, Bengaluru venue location, and event notes.

---

## 4. How to Add New Events & Photos

Adding a new event case study takes less than 2 minutes:

1. Open [src/content/events/_template.md](file:///d:/MemorableEvents/src/content/events/_template.md).
2. Duplicate it and rename the copy to your new event slug (e.g. `bellandur-rooftop-sangeet.md` — make sure to remove the leading underscore `_`).
3. Fill in the frontmatter:
   ```yaml
   title: "White & Gold Luxury Reception"
   description: "A summary of the celebration design and experience."
   category: "Weddings & Engagements" # Choose from the 4 valid categories
   date: "2025-02-14"
   location: "Sarjapur Road, Bengaluru"
   client: "Host Names"
   guestCount: 300
   featuredImage: "/images/events/your-cover.jpg" # Or an external image URL
   galleryImages:
     - "/images/events/photo1.jpg"
     - "/images/events/photo2.jpg"
   highlights:
     - "Custom 30ft entrance arch"
     - "Synchronized golden uplighting"
   testimonial:
     quote: "Client review text..."
     author: "Client Name"
     relation: "Host"
   ```
4. Allowed categories:
   - `'Weddings & Engagements'`
   - `'Birthdays & Anniversaries'`
   - `'Private Parties'`
   - `'Event Decoration & Themes'`
5. Add markdown paragraphs below the frontmatter for the story.
6. The new event will automatically be included in the homepage filter grid, sitemap, and dynamic route at `/portfolio/your-event-slug/`!

---

## 5. Cloudflare Pages Deployment (Zero-Cost Hosting)

1. Push your repository to GitHub or GitLab.
2. In the **Cloudflare Dashboard**, navigate to **Compute (Workers) > Pages > Connect to Git**.
3. Select your repository and configure the build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** `20` or `22` (set environment variable `NODE_VERSION=20` if prompted)
4. Click **Save and Deploy**. Your site will be live on a fast global edge network for free!

---

## 6. Live Google Reviews Setup (Optional Automated Sync)

[GoogleReviews.astro](file:///d:/MemorableEvents/src/components/GoogleReviews.astro) is wired with your Google Business Place ID (`ChIJM5ZRcqkTrjsRYIEvu-oH4aw`) and direct review link (`https://g.page/r/CWCBL7vqB-GsEAE/review`).

- By default, it displays the Google Reviews header with direct **Read on Google** and **Write a Google Review** links plus your curated client reflections.
- To pull live Google reviews automatically during static builds, add an environment variable `GOOGLE_PLACES_API_KEY` in Cloudflare Pages (or a local `.env` file) with the Google **Places API (New)** enabled.
