# 7 Crown Hotel Management Platform

This repository is being evolved from the original 7 Crown Hotel static website into a database-backed hotel reservation and management platform.

## Current status

- Existing public prototype: `hotel.html`, `rooms.html`
- Database foundation: `database/schema.sql`
- Backend framework: Laravel is planned for the application layer
- Database: MySQL/MariaDB during local development
- Payments: Paystack or Flutterwave hosted checkout; card details must never be stored by this application

## Development prerequisites

The current WAMP installation contains PHP 5.5.12, which is not compatible with current Laravel releases. Before installing the application layer, upgrade PHP to a supported version and install Composer.

Recommended local baseline:

- PHP 8.2 or newer
- Composer 2
- MySQL 8 or MariaDB 10.6+
- Node.js 20+ and npm
- Git

## Planned milestones

1. Establish the Laravel application and environment configuration.
2. Implement room types, rooms, guests, reservations, and payments.
3. Replace static booking interactions with server-side availability checks.
4. Add authentication, staff roles, and the operations dashboard.
5. Integrate payment test mode and transactional notifications.
6. Test, secure, document, and deploy through GitHub.

## Data model

The initial relational model is documented in `database/schema.sql`. It is deliberately designed around individual room inventory so the system can prevent double-booking and track maintenance or housekeeping status.

