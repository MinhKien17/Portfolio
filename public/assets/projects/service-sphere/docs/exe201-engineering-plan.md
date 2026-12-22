# EXE201 · Engineering WBS & Milestone Task Plan

> Converted from the original EXE201 engineering work breakdown sheet (Service Sphere Plan 2.xlsx, Oct 15 – Nov 7, 2025) for in-browser reading.

## Summary

- **Total Scoped Tasks:** 94 engineering tasks across 3 milestones (M1 Core Backend & Auth, M2 Orders & Payment Flow, M3 Testing, Optimization & Handover)
- **Track Split:** 62 Backend (Spring Boot / MySQL) · 32 Frontend (React)
- **My Ownership (Đoàn Minh Kiên — Team Leader & Backend):** 34 tasks covering ERD & SQL DDL, /register & /login + JWT validation middleware, Service CRUD & filtering APIs, Booking APIs & availability validation, Order lifecycle APIs, backend unit & integration testing, DB query optimization & caching, and security review.

## Milestone 1 · Core Schema, Auth, Services & Bookings (Oct 15 – Oct 24, 2025)

| Task ID | Track | Owner | Target Date | Task Description |
| :--- | :--- | :--- | :--- | :--- |
| `M1-1.1.1` | BE | **Đoàn Minh Kiên** | 2025-10-15 | Identify core user roles (e.g., Customer, Service Provider, Admin) |
| `M1-1.1.2` | BE | **Đoàn Minh Kiên** | 2025-10-15 | Define key attributes for User entity (e.g., name, email, password, role) |
| `M1-1.1.3` | BE | **Đoàn Minh Kiên** | 2025-10-16 | Define key attributes for Service entity (e.g., name, description, price, category) |
| `M1-1.1.4` | BE | **Đoàn Minh Kiên** | 2025-10-16 | Define key attributes for Booking entity (e.g., service ID, customer ID, date, time) |
| `M1-1.2.1` | BE | **Đoàn Minh Kiên** | 2025-10-17 | Create ERD (Entity-Relationship Diagram) for identified entities |
| `M1-1.2.2` | BE | **Đoàn Minh Kiên** | 2025-10-17 | Generate SQL DDL statements for table creation |
| `M1-1.3.1` | BE | **Đoàn Minh Kiên** | 2025-10-18 | Conduct internal review of drafted schema with BE team |
| `M1-1.3.2` | BE | **Đoàn Minh Kiên** | 2025-10-18 | Make adjustments based on feedback in BE |
| `M1-2.1.1` | BE | **Đoàn Minh Kiên** | 2025-10-16 | Implement `/register` endpoint (user creation, password hashing) |
| `M1-2.1.2` | BE | **Đoàn Minh Kiên** | 2025-10-17 | Implement `/login` endpoint (user authentication, token generation) |
| `M1-2.2.1` | BE | **Đoàn Minh Kiên** | 2025-10-18 | Set up JWT secret key and configuration |
| `M1-2.2.2` | BE | **Đoàn Minh Kiên** | 2025-10-19 | Implement middleware for JWT token validation on protected routes |
| `M1-2.3.1` | BE | Phạm Chí Cường | 2025-10-19 | Define user roles in the database/application |
| `M1-2.3.2` | BE | Phạm Chí Cường | 2025-10-19 | Implement authorization checks based on user roles for specific API access |
| `M1-3.1.1` | BE | Phạm Chí Cường | 2025-10-20 | Implement `/users/{id}` GET endpoint (retrieve user profile) |
| `M1-3.1.2` | BE | Phạm Chí Cường | 2025-10-20 | Implement `/users/{id}` PUT endpoint (update user profile) |
| `M1-3.1.3` | BE | Phạm Chí Cường | 2025-10-20 | Implement `/users/{id}` DELETE endpoint (delete user account) |
| `M1-3.2.1` | BE | Phạm Chí Cường | 2025-10-21 | Implement `/forgot-password` endpoint (email sending for reset link) |
| `M1-3.2.2` | BE | Phạm Chí Cường | 2025-10-21 | Implement `/reset-password` endpoint (password update with token validation) |
| `M1-4.1.1` | BE | **Đoàn Minh Kiên** | 2025-10-19 | Implement `/services` POST endpoint (create new service) |
| `M1-4.1.2` | BE | **Đoàn Minh Kiên** | 2025-10-20 | Implement `/services/{id}` PUT endpoint (update service details) |
| `M1-4.1.3` | BE | **Đoàn Minh Kiên** | 2025-10-20 | Implement `/services/{id}` DELETE endpoint (delete service) |
| `M1-4.2.1` | BE | **Đoàn Minh Kiên** | 2025-10-21 | Implement `/services` GET endpoint (list all services) |
| `M1-4.2.2` | BE | **Đoàn Minh Kiên** | 2025-10-21 | Implement `/services/{id}` GET endpoint (retrieve single service details) |
| `M1-4.2.3` | BE | **Đoàn Minh Kiên** | 2025-10-22 | Implement filtering/sorting options for `/services` GET |
| `M1-5.1.1` | BE | **Đoàn Minh Kiên** | 2025-10-22 | Implement `/bookings` POST endpoint (create new booking) |
| `M1-5.1.2` | BE | **Đoàn Minh Kiên** | 2025-10-23 | Validate booking availability (e.g., time slots, service capacity) |
| `M1-5.2.1` | BE | **Đoàn Minh Kiên** | 2025-10-24 | Implement `/bookings/{id}` PUT endpoint for status updates (e.g., confirmed, cancelled) |
| `M1-5.2.2` | BE | **Đoàn Minh Kiên** | 2025-10-24 | Implement logic for sending booking confirmation/cancellation notifications |
| `M1-6.1.1` | FE | Phan Văn Trang | 2025-10-15 | Set up basic project structure (folders, files) |
| `M1-6.1.2` | FE | Phan Văn Trang | 2025-10-16 | Configure routing (React Router / Vue Router) |
| `M1-6.2.1` | FE | Phan Văn Trang | 2025-10-17 | Install chosen UI component library |
| `M1-6.2.2` | FE | Phan Văn Trang | 2025-10-17 | Implement basic theme/styling for the application |
| `M1-7.1.1` | FE | Bùi Trần Duy Vũ | 2025-10-18 | Design Login form layout and fields |
| `M1-7.1.2` | FE | Bùi Trần Duy Vũ | 2025-10-19 | Implement client-side validation for Login form |
| `M1-7.1.3` | BE | Bùi Trần Duy Vũ | 2025-10-19 | Integrate Login form with backend authentication API |
| `M1-7.2.1` | FE | Bùi Trần Duy Vũ | 2025-10-20 | Design Registration form layout and fields |
| `M1-7.2.2` | FE | Bùi Trần Duy Vũ | 2025-10-20 | Implement client-side validation for Registration form |
| `M1-7.2.3` | BE | Bùi Trần Duy Vũ | 2025-10-20 | Integrate Registration form with backend user creation API |
| `M1-8.1.1` | FE | Phan Văn Trang | 2025-10-20 | Design service listing page layout (cards/list view) |
| `M1-8.1.2` | BE | Phan Văn Trang | 2025-10-21 | Fetch and display services from backend API |
| `M1-8.1.3` | FE | Phan Văn Trang | 2025-10-21 | Implement basic search/filter UI for services |
| `M1-8.2.1` | FE | Phan Văn Trang | 2025-10-22 | Design service detail page layout |
| `M1-8.2.2` | BE | Phan Văn Trang | 2025-10-23 | Fetch and display specific service details from backend API |
| `M1-9.1.1` | FE | Bùi Trần Duy Vũ | 2025-10-23 | Design booking form layout (date, time, service selection) |
| `M1-9.1.2` | FE | Bùi Trần Duy Vũ | 2025-10-25 | Implement client-side validation for booking form |
| `M1-9.2.1` | BE | Bùi Trần Duy Vũ | 2025-10-25 | Integrate booking form submission with backend booking API |
| `M1-9.2.2` | FE | Bùi Trần Duy Vũ | 2025-10-25 | Handle successful booking response and display confirmation |

## Milestone 2 · Order Lifecycle & Payment Integration (Oct 25 – Nov 1, 2025)

| Task ID | Track | Owner | Target Date | Task Description |
| :--- | :--- | :--- | :--- | :--- |
| `M2-1.1.1` | BE | Phạm Chí Cường | 2025-10-25 | Implement `/orders` POST endpoint (create order from confirmed booking) |
| `M2-1.1.2` | BE | Phạm Chí Cường | 2025-10-26 | Associate order with user and service details |
| `M2-1.2.1` | BE | Phạm Chí Cường | 2025-10-27 | Implement `/orders/{id}` GET endpoint (retrieve single order details) |
| `M2-2.1.1` | BE | **Đoàn Minh Kiên** | 2025-10-26 | Implement `/orders/{id}/status` PUT endpoint (update order status) |
| `M2-2.1.2` | BE | **Đoàn Minh Kiên** | 2025-10-27 | Define possible order statuses (e.g., pending, paid, completed, cancelled) |
| `M2-2.2.1` | BE | **Đoàn Minh Kiên** | 2025-10-28 | Implement `/users/{id}/orders` GET endpoint (list all orders for a user) |
| `M2-2.2.2` | FE | **Đoàn Minh Kiên** | 2025-10-28 | Implement filtering/sorting for user orders |
| `M2-3.1.1` | BE | Phạm Chí Cường | 2025-10-28 | Research and select mock payment gateway (e.g., Stripe Test Mode, custom mock) |
| `M2-3.1.2` | BE | Phạm Chí Cường | 2025-10-29 | Integrate backend with mock payment gateway API for transaction initiation |
| `M2-3.2.1` | BE | Phạm Chí Cường | 2025-10-30 | Implement webhook/callback endpoint for payment status updates |
| `M2-3.2.2` | BE | Phạm Chí Cường | 2025-10-30 | Update order status in DB based on payment callback |
| `M2-4.1.1` | FE | Phan Văn Trang | 2025-10-27 | Design order confirmation page layout |
| `M2-4.1.2` | FE | Phan Văn Trang | 2025-10-28 | Display order summary and next steps on confirmation page |
| `M2-4.2.1` | FE | Phan Văn Trang | 2025-10-29 | Implement UI flow for initiating an order (e.g., "Proceed to Payment" button) |
| `M2-4.2.2` | BE | Phan Văn Trang | 2025-10-29 | Integrate order creation UI with backend order API |
| `M2-5.1.1` | FE | Bùi Trần Duy Vũ | 2025-10-30 | Design 'My Orders' page layout with a list of past/current orders |
| `M2-5.1.2` | FE | Bùi Trần Duy Vũ | 2025-10-30 | Fetch and display user's orders from backend API |
| `M2-5.2.1` | FE | Bùi Trần Duy Vũ | 2025-10-31 | Design order detail view UI (service, date, time, status, payment info) |
| `M2-5.2.2` | BE | Bùi Trần Duy Vũ | 2025-10-31 | Fetch and display specific order details from backend API |
| `M2-6.1.1` | FE | Phan Văn Trang | 2025-10-31 | Design payment success page UI |
| `M2-6.1.2` | FE | Phan Văn Trang | 2025-11-01 | Design payment failure/pending page UI |
| `M2-6.2.1` | FE | Phan Văn Trang | 2025-11-01 | Redirect users to appropriate payment status UI based on backend response |

## Milestone 3 · QA, Performance, Security & Documentation (Nov 1 – Nov 7, 2025)

| Task ID | Track | Owner | Target Date | Task Description |
| :--- | :--- | :--- | :--- | :--- |
| `M3-1.1.1` | BE | **Đoàn Minh Kiên** | 2025-11-01 | Write unit tests for all backend API endpoints |
| `M3-1.1.2` | BE | **Đoàn Minh Kiên** | 2025-11-02 | Execute and debug backend unit tests |
| `M3-1.2.1` | BE | **Đoàn Minh Kiên** | 2025-11-03 | Conduct integration tests for user authentication flow |
| `M3-1.2.2` | BE | **Đoàn Minh Kiên** | 2025-11-03 | Conduct integration tests for service listing and booking flow |
| `M3-2.1.1` | BE | Phạm Chí Cường | 2025-11-02 | Implement global exception handler for REST APIs |
| `M3-2.1.2` | BE | Phạm Chí Cường | 2025-11-03 | Ensure consistent error response formats |
| `M3-2.2.1` | BE | Phạm Chí Cường | 2025-11-04 | Integrate with a logging framework (e.g., Winston, Log4j) |
| `M3-2.2.2` | BE | Phạm Chí Cường | 2025-11-04 | Set up basic monitoring for API performance and errors |
| `M3-3.1.1` | FE | Bùi Trần Duy Vũ | 2025-11-02 | Test UI responsiveness on various mobile screen sizes |
| `M3-3.1.2` | FE | Bùi Trần Duy Vũ | 2025-11-03 | Adjust CSS/styling for optimal mobile display |
| `M3-3.2.1` | FE | Bùi Trần Duy Vũ | 2025-11-04 | Test application on Chrome, Firefox, Safari, Edge |
| `M3-3.2.2` | FE | Bùi Trần Duy Vũ | 2025-11-04 | Fix any layout/functionality issues found in different browsers |
| `M3-4.1.1` | BE | Phan Văn Trang | 2025-11-03 | Define UAT scenarios and test cases based on user stories, the testcase must work on Swagger or Postman |
| `M3-4.1.2` | BE | Phan Văn Trang | 2025-11-04 | Prepare UAT environment and data |
| `M3-4.2.1` | FE | Phan Văn Trang | 2025-11-05 | Collect feedback from UAT participants then make UI/UX improvements |
| `M3-4.2.2` | FE | Phan Văn Trang | 2025-11-05 | Prioritize and integrate critical feedback into FE development |
| `M3-5.1.1` | BE | **Đoàn Minh Kiên** | 2025-11-04 | Analyze database query performance and optimize slow queries |
| `M3-5.1.2` | BE | **Đoàn Minh Kiên** | 2025-11-05 | Implement caching mechanisms for frequently accessed data |
| `M3-5.2.1` | BE | **Đoàn Minh Kiên** | 2025-11-06 | Conduct basic security scans (e.g., OWASP ZAP, manual review) |
| `M3-5.2.2` | BE | **Đoàn Minh Kiên** | 2025-11-06 | Address any identified security vulnerabilities |
| `M3-6.1.1` | FE | Bùi Trần Duy Vũ | 2025-11-05 | Draft user manual/guide for key functionalities |
| `M3-6.1.2` | BE | Bùi Trần Duy Vũ | 2025-11-06 | Draft API documentation for backend endpoints |
| `M3-6.2.1` | BE | Bùi Trần Duy Vũ | 2025-11-07 | Perform final code review for adherence to coding standards |
| `M3-6.2.2` | FE | Bùi Trần Duy Vũ | 2025-11-07 | Remove unused code, comments, and assets |
