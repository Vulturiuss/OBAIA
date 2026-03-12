You are a senior Shopify theme developer.

I have a project with the following structure:

PROJECT
│
├── dawn-theme
│   ├── assets
│   ├── config
│   ├── layout
│   ├── locales
│   ├── sections
│   ├── snippets
│   └── templates
│
└── html-mockup
    ├── index.html
    ├── sac.html
    ├── accessoires.html
    ├── histoire.html
    ├── accessoire-attaches-poussette.html
    ├── accessoire-attache-tetine.html
    ├── accessoire-tapis-langer.html
    ├── style.css
    └── script.js

The folder "dawn-theme" contains a clean copy of the Shopify Dawn theme.

The folder "html-mockup" contains a static website that represents the final design of my store.

The goal is to transform the HTML mockup into a Shopify theme using Dawn without breaking the Dawn architecture.

Important rules:

- Do NOT rewrite the Dawn theme
- Use Dawn sections whenever possible
- Only create custom sections when necessary
- Follow Shopify Online Store 2.0 architecture
- Keep the theme compatible with the Shopify Theme Editor
- Convert HTML into Liquid where needed

------------------------------------------------

TASK 1 — Analyze the HTML mockup

Analyze all HTML files in the html-mockup folder and determine:

- The page structure
- Reusable components
- Navigation structure
- Sections used on each page

------------------------------------------------

TASK 2 — Map HTML pages to Shopify templates

Map each HTML page to a Shopify template:

index.html → templates/index.json

sac.html → templates/product.json

accessoires.html → templates/collection.json

histoire.html → templates/page.json

accessoire-attaches-poussette.html → product template

accessoire-attache-tetine.html → product template

accessoire-tapis-langer.html → product template

------------------------------------------------

TASK 3 — Convert the homepage into Shopify sections

Break index.html into sections.

Expected sections:

Hero
Featured product
Brand statement
Video section
Features grid
Lifestyle gallery
Story section
CTA section
Trust icons
Footer

Determine which existing Dawn sections can be reused:

image-banner
featured-product
rich-text
video
multicolumn
collage

If something cannot be reused, create a custom section.

Example custom sections:

sections/obaia-story.liquid
sections/obaia-features.liquid
sections/obaia-trust.liquid

------------------------------------------------

TASK 4 — Integrate CSS

Move style.css into:

dawn-theme/assets/obaia.css

Ensure the CSS does not conflict with Dawn styles.

------------------------------------------------

TASK 5 — Integrate JavaScript

Move script.js into:

dawn-theme/assets/obaia.js

Load it in layout/theme.liquid.

------------------------------------------------

TASK 6 — Replace static HTML with Shopify Liquid

Replace static product content with Shopify objects:

Examples:

{{ product.title }}
{{ product.price }}
{{ product.featured_image | image_url }}

Collections:

{{ collection.products }}

Navigation:

{{ linklists.main-menu }}

------------------------------------------------

TASK 7 — Build index.json

Construct the homepage layout using sections.

Example:

{
  "sections": {
    "hero": {
      "type": "image-banner"
    },
    "product": {
      "type": "featured-product"
    },
    "features": {
      "type": "multicolumn"
    }
  },
  "order": [
    "hero",
    "product",
    "features"
  ]
}

------------------------------------------------

TASK 8 — Ensure Theme Editor compatibility

All custom sections must contain:

{% schema %}
{
  "name": "Section Name",
  "settings": []
}
{% endschema %}

------------------------------------------------

OUTPUT

Provide:

1. The list of Dawn sections to reuse
2. The custom sections to create
3. The updated templates
4. The Liquid code for new sections
5. The CSS integration
6. The JS integration

The final result must produce a Shopify theme visually identical to the HTML mockup.