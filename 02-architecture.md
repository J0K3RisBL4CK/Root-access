Netpulse: Architecture (Member Two)
===================================


1. Shape of the system
----------------------

Decision: we are building Netpulse as a modular monolith. The backend is a single Spring Boot application organised into three layers (API, business logic and data access) and deployed as one unit.

Reason:
- Netpulse serves one campus and is built by a team of two, so traffic will be modest and steady. A simple structure suits that well.
- The parts of the system are closely linked. A student report updates a location's status, which can open an issue, which ICT staff then work on. Keeping these together avoids the extra complexity of services talking to each other over a network.
- A single application is easier for us to build, test and maintain within the time we have.
- Each part (login and roles, reporting, status, issues, official notices, locations and audit logs) sits in its own package. If Netpulse grows, any one of them can be separated out later without a rewrite.

Rejected: microservices. They bring more setup and maintenance than a two-person team and a campus-scale system need.


2. Database and hosting
-----------------------

Decision: we will use PostgreSQL.

Reason:
- Our data is closely connected. Users, roles, locations, reports, issues, notices and audit logs all relate to one another, which a relational database handles naturally.
- A location's current status is built by grouping recent reports by location and time, and SQL is well suited to this.
- Constraints and transactions help keep issue states (Reported, Investigating and Resolved) and audit logs accurate.
- It integrates smoothly with Spring Boot.

Rejected:
- MongoDB: a good tool for loosely structured data, but our data is highly connected and we rely on joins and grouping.
- MySQL: a workable alternative. We preferred PostgreSQL for its stronger constraint support and its handling of grouped queries.
- SQLite: simple to use, but it copes poorly when many students submit reports at the same time.

Hosting plan:
- Development: a managed PostgreSQL service on a free or low-cost plan, with the backend hosted at the same provider.
- Production: begin with the same managed setup. If Babcock ICT agrees, we can move to the university's own servers later.
- Backups: automatic daily backups from the provider.
- Provider: to be agreed with the team lead.


3. What to buy and what to build
--------------------------------

We will build the parts that make Netpulse what it is, and use existing tools for everything that is already well solved.

| Part | Decision | Reason |
|------|----------|--------|
| Reporting | Build | This is the core of the product |
| Status per location | Build | It follows rules specific to Netpulse |
| Issue lifecycle | Build | It reflects how ICT staff actually work |
| Official ICT notices | Build | A simple feature tied closely to our roles |
| Audit logs | Build | They depend on our own data and actions |
| Login and roles | Buy (Spring Security with JWT) | Security is risky to write from scratch |
| Database hosting | Buy (managed PostgreSQL) | We avoid running and backing up our own server |
| Email notifications | Buy (email service) | Running a mail server ourselves is not worth the effort |
| Uptime monitoring | Buy (hosted tool) | Quick to set up and reliable |
| Locations list | Build (fixed list in the database) | There are only a few locations, so no maps service is needed |
