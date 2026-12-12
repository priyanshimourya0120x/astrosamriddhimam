# Samreddhe Singh – Consultation Website

A responsive Flask website for Astrology, Numerology and Vastu consultations. This redesign includes an image-led editorial hero, premium ivory-and-champagne light theme, floating capsule navigation, responsive 3D-inspired service cards, animated counters, reveal transitions, optional interface sounds, a consultation booking-request page with a live countdown to the visitor's selected date, contact enquiries and the existing protected admin dashboard.

## Main pages

- `/` – Home / landing page
- `/about` – About Samreddhe
- `/services` – Active consultation services managed from admin
- `/contact` – General enquiry form
- `/booking` – Booking request form with preferred date and time
- `/admin/login` – Protected admin login
- `/admin` – Enquiry, service and testimonial management

## Run locally on Windows PowerShell

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python run.py
```

Open `http://127.0.0.1:5000`.

## Booking behaviour

The booking form saves the visitor's preferred date and time inside the enquiry message and stores the request in the same enquiry table used by the admin dashboard. The countdown is a live visual countdown to the date selected by the visitor; it is **not** a real-time availability checker or confirmed appointment. The team must contact the visitor to confirm the slot.

## Admin credentials and deployment

Open `/admin/login`. For local development only, the default credentials are `admin` / `ChangeMe123!`. Set unique `ADMIN_USERNAME`, strong `ADMIN_PASSWORD` and a long random `SECRET_KEY` in the host environment before public deployment.

For Vercel, configure a persistent MySQL database using `DATABASE_URL`. Vercel's `/tmp` SQLite fallback is temporary and is not suitable for storing real enquiries. Example:

```text
mysql+pymysql://USER:PASSWORD@HOST:PORT/DB_NAME?charset=utf8mb4
```

URL-encode special characters in credentials. Then redeploy.

## Vercel deployment

The project includes `api/index.py` and `vercel.json`. Import the repository root into Vercel and deploy using the included configuration. Set environment variables in Project → Settings → Environment Variables:

- `SECRET_KEY`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `DATABASE_URL`

Make sure Vercel Deployment Protection is disabled for the production deployment if visitors should open the public website without signing into Vercel.

## Content and image notes before publishing

- The homepage currently displays the requested marketing figures **12,000+ happy clients** and **8+ years' experience**. Confirm that these figures are accurate and approved before publishing them as factual claims.
- The image treatments use remote Unsplash image URLs as visual placeholders. Replace them with approved brand photography / Samreddhe's approved portrait for the final live site.
- Publish client testimonials only with each client's permission.
- Add a privacy policy before collecting real customer enquiries.
- Configure database backups and restrict admin credentials.

## Sound and motion

The interface includes subtle reveal / hover transitions, count-up stats and an optional sound toggle. Sound is off by default and starts only after a visitor explicitly enables it. Reduced-motion preferences are respected.


## Premium light editorial redesign
- Set the experience to light mode only with ivory, cream, white, beige and champagne-gold styling.
- Rebuilt the navigation as a floating rounded capsule with stronger, readable labels.
- Added six default consultation cards, soft 3D depth, glass surfaces, responsive image compositions and editorial typography.
- Added social/contact icon links and a celestial video reference link.
- Kept client feedback dynamic: only reviews entered and published through the admin panel appear publicly; no fictional client names or reviews are seeded.
- Expanded Home, About, Services, Booking and Contact pages with additional content sections.
- Added four differently shaped hero images and additional visual cards.
- Added client testimonial ratings (1–5 stars) in the admin testimonial form.
- Existing testimonial records are upgraded with a default rating of 5 when the app starts.
- Client names and testimonials are displayed only when entered and published from the admin dashboard. Add only genuine feedback with permission.
- Booking requests remain requests until the team confirms availability.
