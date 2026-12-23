# AEZ HI TECH 2.0

A modular static website for AEZ HI TECH, built with HTML, CSS, and native
JavaScript modules. It has no build step or runtime dependencies.

## Run locally

Serve the project directory with any static web server, then open its local URL.
For example:

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. Serving the site over HTTP is recommended because
modern browsers restrict JavaScript module imports on `file://` URLs.

## Project structure

```text
index.html
assets/
  css/
    style.css        Design tokens and global styles
    components.css   Page sections and reusable components
    responsive.css   Breakpoints and responsive layouts
    animations.css   Motion and reduced-motion preferences
  js/
    main.js          Application initialization
    navigation.js    Mobile menu and active-section behavior
    services.js      Service catalog, search, filters and enquiry selection
    enquiry.js       Client-side form validation and honest preview status
    i18n.js          Language, direction, theme and preference controls
    translations.js  English, Arabic and Hindi interface/catalog text
```

## Current features

- About, service highlights, a three-step approach, FAQs, leadership note, and
  enquiry sections.
- Searchable, filterable service directory with 52 service areas across six
  categories. Selecting an item adds it to the enquiry form.
- English, Arabic and Hindi UI with right-to-left layout for Arabic, plus
  persistent language and light/dark theme preferences.
- Responsive navigation, active section state, and reduced-motion support.

The enquiry form is a frontend preview and does not transmit submissions. Do
not show a submitted/success state until a secure backend or form provider is
configured. The AI assistant, planner, and booking flow are not connected.
Never put private API credentials in frontend JavaScript.

Have Arabic and Hindi wording reviewed by fluent speakers familiar with UAE
business terminology before publishing. Service names are informational and
should be checked against AEZ's actual offering.

The site can be deployed as a static website, including on GitHub Pages.