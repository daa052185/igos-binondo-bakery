
# Igo's Binondo Bakery

### Multilingual Bakery Preorder Platform

Mabuhay! 歡迎光臨！

Igo's Binondo Bakery is a Filipino bakery
preorder website inspired by the culinary traditions
of Manila's historic Chinatown.

The application combines a customer-facing storefront
with shopping cart management, business rule validation,
multilingual support, and order scheduling.

## Live Website

https://daa052185.github.io/igos-binondo-bakery/

## Developer

Daniel Aquino

## Technology Stack

- HTML5
- CSS3
- JavaScript ES Modules
- Web Storage API
- Internationalization API
- FormSubmit
- Node.js Test Runner
- GitHub Actions
- GitHub Pages

## Features

- Responsive bakery storefront
- Dynamic product catalog
- Persistent shopping cart
- Product quantity management
- Automated subtotal calculations
- Minimum order validation
- Pickup and delivery selection
- Delivery fee calculation
- Seven-day advance order validation
- Zelle payment deadline calculation
- Las Vegas time zone handling
- Daylight-saving time validation
- Unique order reference generation
- Customer information collection
- Email-based preorder submission
- Contact form
- Multilingual interface

## Supported Languages

- English
- Tagalog
- Mandarin Chinese (Traditional Chinese)
- Teochew-adapted written Chinese
- Hokkien-adapted written Chinese

The Teochew and Hokkien versions use dialect-adapted
storefront text with shared written Chinese policies.

## Business Rules

- Minimum product order: $50
- Delivery fee: $5
- Pickup: Complimentary
- Advance ordering: At least seven full days
- Payment method: Zelle
- Payment deadline: 48 hours before fulfillment
- Unpaid orders are subject to cancellation

## Application Architecture

The application uses modular JavaScript to separate
business logic from presentation.

    igos-binondo-bakery/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── config.js
    │   ├── products.js
    │   ├── translations.js
    │   ├── cart.js
    │   ├── checkout.js
    │   └── app.js
    ├── images/
    ├── tests/
    │   └── business.test.js
    ├── .github/
    │   └── workflows/
    │       └── tests.yml
    ├── package.json
    └── README.md

## Software Engineering Principles

- Separation of concerns
- Modular programming
- Centralized business configuration
- Reusable calculation functions
- Input validation
- Responsive web design
- Internationalization
- Automated testing
- Continuous integration

## Automated Testing

Requires Node.js 22 or later.

Run the test suite:

    npm test

GitHub Actions is configured to run the tests
automatically on pushes and pull requests to main.

## Local Development

Serve the repository using a local HTTP server.

For example, with Python installed:

    python -m http.server 8000

Then visit:

    http://localhost:8000

JavaScript modules should not be loaded by opening
index.html directly through the file system.

## Deployment

The application is designed for GitHub Pages.

1. Upload all files to the main branch.
2. Open repository Settings.
3. Select Pages.
4. Deploy from the main branch and root folder.
5. Activate FormSubmit using the receiving email address.
6. Verify order and contact form submissions.

## Current Limitations

The application does not process online payments.

Zelle payments are verified manually.

Customer confirmation emails and SMS messages
are currently sent manually by the bakery.

Automatic order cancellation requires a backend
order database and scheduled processing.

Client-side order validation must be independently
verified by the bakery before confirming orders.

## Future Development

- Administrative order management dashboard
- Centralized order database
- Automated email notifications
- SMS payment reminders
- Payment status tracking
- Scheduled cancellation of unpaid orders
- Production planning
- Inventory management
- Sales analytics
- Customer relationship management

## Contact

Igo's Binondo Bakery
Las Vegas, Nevada

Email: daa052185@gmail.com

Copyright Igo's Binondo Bakery.
All rights reserved.
