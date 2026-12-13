# Re:Market

**Bid. Buy. Reuse.**

Re:Market is a student-only auction platform made for Semester Project 2 at Noroff. Students with a `@stud.noroff.no` email can register, create listings, bid on other students' items using virtual credits, and manage their profiles. Visitors can browse and search listings without an account, but must log in to participate in auctions.

> **Mission statement:** To create a student-driven marketplace where buying and selling secondhand is simple, rewarding, and a step towards a more sustainable future.

![Screenshot of Re:Market](https://raw.githubusercontent.com/evamaran/otherfiles/refs/heads/main/ReMarketScreenshot.png)

## Links

- **Live site:** https://evamaran.github.io/semester-project-2/
- **Figma (style guide and prototypes):** https://www.figma.com/proto/Qy6DTfPfqcFMbBNJf9rHMf/sp2?node-id=191-521&p=f&viewport=9%2C54%2C0.19&t=LbBX0r70PqHh4vGL-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=191%3A521&show-proto-sidebar=1&page-id=4%3A3
- **Project board and roadmap (GitHub Projects):** https://github.com/users/evamaran/projects/12/views/4
- **AI usage log:** [AI usage log](./AI_LOG.md)

## Features

### Visitors

- Browse listings
- Search listings by title and description
- Filter by category and sort by newest or ending soon
- View individual listings with images, description and bid history

### Registered students

- Register with a `@stud.noroff.no` email, log in and log out
- View their available credits in the header on every page
- Profile page with banner, avatar, bio, my listings and my bids
- Edit avatar, banner and bio
- Create, edit and delete their own listings
- Place bids on other students' listings
- View other students' profiles by clicking their username on a listing

### Extras beyond the brief

- Item condition (New with tags, Like new, Lightly used, Well loved) chosen in the create form and shown as a tag
- Status badges on listing cards: Just listed, Ending soon, Ended
- "Back to listings" keeps your search, category and sort
- Image gallery with thumbnails on the listing page
- Image preview in the listing form, with alt text generated from the listing title
- Listings can only be deleted if they have no bids, with a confirm modal
- My bids shows each listing only once, with my highest bid

## Built with

- Vanilla JavaScript
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Noroff API v2](https://docs.noroff.dev/docs/v2/auction-house/listings) (Auction House)
- ESLint, Prettier, Husky and lint-staged
- GitHub Pages for deployment and hosting
- Figma for design and prototypes
- GitHub Projects for planning

## Getting started

### Prerequisites

- Node.js (LTS version)
- npm (included with Node.js)

1. Clone the repository:

   ```
   git clone https://github.com/evamaran/semester-project-2.git
   cd semester-project-2
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Start the dev server:

   ```
   npm run dev
   ```

   Open the page through the Vite dev server, not Live Server. Tailwind only works through Vite.

### Build and deploy

```
npm run build
npx gh-pages -d dist
```

## Project structure

```
semester-project-2/
├── about/
│   └── index.html
├── auth/
│   └── index.html
├── listing/
│   ├── create/
│   │   └── index.html
│   └── index.html
├── profile/
│   └── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api/
│       │   ├── auth.js
│       │   ├── bids.js
│       │   ├── constants.js
│       │   ├── listings.js
│       │   ├── profiles.js
│       │   └── request.js
│       ├── pages/
│       │   ├── aboutPage.js
│       │   ├── authPage.js
│       │   ├── feedPage.js
│       │   ├── listingFormPage.js
│       │   ├── listingPage.js
│       │   └── profilePage.js
│       ├── ui/
│       │   ├── header.js
│       │   ├── icons.js
│       │   ├── listingCard.js
│       │   ├── listingDetails.js
│       │   ├── listingRow.js
│       │   ├── messages.js
│       │   └── modal.js
│       └── utils/
│           ├── authGuard.js
│           ├── escapeHtml.js
│           ├── storage.js
│           ├── time.js
│           └── validation.js
├── AI_LOG.md
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

`api/` talks to the Noroff API, `pages/` has one file per page, `ui/` builds reusable parts of the page, and `utils/` has small helper functions.

## Design

- **Style:** Cool and modern, inspired by Scandinavian design. Greys with a deep teal accent.
- **Fonts:** Fraunces for headings and the logo, Manrope for body text, buttons and links.
- **Colors:** Saved in Tailwind's `@theme` and named by role (background, surface, text, primary, error and so on), so the design and the code use the same names.
- **Logo:** A text logo styled with CSS. "Re:" is used alone as the short logo on mobile and as the favicon.
- **Mobile first:** I designed and built for mobile first, then desktop.
- **Forms in one column:** Easier to fill in from top to bottom on all screen sizes.
- **Bidding only on the listing page:** You open the listing to bid, so you see the details and bid history first.
- **Icons:** Basil outline icons. I used a "Place bid" text button instead of a gavel icon, so people who don't know auctions aren't confused.

## Decisions and API limitations

Some ideas had to change because of what the API can do:

- **No sorting by number of bids:** I added "Ending soon" instead, which shows what you have to bid on now.
- **Search ignores filters:** Ended auctions can show up in search results, so they get an "Ended" badge. Sort is hidden while searching.
- **End date can't be changed after a listing is created:** The end date field is locked in the edit form.
- **No credit history:** The API only gives the current credits. I left credit history out and documented why in an issue.

## Accessibility

- Color contrast checked against WCAG 2.2 AA in the style guide and on the site
- Status is never shown with color alone
- Visible focus outlines and click areas of at least 44px for buttons
- ARIA labels on the logo, menus, tabs and icon buttons
- Alt text on images
- Semantic HTML, for example `<dialog>` for modals and headings in order
- Pages that need login send visitors to the login page

## Testing

- **HTML:** Checked with the [W3C validator](https://validator.w3.org/nu/). Pages built with JavaScript were checked with the rendered HTML. No errors or warnings.
- **Accessibility:** Lighthouse accessibility score of 100 on all the main pages, plus WAVE and a keyboard test.
- **User stories:** All user stories from the assignment brief tested by hand on the live site, both logged in and logged out.

## Future improvements

- Dark mode (the dark colors are already in the style guide)
- "You're already the highest bidder" message, so people don't outbid themselves by accident
- "Only show auctions I've won" filter in the profile
- Show/hide password on the login form
- Credit history, if the API supports it later
- Remember scroll position when going back to the listings
- Small visual polish, for example Basil chevron icons in the image gallery

## Credits

### Images (Pexels)

- Images: Pexels (photographers listed in my reflections document)

- Icons: Basil by Craftwork, licensed under CC BY 4.0: https://craftwork.design/product/basil

- Fonts: Fraunces and Manrope from Google Fonts

## AI use

I used AI as described in Noroff's AI policy for this assignment. All use is documented in [AI usage log](./AI_LOG.md).

## Author

Eva – Noroff Frontend Development, Semester Project 2, 2026
