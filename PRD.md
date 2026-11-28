# GUTTERMADE 2.1

## Master Product Requirements Document, UX/UI Specification, Business Rules, Technical Architecture and Development Prompt

**Product:** GutterMade
**Contractor community:** GutterGang
**Business model:** Job as a Service (JaaS)
**Category:** On-demand residential gutter cleaning marketplace
**Initial market:** Oregon, United States
**Expansion strategy:** Nationwide
**Platforms:** Mobile-first web application, installable PWA, desktop web application, future native iOS and Android applications
**Document status:** Authoritative master product specification
**Version:** 2.1

---

# 1. MASTER DEVELOPMENT DIRECTIVE

Build a complete, production-ready, two-sided service marketplace called GutterMade.

Combine the consumer simplicity of Uber, the contractor experience of Uber Driver, and the residential service marketplace functionality of LawnStarter.

GutterMade is not a traditional gutter cleaning company website, contractor directory, lead generation platform, bidding marketplace, or enterprise CRM.

GutterMade sells standardized gutter cleaning services directly to homeowners and distributes already-purchased jobs to qualified independent contractors through a geographic job marketplace.

The homeowner purchases a service.

The contractor claims the job.

The contractor completes the service within the agreed fulfillment window.

GutterMade verifies completion.

The contractor receives payment.

If a contractor fails to fulfill an assignment, GutterMade automatically intervenes, reclaims the job when appropriate, and redistributes it through a priority recovery marketplace.

GutterMade owns the customer relationship and remains responsible for coordinating fulfillment regardless of which contractor performs the work.

The platform handles:

- Customer acquisition.
- Marketing.
- Customer bookings.
- Payment processing.
- Contractor onboarding.
- Contractor memberships.
- Geographic job distribution.
- Job claiming.
- Appointment scheduling.
- Fulfillment deadlines.
- Automated reminders.
- Assignment reclamation.
- Rescue job distribution.
- Contractor reliability management.
- Customer communication.
- Service documentation.
- Quality assurance.
- Contractor payouts.
- Dispute resolution.
- Refunds.
- Referral programs.
- Geographic expansion.
- Customer retention.
- Community engagement.
- Financial reporting.
- Social impact reporting.

Build a real, functional marketplace rather than a visual demonstration.

Do not implement nonfunctional buttons, fake statistics, fabricated reviews, simulated production payments, or dashboards that cannot perform their intended operations.

The application must be simple on the surface and sophisticated underneath.

---

# 2. PRODUCT PHILOSOPHY

## 2.1 Jobs, not leads

GutterMade's defining competitive advantage is Job as a Service.

Contractors receive access to actual purchased work rather than customer contact information.

There must be:

- No competitive bidding.
- No estimates.
- No quote requests.
- No price negotiations.
- No lead-selling.
- No individual job unlocking fees.
- No selling the same customer to multiple contractors.
- No requirement for contractors to perform sales calls.
- No requirement for homeowners to compare contractor profiles.

An established exterior cleaning company with idle crews should be able to open GutterMade, find nearby work, claim jobs, and generate additional revenue.

A qualified independent contractor without an existing customer base should also be able to participate.

Contractors determine their availability, service territories, and which eligible jobs they accept.

GutterMade provides demand, coordination, payment infrastructure and customer acquisition.

## 2.2 The customer relationship

The customer purchases gutter cleaning from the GutterMade marketplace, not a lead or an introduction to a contractor.

Contractors receive conditional assignments to fulfill purchased services.

Claiming a job does not grant permanent ownership of that customer booking.

If an assignment is abandoned or cannot be fulfilled, GutterMade may redistribute the job according to transparent marketplace policies.

## 2.3 Social mission

Preserve GutterMade's original identity around recovery, rebuilding lives, restoring dignity, and creating meaningful economic opportunities.

Brand concepts:

- Own Your Path.
- From Struggle to Strength.
- Restoring Homes. Rebuilding Lives.
- Cleaning More Than Gutters.
- Real Work. Real Opportunity.
- Jobs, Not Leads.

Participation in recovery must not be an eligibility requirement.

Never disclose sensitive contractor background information to homeowners.

Support a configurable social impact program.

The historical concept of contributing 10% toward recovery-related initiatives should be supported through a disabled-by-default contribution configuration.

Do not publicly advertise contributions until the calculation basis, recipients, legal structure and financial obligations are approved.

## 2.4 Radical simplicity

There are exactly two service products.

Do not introduce additional exterior cleaning services during the initial launch.

---

# 3. SERVICE CATALOG

## 3.1 Single-story residential gutter cleaning

**Customer price: $199 USD.**

Includes:

- Removal of accessible gutter debris.
- Clearing accessible downspout openings.
- Checking accessible drainage flow where safe and practical.
- Cleanup of debris generated by the service.
- Before-and-after photographic documentation.
- Digital completion report.

## 3.2 Two-story residential gutter cleaning

**Customer price: $249 USD.**

Includes the same service scope for eligible two-story residential properties.

## 3.3 Explicit exclusions

Do not offer:

- Gutter repairs.
- Gutter releveling.
- Gutter installation.
- Gutter replacement.
- Gutter guard installation.
- Gutter guard removal.
- Roof cleaning.
- Moss treatment.
- Pressure washing.
- Soft washing.
- Window cleaning.
- Landscaping.
- Underground drainage repair.
- Commercial cleaning.
- Buildings exceeding approved service-height limits.
- Unrelated maintenance services.

No contractor-created surcharges.

No hidden platform service fees.

No variable gutter-footage pricing.

No square-footage pricing.

Disclose applicable legally required taxes before checkout.

## 3.4 Property eligibility

Determine eligibility before accepting payment.

Collect relevant information about:

- Number of stories.
- Gutter guards.
- Unusual building height.
- Exterior access.
- Detached structures.
- Restricted access.
- Known safety concerns.

Establish approved operational property limits.

Properties outside the standard service scope must not silently enter the marketplace.

If a property is incorrectly classified:

1. Contractor reports the discrepancy.
2. GutterMade reviews the information.
3. Customer approves any applicable change between the two existing service prices.
4. Payment and contractor compensation are adjusted through an authorized workflow.
5. Service proceeds only when appropriate.

Contractors cannot independently negotiate or alter prices.

---

# 4. USER ROLES AND ACCESS CONTROL

## 4.1 Homeowner

Permissions:

- Create an account.
- Save multiple properties.
- Purchase services.
- Manage appointments.
- Track service progress.
- Communicate about bookings.
- View completion photographs.
- Download receipts.
- Submit verified reviews.
- Report service issues.
- Request support.
- Manage payment methods.
- Schedule future services.
- Participate in customer referrals.

## 4.2 Independent contractor

Permissions:

- Complete onboarding and verification.
- Select membership.
- Configure service territories.
- Set availability.
- Browse eligible jobs.
- Claim standard jobs.
- Claim rescue jobs.
- Manage appointments.
- View fulfillment deadlines.
- Request legitimate exceptions.
- Submit service evidence.
- Track earnings.
- Receive payouts.
- View reliability history.
- Appeal restrictions.
- Refer contractors.
- Access community resources.

## 4.3 Contractor business owner

Additional permissions:

- Create a business organization.
- Manage authorized crew members.
- Assign claimed jobs to qualified crews.
- View combined earnings.
- Manage company verification.
- Manage company payout information.
- Request increased verified fulfillment capacity.

## 4.4 Crew member

Permissions:

- View assigned work.
- Access necessary property details.
- Update service progress.
- Submit evidence.
- Complete assigned jobs.

Restrictions:

- Cannot change membership.
- Cannot alter payout destinations.
- Cannot access unrelated financial records.
- Cannot independently claim jobs unless authorized.

## 4.5 Customer support

Manage customer inquiries, booking exceptions, rescheduling, service recovery, disputes and authorized refunds.

## 4.6 Quality assurance

Review evidence, investigate service deficiencies, request additional documentation and approve completion.

## 4.7 Regional operations manager

Manage assigned markets, contractor capacity, dispatch exceptions, rescue jobs and local marketplace performance.

## 4.8 Finance administrator

Manage financial reconciliation, contractor compensation, payouts, refunds, chargebacks, subscription billing and reporting.

## 4.9 Super administrator

Full platform configuration and administrative access.

All permissions must be enforced server-side and at the database level.

Never rely exclusively on hidden navigation elements or client-side permission checks.

---

# 5. CONTRACTOR MEMBERSHIP SYSTEM

Implement the original GutterGang membership structure as the launch configuration.

Membership rules must be configurable, versioned and enforced by the backend.

## 5.1 Free membership

Monthly price: $0.

- Contractor receives 50% of the service price.
- Maximum one job per service day.
- Maximum ten jobs per calendar month.
- Standard job access.
- Maximum one unfinished assignment.
- Standard earnings dashboard.
- Community access.
- Standard payout eligibility.

Compensation:

- Single-story: $99.50.
- Two-story: $124.50.

## 5.2 Hustler membership

Monthly price: $14.

- Contractor receives 60% of the service price.
- Maximum two jobs per service day.
- Maximum twenty jobs per calendar month.
- One-hour early access before Free members.
- Maximum two unfinished assignments.
- All applicable Free membership features.

Compensation:

- Single-story: $119.40.
- Two-story: $149.40.

## 5.3 Pro membership

Monthly price: $29.

- Contractor receives 70% of the service price.
- No membership-imposed daily job limit.
- No membership-imposed monthly job limit.
- Two-hour early access before Free members.
- Maximum five unfinished assignments by default.
- Enhanced earnings analytics.
- Contractor referral commission eligibility.
- All applicable Hustler features.

Compensation:

- Single-story: $139.30.
- Two-story: $174.30.

## 5.4 Membership comparison

| Feature | Free | Hustler | Pro |
|---|---:|---:|---:|
| Monthly price | $0 | $14 | $29 |
| Contractor share | 50% | 60% | 70% |
| Daily job limit | 1 | 2 | Unlimited |
| Monthly job limit | 10 | 20 | Unlimited |
| Unfinished assignment limit | 1 | 2 | 5 |
| Early access | None | 1 hour | 2 hours |
| Single-story payout | $99.50 | $119.40 | $139.30 |
| Two-story payout | $124.50 | $149.40 | $174.30 |
| Contractor referral commission | No | No | 30% |

Unlimited membership volume does not mean unlimited simultaneous reservations.

All contractors remain subject to verified capacity, scheduling conflicts, safety requirements, marketplace restrictions and assignment deadlines.

## 5.5 Multi-crew capacity

Verified contractor businesses may qualify for increased simultaneous assignment limits.

Calculate capacity using:

- Number of verified crews.
- Approved crew capabilities.
- Existing assignments.
- Scheduled service commitments.
- Historical fulfillment reliability.
- Current restrictions.

Do not automatically increase daily or monthly membership quotas merely because a business adds crew members.

Administrative overrides must be documented and auditable.

## 5.6 Subscription management

Implement:

- Upgrades.
- Downgrades.
- Renewals.
- Cancellations.
- Failed payments.
- Grace periods.
- Promotional memberships.
- Lifetime memberships.
- Grandfathered plans.
- Administrative adjustments.

Upgrades take effect after successful payment.

Downgrades normally take effect at the end of the billing term.

Previously claimed jobs retain their agreed compensation.

Membership cancellation does not invalidate compensation already earned.

Restrictions must not silently continue paid billing indefinitely while preventing marketplace participation. Disclose and implement an approved billing treatment for restricted accounts.

## 5.7 Membership conversion

Use actual completed job history to demonstrate potential membership benefits.

Example:

"You earned $497.50 from five single-story jobs. Those same jobs would have paid $696.50 with Pro."

Show membership cost separately.

Do not guarantee job availability or income.

## 5.8 Future membership flexibility

The architecture must support additional membership plans, including potential higher contractor revenue shares.

Do not launch a 90% contractor payout tier until customer acquisition costs, support expenses and marketplace contribution margins demonstrate viability.

## 5.9 Business rules administration

Provide a dedicated rules configuration interface.

Administrators can configure:

- Service pricing.
- Property eligibility.
- Market coverage.
- Standard fulfillment window.
- Scheduling confirmation deadline.
- Reminder thresholds.
- Reconfirmation requirements.
- Automatic reclamation.
- Rescue access rules.
- Rescue incentive limits.
- Reliability policies.
- Restriction thresholds.
- Capacity policies.
- Cancellation rules.
- Refund rules.
- Customer recovery credits.
- Quality review.
- Referrals.
- Discounts.
- Notification templates.
- Feature flags.
- Impact contributions.

Show effective dates and policy version history.

Changes must not silently alter previously accepted customer or contractor commitments.

---

# 6. MARKETPLACE FINANCIAL MODEL

| Service | Customer price | Tier | Contractor payout | Platform gross share |
|---|---:|---|---:|---:|
| Single-story | $199 | Free | $99.50 | $99.50 |
| Single-story | $199 | Hustler | $119.40 | $79.60 |
| Single-story | $199 | Pro | $139.30 | $59.70 |
| Two-story | $249 | Free | $124.50 | $124.50 |
| Two-story | $249 | Hustler | $149.40 | $99.60 |
| Two-story | $249 | Pro | $174.30 | $74.70 |

Platform gross share is not net profit.

Track separately:

- Customer service revenue.
- Contractor compensation.
- Platform service commission.
- Membership revenue.
- Payment processing fees.
- Rescue incentives.
- Promotional discounts.
- Customer recovery credits.
- Referral commissions.
- Recovery program contributions.
- Refunds.
- Chargebacks.
- Payout fees.
- Taxes.
- Customer acquisition costs.
- Support expenses.
- Marketplace contribution margin.

Use integer cents for all monetary calculations.

Implement an append-only financial ledger.

Never directly overwrite historical financial transactions.

Record financial adjustments as separate, auditable entries.

---

# 7. HOMEOWNER EXPERIENCE

The homeowner application should be exceptionally simple.

Homeowners do not need to understand contractor memberships, dispatch priority, rescue incentives or platform commission structures.

## 7.1 Public landing page

Primary headline:

"Gutter cleaning. Simplified."

Supporting copy:

"Two flat rates. Local professionals. Book in seconds."

Primary CTA:

"Get my gutters cleaned"

Secondary CTA:

"Become a contractor"

Above-the-fold booking widget:

- Property address.
- Address autocomplete.
- Continue button.
- $199 single-story pricing.
- $249 two-story pricing.

Below the fold:

- Two service cards.
- Three-step explanation.
- Actual service coverage.
- Genuine verified reviews.
- Service recovery guarantee.
- Social mission.
- Contractor recruitment.
- FAQ.
- Footer and legal navigation.

Avoid generic corporate SaaS layouts, fake statistics, excessive animations and unnecessarily long marketing pages.

## 7.2 Booking flow

### Step 1: Address

- Validate the property address.
- Geocode the location.
- Determine market eligibility.
- Check contractor coverage.
- Allow map-pin correction.
- Identify unsupported property types.

If unavailable, offer a service-area waitlist.

### Step 2: Home type

Show two large selectable cards:

- Single-story: $199.
- Two-story: $249.

Use recognizable architectural illustrations.

Provide a clear explanation of the service scope.

Allow the customer to indicate uncertainty.

### Step 3: Property information

Collect:

- Access instructions.
- Gate information.
- Pets.
- Gutter guards.
- Unusual property features.
- Optional property photographs.

Minimize required typing.

### Step 4: Scheduling

Offer:

- Earliest available service.
- Flexible service within the applicable fulfillment window.
- Available scheduled dates.
- Morning or afternoon windows where supported.

The standard proposed fulfillment window is 48 hours from confirmed booking.

Only advertise a 48-hour service commitment in markets where actual capacity supports it.

For scheduled bookings, use the customer-approved appointment deadline.

### Step 5: Customer information

Allow guest-style checkout.

Collect:

- Name.
- Email.
- Phone number.

Create or link an authenticated account securely.

Do not require a lengthy registration process before displaying price and availability.

### Step 6: Payment

Show:

- Selected service.
- Service address.
- Fulfillment window.
- Service price.
- Applicable discounts.
- Applicable tax.
- Cancellation terms.
- Total amount.
- Payment method.

Create an available marketplace job only after successful payment or valid payment authorization under the approved payment policy.

### Step 7: Confirmation

Display:

"You're booked."

Show:

- Confirmation number.
- Service address.
- Expected completion window.
- Matching status.
- Support access.
- Booking tracking link.

## 7.3 Homeowner dashboard

Mobile navigation:

- Home.
- Bookings.
- Messages.
- Account.

Dashboard content:

- Current booking.
- Upcoming service.
- Saved property.
- Book another cleaning.
- Recent service report.
- Seasonal reminders.
- Relevant service notifications.

## 7.4 Active booking tracking

Create an Uber-inspired tracking experience.

Display:

- Property location.
- Current service status.
- Assigned contractor after matching.
- Verified contractor profile.
- Service window.
- Progress timeline.
- Messaging.
- Customer support.

Customer-facing statuses:

- Booking confirmed.
- Finding your contractor.
- Contractor assigned.
- Service scheduled.
- Contractor on the way.
- Contractor arrived.
- Cleaning in progress.
- Service completed.
- Completion report available.
- Updating your appointment.
- Finding a replacement contractor.
- Rescheduled.
- Canceled.
- Refunded.

Do not expose internal reliability scores, contractor penalties or financial recovery incentives.

Optional contractor location sharing is permitted only during an authorized active en-route period.

## 7.5 Service recovery experience

If the assigned contractor cannot fulfill the booking, communicate proactively.

Example:

"We're arranging a replacement professional for your gutter cleaning. Your original price remains unchanged."

If the original deadline cannot be met, provide:

- Updated service status.
- Available replacement windows.
- Customer-approved rescheduling.
- Cancellation and refund options.
- Support access.

Never require the customer to purchase the service again.

## 7.6 Completion report

Provide:

- Service address.
- Service date.
- Contractor business name.
- Service type.
- Before photographs.
- After photographs.
- Completion checklist.
- Relevant factual observations.
- Amount paid.
- Downloadable receipt.
- Review link.
- Report a problem button.

Include an interactive before-and-after comparison.

Observations about gutter damage do not authorize repairs.

## 7.7 Customer retention

Support:

- One-time service.
- Spring and fall reminders.
- Seasonal maintenance notifications.
- Saved properties.
- One-tap rebooking.
- Optional recurring services.

Recurring paid services require explicit authorization.

Customers can pause or cancel recurring arrangements.

Do not introduce paid homeowner membership pricing without approval.

---

# 8. CONTRACTOR ONBOARDING

Create a dedicated GutterGang recruitment and onboarding experience.

Headline:

"Real jobs. Your schedule. Your business."

Supporting copy:

"Skip the estimates. Claim paid gutter cleaning jobs in your area."

## 8.1 Onboarding workflow

1. Create account.
2. Verify email and phone.
3. Select individual or business contractor.
4. Provide required legal business information.
5. Complete identity verification.
6. Submit applicable licensing information.
7. Submit insurance information.
8. Configure approved service types.
9. Confirm appropriate equipment and competency.
10. Complete platform safety and quality orientation.
11. Accept contractor marketplace terms.
12. Review fulfillment and cancellation policies.
13. Configure service territories.
14. Connect payout account.
15. Select membership.
16. Await approval where necessary.

Contractors must not claim paid work until necessary verification and eligibility requirements are satisfied.

## 8.2 Contractor statuses

- Draft.
- Application submitted.
- Verification pending.
- Additional information required.
- Approved.
- Active.
- Temporarily restricted.
- Suspended.
- Under review.
- Rejected.
- Deactivated.

Clearly explain current status and required next actions.

## 8.3 Contractor orientation

Provide training resources covering:

- Marketplace operation.
- Membership benefits.
- Claiming jobs.
- Fulfillment deadlines.
- Scheduling expectations.
- Customer communication.
- Professional safety resources.
- Service scope.
- Photographic evidence.
- Legitimate exceptions.
- Rescue jobs.
- Cancellation policies.
- Reliability scoring.
- Appeals.
- Compensation.
- Payouts.

Do not represent platform orientation as a professional safety certification.

---

# 9. CONTRACTOR APPLICATION UX/UI

The contractor application must be a consumer-grade, map-first marketplace.

Do not design it as a traditional enterprise dashboard.

## 9.1 Mobile navigation

Five primary tabs:

1. Explore.
2. My Jobs.
3. Earnings.
4. Messages.
5. Account.

## 9.2 Explore screen

Default contractor screen.

Use:

- Full-screen interactive map.
- Draggable bottom sheet.
- Availability toggle.
- Service market selector.
- Notification button.
- Filter controls.
- Current location with permission.
- Available job markers.
- Contractor compensation displayed on markers.
- Geographic clustering.
- Approximate job locations before claiming.
- Distinct rescue job indicators.

Bottom sheet states:

- Collapsed: available job count.
- Intermediate: scrollable job cards.
- Expanded: complete job list.

Allow switching between map and list views.

## 9.3 Standard job cards

Display:

- Contractor compensation prominently.
- Service type.
- Approximate distance.
- City or neighborhood.
- Service date or deadline.
- Remaining fulfillment time.
- Membership access status.
- Claim action.

Example:

$139.30

Single-story gutter cleaning

McMinnville area • 4.2 miles away

Complete by tomorrow at 4 PM

28 hours remaining

Pro early access

[View job] [Claim]

Do not reveal the exact property address, customer phone number, gate instructions or identifying property photographs before assignment.

## 9.4 Rescue job cards

Rescue jobs should be immediately distinguishable without overwhelming the interface.

Example:

PRIORITY RESCUE JOB

$199.30

Two-story gutter cleaning

2.4 miles away

Includes $25 rescue incentive

Complete within the newly confirmed service window

[Claim rescue job]

Show:

- Standard contractor compensation.
- Rescue incentive.
- Total locked compensation.
- Updated fulfillment deadline.
- Approximate location.
- Relevant service requirements.

Do not display another contractor's personal information or failure history.

## 9.5 Filters and sorting

Filters:

- Distance.
- Minimum compensation.
- Service type.
- Available today.
- Available tomorrow.
- Flexible appointments.
- Scheduled appointments.
- Rescue jobs.
- Service territories.

Sorting:

- Nearest.
- Highest compensation.
- Earliest deadline.
- Newly available.

## 9.6 Active assignment interface

My Jobs should show:

- Current assignments.
- Upcoming appointments.
- Scheduling confirmation deadlines.
- Completion deadlines.
- Remaining time.
- Required next action.
- Customer messages.
- Job progress.
- Compensation.
- Active assignment capacity.

Example:

3 of 5 active assignments used.

Complete a job to open another assignment slot.

Use neutral visual treatment for normal deadlines.

Use warning indicators only for meaningful time-sensitive conditions.

---

# 10. JOB DISPATCH AND CLAIMING ENGINE

The dispatch engine is the core of GutterMade.

## 10.1 Job release requirements

A job enters the marketplace only if:

- Customer payment is valid.
- Address is verified.
- Property is eligible.
- Service pricing is established.
- Service window is confirmed.
- Booking is active.
- No active contractor assignment exists.
- Sufficient fulfillment time remains.

## 10.2 Standard membership release windows

Default release schedule:

- T+0: Pro members.
- T+60 minutes: Hustler members.
- T+120 minutes: Free members.

Earlier eligible tiers retain access after later tiers unlock.

The first eligible contractor to successfully claim the job receives the assignment.

Use authoritative server timestamps.

Do not rely on client-side countdown timers.

Urgent jobs, scheduled appointments and underserved markets may use configurable accelerated release windows.

## 10.3 Rescue job release windows

Rescue jobs bypass normal membership priority.

All otherwise eligible membership tiers receive immediate access.

Daily quotas, monthly quotas, verified capabilities, scheduling conflicts, active assignment limits and account restrictions remain applicable unless an explicitly authorized and audited exception exists.

Do not automatically waive safety or verification requirements.

## 10.4 Claim eligibility

Before assigning a job, validate:

- Contractor approval.
- Required verification.
- Membership entitlement.
- Geographic eligibility.
- Approved service type.
- Daily quota.
- Monthly quota.
- Active assignment capacity.
- Existing schedule conflicts.
- Current account restrictions.
- Job availability.
- Remaining fulfillment time.

Daily quotas use the scheduled service day.

Monthly quotas use the applicable market calendar month.

Flexible jobs initially reserve capacity against a proposed service day and must be revalidated when scheduling is confirmed.

## 10.5 Atomic claiming

Use an atomic database transaction with row-level locking or equivalent concurrency controls.

If multiple contractors claim simultaneously:

- Exactly one succeeds.
- Other contractors receive an immediate availability update.
- Only one active assignment exists.
- Only one initial compensation obligation exists.
- Customer receives only the valid assignment notification.

Claim operations must be idempotent.

Enforce uniqueness through database constraints, not just application logic.

## 10.6 Claim confirmation

Show:

- Locked compensation.
- Service scope.
- Approximate travel information.
- Service window.
- Actual completion deadline.
- Scheduling confirmation deadline.
- Relevant cancellation expectations.

Provide one clearly labeled confirmation action.

After successful assignment:

- Remove the job from other contractor listings.
- Reveal necessary property details.
- Create the assignment record.
- Create the compensation snapshot.
- Notify the customer.
- Schedule deadline enforcement events.

Claiming or reassigning a job must not automatically restart the original customer fulfillment clock.

---

# 11. FULFILLMENT DEADLINES AND ASSIGNMENT COMMITMENT

Every assignment must have explicit, server-authoritative deadlines.

## 11.1 Two separate deadlines

### Scheduling confirmation deadline

Default: five hours after claiming.

The contractor must confirm when they intend to perform the service.

This does not require physical service commencement within five hours.

For urgent jobs, shorten the scheduling deadline when necessary to preserve the customer commitment.

### Service completion deadline

Default: 48 hours after confirmed customer booking.

For scheduled appointments, use the customer-approved service window.

The completion deadline is independent of when the contractor claims the job.

Example:

- Customer books Monday at 10 AM.
- Completion deadline is Wednesday at 10 AM.
- Contractor claims Monday at 4 PM.
- Contractor has 42 hours remaining.
- Scheduling confirmation is due Monday at 9 PM.

The contractor does not receive an additional 48 hours.

## 11.2 Required deadline fields

Maintain:

- Booking confirmation timestamp.
- Original customer completion deadline.
- Current customer-approved completion deadline.
- Job release timestamp.
- Assignment claim timestamp.
- Scheduling confirmation deadline.
- Confirmed service window.
- Last contractor confirmation timestamp.
- Service commencement timestamp.
- Actual completion timestamp.
- Completion submission timestamp.
- Deadline exception status.
- Deadline change history.

All timestamps must be stored in UTC and displayed in market-local time.

## 11.3 Scheduling confirmation

The contractor selects an eligible service date or window.

Validate:

- Customer availability.
- Existing contractor commitments.
- Membership quotas.
- Completion deadline.
- Market operating hours.
- Practical fulfillment capacity.

After confirmation, notify the customer.

Scheduled appointments already accepted as part of claiming may satisfy the scheduling confirmation requirement automatically.

## 11.4 Deadline reminders

Default flexible-job timeline:

- Immediately after claiming: assignment confirmation.
- Before five-hour scheduling deadline: reminder if unconfirmed.
- 24 hours before completion deadline: standard reminder.
- 12 hours before completion deadline: fulfillment reconfirmation.
- 6 hours before completion deadline: critical review.
- At deadline: overdue enforcement.

For jobs claimed after one or more reminder thresholds have passed, calculate an accelerated reminder sequence based on remaining time.

Do not send outdated reminders.

## 11.5 Twelve-hour reconfirmation

For unfinished flexible assignments, ask:

"Are you still able to complete this job within the agreed service window?"

Actions:

- Yes, service is on track.
- Request rescheduling.
- Report an issue.
- Release assignment.

Do not require unnecessary reconfirmation when a valid appointment or documented service progress already establishes fulfillment.

## 11.6 Six-hour critical review

If the job remains unstarted and the contractor is unresponsive or lacks a viable service plan:

- Notify the contractor.
- Escalate to the recovery engine.
- Evaluate whether reassignment is appropriate.
- Reclaim the job when the configured conditions are satisfied.
- Notify the customer when the appointment is affected.

Do not wait until the deadline expires when an earlier intervention can prevent a missed service commitment.

## 11.7 Deadline expiration

At the completion deadline:

### Unstarted job

- Mark assignment overdue.
- Revoke the assignment when eligible.
- Record the reason.
- Release contractor capacity.
- Revoke unnecessary customer data access.
- Evaluate reliability consequences.
- Initiate rescue dispatch.

### Job in progress

- Do not automatically send a replacement contractor.
- Escalate for review.
- Contact the original contractor.
- Determine actual service status.
- Communicate with the customer.
- Approve an appropriate extension or recovery action.

### Completed job awaiting quality review

- Do not classify as a missed service merely because administrative approval remains pending.
- Verify the actual service completion timestamp and submitted evidence.

### Offline completion

- Allow the contractor to submit locally recorded completion evidence after connectivity returns.
- Review timing and supporting evidence.
- Do not automatically penalize legitimate connectivity failures.

## 11.8 Deadline extensions

Extensions require an approved reason and appropriate customer communication.

If the customer commitment changes, obtain customer approval.

Preserve the original deadline in the booking history.

Never silently extend a deadline to improve marketplace performance statistics.

---

# 12. AUTOMATIC JOB RECLAMATION AND REDISTRIBUTION

Build a dedicated assignment recovery engine.

## 12.1 Reclamation triggers

An assignment may be reclaimed when:

- Scheduling confirmation deadline expires.
- Contractor voluntarily releases the job.
- Contractor becomes ineligible before service.
- Contractor fails to respond to critical fulfillment checks.
- Contractor cannot meet the agreed appointment.
- Completion deadline expires and work has not started.
- Contractor account is restricted and the assignment cannot be fulfilled.
- Administrative review determines reassignment is necessary.

Do not automatically reclaim an assignment with credible evidence that work is in progress.

## 12.2 Reclamation transaction

Perform reclamation atomically.

Required actions:

1. Lock the assignment.
2. Verify current assignment state.
3. Confirm reclamation eligibility.
4. Mark the original assignment released or revoked.
5. Record the reason and actor.
6. Release unused contractor capacity.
7. Preserve the compensation snapshot and financial history.
8. Remove unnecessary access to customer information.
9. Record applicable reliability events.
10. Determine whether rescue dispatch is required.
11. Create the replacement availability event.
12. Notify affected parties.

The original customer booking remains intact.

Do not create a second customer payment.

## 12.3 Original contractor compensation

If no work was performed, no service compensation is earned.

If work was partially or fully performed, route the assignment to review.

Do not automatically forfeit earned compensation.

Record approved partial compensation, remediation expenses or other adjustments separately.

Do not impose arbitrary financial penalties or deductions.

## 12.4 Reclamation safeguards

Prevent:

- Duplicate active assignments.
- Duplicate customer notifications.
- Duplicate rescue bonuses.
- Simultaneous completion and reassignment.
- Reassignment while credible service activity is ongoing.
- Unauthorized customer address access after release.
- Repeated reclamation caused by duplicate background events.

Use idempotent processing and transactional state transitions.

---

# 13. RESCUE JOB MARKETPLACE

A rescue job is an existing paid booking requiring priority fulfillment after an assignment failure or significant fulfillment risk.

It is not a new customer purchase.

## 13.1 Rescue job creation

Create a rescue job when:

- An assignment is reclaimed near the fulfillment deadline.
- A contractor abandons a scheduled appointment.
- A missed deadline requires replacement.
- A quality issue requires approved replacement service.
- Operations determines immediate redistribution is necessary.

Earlier assignment failures may return to standard dispatch if sufficient time remains.

## 13.2 Immediate access

Rescue jobs:

- Bypass membership early-access windows.
- Appear immediately to all eligible contractors.
- Receive priority placement in the job marketplace.
- Generate appropriate notifications.
- Display a distinct rescue indicator.

Eligibility requirements remain enforced.

## 13.3 Rescue compensation

Allow GutterMade to increase contractor compensation by reducing its own gross commission.

Proposed default rescue incentive: $25.

Example:

- Customer service price: $249.
- Pro contractor base compensation: $174.30.
- Rescue incentive: $25.
- Total replacement contractor compensation: $199.30.
- Remaining platform gross share: $49.70.

The customer still pays $249.

The rescue incentive is funded by GutterMade, not by an undisclosed customer surcharge.

## 13.4 Rescue incentive configuration

Administrators can configure:

- Default rescue incentive.
- Market-specific incentives.
- Maximum automatic incentive.
- Escalation thresholds.
- Minimum remaining contribution margin.
- Manual approval thresholds.
- Maximum cumulative recovery spending per booking.
- Eligibility conditions.

Incentives may increase when a rescue job remains unclaimed, subject to approved financial limits.

Do not automatically create unlimited bonuses.

## 13.5 Rescue deadline

If the original customer deadline remains achievable, preserve it.

If not:

- Inform the customer.
- Obtain approval for a new service window.
- Record the revised deadline.
- Preserve the original commitment for performance reporting.

A replacement contractor must see and accept the actual applicable deadline before claiming.

## 13.6 Rescue abuse prevention

Detect patterns including:

- Contractors deliberately releasing jobs to reclaim them with bonuses.
- Related contractor accounts repeatedly exchanging failed assignments.
- Artificially created rescue conditions.
- Repeated avoidable deadline failures followed by bonus claims.

By default, a contractor responsible for an avoidable assignment failure cannot claim the resulting rescue assignment.

Exceptions require administrative review.

Do not treat automated suspicion as definitive evidence of misconduct.

## 13.7 Unclaimed rescue jobs

If no eligible contractor claims a rescue job:

1. Expand notification coverage within approved service territories.
2. Evaluate authorized incentive escalation.
3. Notify regional operations.
4. Evaluate alternative qualified contractors.
5. Offer the customer an approved revised service window.
6. Offer a refund if service cannot be provided or the customer declines rescheduling.

Do not leave a paid booking indefinitely unresolved.

---

# 14. CONTRACTOR RELIABILITY AND ACCOUNTABILITY

Create an internal reliability system separate from customer reviews and paid membership status.

## 14.1 Reliability metrics

Track:

- Claimed assignments.
- Completed assignments.
- On-time completions.
- Scheduling confirmations.
- Avoidable cancellations.
- Avoidable missed deadlines.
- Abandoned assignments.
- Excused cancellations.
- Customer communication responsiveness.
- Quality-related remediation.
- Successful rescue completions.

Display meaningful performance metrics to contractors.

Avoid presenting an unexplained opaque score as the sole basis for restrictions.

## 14.2 Reliability score

Support a configurable 0–100 reliability score based on documented marketplace performance.

Proposed inputs:

- On-time fulfillment.
- Assignment completion rate.
- Scheduling reliability.
- Avoidable cancellation rate.
- Communication responsiveness.

Exclude approved safety, weather, access and emergency exceptions from negative reliability calculations.

Use sufficient sample sizes.

New contractors should display limited performance history rather than being assigned an artificially poor score.

Document score calculation rules and version changes.

## 14.3 Progressive accountability

Proposed default policy:

| Event | Consequence |
|---|---|
| First avoidable missed deadline | Formal warning |
| Second within rolling 30 days | 24-hour claiming restriction |
| Third within rolling 30 days | 7-day claiming restriction |
| Fourth within rolling 30 days | Account review |
| Repeated abandonment | Potential deactivation |
| Suspected fraudulent completion | Temporary restriction pending review |
| Unsafe conditions | No penalty when appropriately documented |
| Weather-related safety issue | No penalty |
| Customer access issue | No penalty when appropriately documented |
| Legitimate emergency | Excused or individually reviewed |

Do not hardcode these thresholds.

Support configurable policy versions.

Paid memberships do not exempt contractors from marketplace accountability.

## 14.4 Restrictions

Restrictions may affect:

- Ability to claim new jobs.
- Maximum simultaneous assignments.
- Eligibility for increased crew capacity.
- Access to specific service types where justified.

Restrictions must not automatically cancel safe, viable existing assignments.

Review existing commitments individually.

Contractors must retain access to:

- Earned compensation.
- Payout history.
- Relevant financial records.
- Restriction explanations.
- Support.
- Appeals.

## 14.5 Contractor reliability dashboard

Show:

- Current account standing.
- On-time completion percentage.
- Completed jobs.
- Avoidable missed deadlines.
- Excused exceptions.
- Active restrictions.
- Restriction expiration.
- Relevant policy explanation.
- Appeal action.

Example:

Account standing: Good

On-time completion: 97%

Completed jobs: 84

Avoidable missed deadlines: 1

Active restrictions: None

## 14.6 Appeals

Contractors can appeal:

- Incorrect deadline classification.
- Reclamation decisions.
- Reliability events.
- Temporary restrictions.
- Quality-related compensation decisions.
- Deactivation.

Provide:

- Reason for the original decision.
- Supporting event history.
- Evidence submission.
- Human review.
- Written resolution.
- Corrected records where appropriate.

---

# 15. PREVENTING JOB HOARDING

Separate membership volume quotas from active assignment capacity.

## 15.1 Default active limits

| Membership | Maximum unfinished assignments |
|---|---|
| Free | 1 |
| Hustler | 2 |
| Pro | 5 |
| Verified multi-crew business | Approved capacity |

An unfinished assignment includes an active job that has not been completed, released, canceled or otherwise resolved.

A properly submitted completed job awaiting administrative quality review should normally release active fulfillment capacity, while remaining subject to evidence and payment review.

## 15.2 Capacity enforcement

Before claiming:

- Count active assignments.
- Check scheduled commitments.
- Check applicable daily quota.
- Check monthly quota.
- Check crew availability.
- Check remaining fulfillment time.

Do not allow overlapping commitments beyond verified crew capacity.

## 15.3 Capacity increases

Administrators may approve increased capacity for:

- Verified additional crews.
- Demonstrated operational capability.
- Consistently reliable fulfillment.

Capacity increases must be auditable.

Do not reward unsafe speed or encourage excessive workloads.

## 15.4 Capacity reductions

Temporary reductions may be appropriate after documented repeated abandonment or capacity-related fulfillment failures.

Provide a clear explanation and review process.

---

# 16. CUSTOMER SERVICE RECOVERY GUARANTEE

GutterMade is responsible for coordinating customer recovery when an assignment fails.

## 16.1 Customer remedies

| Situation | Resolution |
|---|---|
| Original contractor unavailable | Priority reassignment |
| Original deadline at risk | Proactive notification and recovery |
| Original deadline missed | Replacement window or refund option |
| Replacement contractor available | Confirm revised service window |
| Customer declines replacement | Refund unperformed service |
| No replacement available | Refund or approved rescheduling |
| GutterMade-caused delay | Optional recovery credit |
| Unsafe weather | Safe rescheduling or applicable refund |
| Partial service | Individual remediation and financial review |

## 16.2 Recovery credits

Proposed default: $20 future service credit for qualifying GutterMade-caused delays.

Credits must be:

- Configurable.
- Auditable.
- Clearly disclosed.
- Associated with the original booking.
- Subject to approved eligibility rules.

A future service credit does not replace a refund to which the customer is entitled.

Do not automatically issue duplicate credits for repeated events on the same booking.

## 16.3 Customer communications

Example messages:

"Your gutter cleaning is still scheduled. We're confirming your contractor's availability."

"We're arranging a replacement professional. Your original price remains unchanged."

"We weren't able to complete your service within the original window. You can choose a new appointment or request a refund."

Keep communication factual and professional.

Do not blame individual contractors publicly.

## 16.4 Customer cancellation

Define a transparent cancellation policy covering:

- Cancellation before assignment.
- Cancellation after assignment.
- Cancellation before arrival.
- Cancellation after arrival.
- Partial service.
- Weather-related cancellation.
- Contractor failure.
- GutterMade failure.

Do not invent undisclosed cancellation charges.

---

# 17. CONTRACTOR SERVICE WORKFLOW

Stage 1: Assignment overview. Show exact service address, approved access instructions, service type, compensation, service window, completion deadline, navigation shortcut, and relevant property information.

Stage 2: En route. Contractor selects "On my way." Notify customer. Optional consent-based location sharing begins.

Stage 3: Arrival. Contractor selects "I've arrived." Record arrival timestamp. Location verification may assist confirmation. GPS inaccuracies alone must not establish misconduct.

Stage 4: Property assessment. Confirm property matches booking, access is available, conditions permit safe service, and service scope is understood. Provide immediate exception reporting.

Stage 5: Before photographs. Require relevant before-service documentation. Use labeled photo slots for property sections. Allow additional images and optional video. Avoid unnecessary collection of occupants, neighboring properties and private interiors.

Stage 6: Service in progress. Provide service checklist, customer instructions, issue reporting, remaining service window, and offline progress preservation. Deadline indicators must not pressure contractors into unsafe work.

Stage 7: After photographs. Require corresponding after-service evidence. Record completed sections, inaccessible sections, relevant observations, and approved exceptions.

Stage 8: Completion submission. Require necessary documentation. Record actual completion and submission timestamps separately. Prevent duplicate submissions from creating duplicate financial obligations.

Stage 9: Quality review. Display "Service submitted. Your completion is being reviewed." Show the actual approval and payout status.

Stage 10: Compensation. After approval, update earnings, create or release the payable obligation, initiate transfer or payout according to the approved payment schedule, and notify the contractor. Never fabricate an instant payment confirmation.

---

# 18. EXCEPTIONS AND SAFETY

Provide a dedicated exception reporting workflow.

Reasons: unsafe weather, unsafe property conditions, incorrect property classification, customer access unavailable, equipment issue, illness, emergency, scheduling conflict, customer-requested rescheduling, connectivity problem, other.

Collect only necessary supporting information. Allow optional photographs where appropriate.

## 18.1 Safety exceptions

Contractors must be able to stop or decline unsafe work without an automatic reliability penalty.

Do not require unsafe photographs or evidence collection.

Do not incentivize contractors to continue during dangerous conditions to avoid losing membership privileges.

## 18.2 Customer access exceptions

Record arrival information, relevant access problem, reasonable contact attempts, customer communication, and proposed resolution.

Determine whether rescheduling, reassignment or cancellation is appropriate.

## 18.3 Emergency exceptions

Allow timely reporting when practical.

Provide retrospective review when an emergency prevents immediate reporting.

## 18.4 Weather-related market pause

Allow regional administrators to pause or restrict dispatch during unsafe weather conditions.

Affected bookings should enter an appropriate rescheduling workflow.

Preserve accurate reporting of excused delays.

---

# 19. JOB STATE MACHINE

Separate booking, assignment, service, recovery and financial states.

## 19.1 Booking states

Draft. Payment pending. Confirmed. Matching. Assigned. Scheduled. In fulfillment. Recovery required. Reschedule pending. Completed. Canceled. Closed.

## 19.2 Assignment states

Available. Claimed. Scheduling confirmation pending. Scheduled. Reconfirmation required. En route. Arrived. In progress. Completion submitted. Completed. Released. Revoked. Overdue. Exception review.

## 19.3 Recovery states

Not required. Recovery evaluation. Reclamation pending. Rescue available. Rescue assigned. Rescue in progress. Recovery completed. Customer rescheduling required. Refund required. Recovery closed.

## 19.4 Quality states

Not submitted. Submitted. Under review. Additional evidence requested. Approved. Remediation required. Disputed. Closed.

## 19.5 Payment states

Payment pending. Authorized. Captured. Failed. Refund pending. Partially refunded. Refunded. Disputed.

## 19.6 Compensation states

Conditional. Pending completion. Pending approval. Approved. Payable. Transfer pending. Transferred. Paid. Failed. Adjusted. Under review.

All state transitions must be validated server-side.

Maintain an append-only event history identifying previous state, new state, actor, timestamp, reason, related assignment, related booking, and relevant financial effect.

---

# 20. QUALITY ASSURANCE

## 20.1 Automated screening

Check required photographs, missing service sections, unsupported files, obvious duplicate uploads, unusual completion patterns, property discrepancies, and missing checklist items.

AI-assisted review may support evidence screening.

AI must not be treated as definitive proof of fraud or service completion.

## 20.2 Human review

Provide a dedicated quality review queue.

Reviewers can view booking information, compare before-and-after evidence, review completion timestamps, approve service, request clarification, request additional evidence, investigate partial completion, initiate remediation, escalate financial issues, and provide written reasons for adverse decisions.

## 20.3 Review strategy

Support configurable policies for new contractor review, random sampling, customer-reported issues, higher-risk transactions, and automatic approval for eligible low-risk completions.

## 20.4 Remediation

If service is incomplete: customer reports a concern, GutterMade reviews evidence, appropriate remediation is determined, original contractor may be offered an opportunity to resolve the issue, replacement contractor may be assigned, compensation and expenses are reviewed, and the customer receives resolution.

Do not create a new customer charge for correcting an approved service deficiency.

---

# 21. CONTRACTOR EARNINGS AND FINANCIAL UX

Create a clean, Uber Driver-inspired earnings interface.

Primary figures: earned today, earned this week, earned this month, pending approval, available for payout.

Provide charts and date ranges: today, week, month, year, custom range.

Additional analytics: completed jobs, average compensation, single-story versus two-story jobs, rescue jobs completed, rescue incentives earned, recorded service hours, estimated gross compensation per recorded service hour, membership benefit comparison, referral earnings, payout history.

Clearly distinguish customer service price, base contractor compensation, rescue incentives, membership charges, tips if supported, pending compensation, approved compensation, paid compensation, and adjustments.

Do not describe gross compensation as profit.

Optional contractor expense estimator: fuel, labor, equipment, insurance, other expenses.

---

# 22. PAYMENT AND PAYOUT ARCHITECTURE

Use marketplace-compatible payment infrastructure, preferably Stripe Connect and Stripe Billing.

Use hosted onboarding and secure payment components.

Do not store raw card information or contractor banking credentials.

## 22.1 Customer payments

Support payment intents, payment authorization, payment capture, authentication, payment failures, refunds, partial refunds, chargebacks, promotional credits, receipts, and reconciliation.

Choose the appropriate payment capture and transfer model after validating marketplace structure and provider requirements.

Do not describe held funds as escrow unless legally authorized.

## 22.2 Contractor payouts

Support connected payout accounts, verification requirements, pending compensation, approved compensation, transfers, scheduled payouts, instant payouts where genuinely supported, payout failures, reversals, and financial statements.

The historical Found banking partnership may be supported as an optional resource.

Do not require contractors to open a specific bank account.

## 22.3 Reassignment accounting

A booking may have multiple historical assignments but only one valid active fulfillment assignment at a time.

Maintain separate compensation records for each assignment.

An abandoned, unperformed assignment must not create an earned payout.

A replacement assignment receives its own locked compensation snapshot.

If multiple contractors legitimately perform portions of a service, compensation must be reviewed and reconciled.

## 22.4 Rescue incentive accounting

Record base contractor compensation, rescue incentive, total agreed compensation, funding source, approval policy, applicable financial limit, and final platform gross share.

Prevent duplicate incentive payments.

## 22.5 Financial reliability

Implement signed webhooks, replay protection, unique event identifiers, idempotent payment operations, reconciliation jobs, failed payout recovery, auditable adjustments, and immutable compensation snapshots.

Membership changes must not retroactively alter agreed compensation.

---

# 23. REFERRAL AND AFFILIATE SYSTEM

Maintain separate customer and contractor referral programs.

## 23.1 Customer referral program

Proposed initial configuration:

- Referred customer receives $20 off their first eligible cleaning.
- Eligible referrer earns 5% of qualifying completed service revenue.

Keep disabled until approved.

Support referral links, referral codes, attribution, conversion tracking, pending rewards, approved rewards, and reward history.

## 23.2 Contractor referral program

Preserve the original Pro referral benefit.

Commission: 30% of qualifying referred contractor membership payments.

Examples:

- Hustler subscription: $4.20 commission.
- Pro subscription: $8.70 commission.

Pay commissions only on qualifying collected membership revenue.

Reconcile refunded or reversed payments.

## 23.3 Future referral configurations

Support fixed rewards, percentage-based rewards, time-limited recurring commissions, platform commission-based rewards, and customer service credits.

Do not automatically stack multiple referral programs.

No multilevel recruitment structures, downlines, equity or recruitment-only compensation.

## 23.4 Referral abuse

Detect and review self-referrals, duplicate accounts, circular referrals, refunded purchases, suspicious payment reuse, invalid attribution, and promotional exploitation.

---

# 24. TERRITORY AND MARKET MANAGEMENT

Design for nationwide geographic expansion.

Geographic hierarchy: country, state, county, city, ZIP code, custom service polygon.

## 24.1 Contractor service territories

Allow contractors to select ZIP codes, configure service radius, select multiple approved territories, pause availability, and configure service preferences.

Location permission should enhance discovery, not be mandatory for browsing saved territories.

## 24.2 Market statuses

Planned. Waitlist. Contractor recruitment. Limited launch. Active. Temporarily paused.

## 24.3 Market capacity

Manage contractor saturation using active contractors, verified crew capacity, customer demand, available service hours, unclaimed jobs, average time to claim, fulfillment rates, rescue job frequency, and seasonal demand.

Contractor waitlists must reflect genuine market conditions.

Do not fabricate scarcity.

## 24.4 Market fulfillment settings

Configure per market: standard fulfillment window, operating hours, scheduling confirmation deadline, reminder thresholds, dispatch priority windows, reclamation conditions, rescue incentives, rescue escalation limits, customer recovery credits, weather-related restrictions, and contractor capacity policies.

## 24.5 Market health

Track paid bookings, active contractors, unclaimed jobs, average time to claim, on-time fulfillment, missed deadlines, rescue job volume, rescue success rate, average rescue cost, cancellation rate, customer acquisition cost, revenue, contractor earnings, contribution margin, and repeat customers.

---

# 25. ADMINISTRATION APPLICATION

Build a separate desktop-optimized back-office application.

## 25.1 Operations dashboard

Show today's bookings, active jobs, unclaimed jobs, scheduling confirmations overdue, jobs approaching deadlines, jobs at risk, overdue jobs, active rescue jobs, unclaimed rescue jobs, contractors currently active, pending applications, quality review queue, pending payouts, refund requests, revenue, gross platform commission, and market performance.

Provide a live operational event feed.

## 25.2 Dispatch control center

Create a dedicated dispatch board.

Suggested columns: new paid bookings, available jobs, claimed, scheduling pending, scheduled, in progress, at risk, overdue, rescue available, rescue assigned, completed.

Provide map view, table view, deadline sorting, market filtering, contractor filtering, service-type filtering, rescue-only view, and bulk operational review where appropriate.

Highlight actual operational risks.

## 25.3 Job management

Show customer booking, service address, original deadline, current deadline, active assignment, historical assignments, contractor compensation, rescue incentives, payment details, messages, photo evidence, event timeline, and exception history.

Authorized actions: reschedule, reassign, release assignment, create rescue job, approve rescue incentive, cancel, contact customer, contact contractor, review completion, approve refund, escalate.

Require reasons for significant administrative actions.

## 25.4 Recovery control center

Create a dedicated recovery queue.

Display original booking, original contractor, failure reason, remaining customer fulfillment time, recovery attempts, current rescue compensation, customer communication status, customer-approved revised deadline, available eligible contractor capacity, total recovery cost, and required next action.

Allow operations staff to resolve exceptions without manipulating historical records.

## 25.5 Contractor management

Show identity, business information, verification, membership, service areas, insurance expiration, applicable license expiration, active assignments, completed jobs, earnings, reliability metrics, avoidable failures, excused exceptions, active restrictions, appeals, referral activity, and account history.

## 25.6 Customer management

Show contact information, properties, booking history, lifetime spending, service failures, recovery credits, refund history, support cases, referrals, and communication history.

## 25.7 Financial administration

Provide revenue ledger, contractor payable ledger, membership reporting, rescue incentive reporting, recovery cost reporting, refund reporting, chargebacks, payout reconciliation, referral liabilities, recovery contribution accounting, tax-related exports, and CSV export.

Date and market filters.

## 25.8 Membership administration

Configure plan name, subscription price, contractor share, daily quota, monthly quota, active assignment limit, priority access, referral eligibility, promotions, grandfathered plans, and lifetime grants.

Version all changes.

## 25.9 Business rules administration

See section 5.9. Show effective dates and policy version history. Changes must not silently alter previously accepted customer or contractor commitments.

---

# 26. COMMUNICATION AND NOTIFICATIONS

Build secure in-app messaging associated with bookings and support cases.

Support homeowner to assigned contractor, homeowner to support, contractor to support, and regional operations communication.

Avoid unnecessary exposure of private telephone numbers.

## 26.1 Notification channels

In-app. Push notifications. Email. SMS where consent and operational requirements permit.

## 26.2 Homeowner notifications

Booking confirmed. Contractor assigned. Service scheduled. Contractor en route. Service started. Service completed. Completion report available. Review request. Appointment at risk. Replacement contractor being arranged. Replacement contractor assigned. Reschedule request. Refund confirmation. Recovery credit. Support response. Seasonal reminder.

## 26.3 Contractor notifications

New eligible job. Early-access opportunity. Rescue job available. Job claimed. Scheduling confirmation required. Scheduling deadline approaching. Upcoming appointment. Completion deadline approaching. Fulfillment reconfirmation required. Critical deadline warning. Assignment reclaimed. Reliability warning. Account restriction. Appeal resolution. Customer message. Completion review. Compensation approved. Payout sent. Payout failed. Verification expiration. Subscription renewal. Membership payment failure. Referral reward.

## 26.4 Notification reliability

Implement delivery tracking, retry policies, duplicate prevention, notification preferences, quiet hours, appropriate urgent notification exceptions, and consent management.

Do not assume that sending a notification proves the recipient read it.

---

# 27. REPUTATION AND COMMUNITY

## 27.1 Verified reviews

Only customers with qualifying completed bookings can submit service reviews.

Collect overall satisfaction, communication, professionalism, service quality, and optional written feedback.

Provide moderation and dispute procedures.

Membership level must not influence review ratings.

Keep customer reviews separate from internal contractor reliability.

## 27.2 Achievements

Support optional GutterGang achievements: first completed job, ten completed jobs, fifty completed jobs, one hundred completed jobs, excellent fulfillment history, successful rescue service, long-term membership, founding contractor, OG GutterGang member.

Reward quality and legitimate participation, not unsafe speed.

## 27.3 Community resources

Include community announcements, educational resources, membership updates, merchandise, business resources, and an optional external Discord community.

Discord must not remain the authoritative job marketplace.

## 27.4 Historical promotions

Support configurable founding contractor campaigns, lifetime Pro grants, founding member pendants, exclusive merchandise, and member discounts.

Historical prize draws remain disabled unless legally reviewed and approved.

No blockchain, tokens, NFTs, DAOs, contractor equity or gambling mechanics.

---

# 28. DESIGN SYSTEM

## 28.1 Design direction

Create a premium consumer utility application.

The product should feel Uber-esque, map-first, fast, modern, trustworthy, practical, effortless, designed for real work, and optimized for mobile outdoor use.

Do not copy another company's proprietary interface or branding.

## 28.2 Visual identity

Use existing approved GutterMade brand assets where available.

If unavailable, use a temporary wordmark.

Proposed palette:

| Token | Value |
|---|---|
| Background | #F8F9F8 |
| Surface | #FFFFFF |
| Foreground | #101310 |
| Muted | #66706A |
| Primary | #16794B |
| Primary hover | #11663F |
| Border | #E3E7E3 |
| Dark surface | #141815 |
| Success | #168653 |
| Warning | #B7791F |
| Error | #C03939 |

Use near-black surfaces, white backgrounds, restrained green accents and high-contrast typography.

Support light and dark themes where appropriate.

## 28.3 Typography

Use Geist, Inter or a comparable highly legible sans-serif.

Prioritize large compensation figures, clear service prices, compact labels, readable body text, tabular financial numerals, and consistent hierarchy.

## 28.4 Layout patterns

Use a four- or eight-point spacing system, large touch targets, sticky primary actions, bottom navigation, draggable bottom sheets, map overlays, contextual action menus, accessible dialogs, skeleton loading states, meaningful empty states, and clear error recovery.

Avoid excessive cards, excessive gradients, glassmorphism, generic SaaS layouts, decorative analytics, dense mobile forms, excessive animations, and fake AI-generated customer imagery.

## 28.5 Deadline visual hierarchy

Normal assignments should display the remaining time neutrally.

Approaching deadlines may receive restrained warning treatment.

Critical overdue assignments should clearly identify the required action.

Rescue jobs should have a distinct priority indicator.

Do not use excessive red warnings or artificial urgency.

## 28.6 Accessibility

Target WCAG 2.2 AA.

Include keyboard navigation, screen reader support, visible focus, accessible contrast, reduced motion, accessible map alternatives, approximately 44-pixel minimum touch targets, and status information not dependent solely on color.

## 28.7 Outdoor usability

Contractors may use the application in bright daylight or difficult connectivity conditions.

Prioritize high contrast, large buttons, minimal typing, reliable camera workflows, persistent progress, and clear synchronization status.

---

# 29. COMPLETE SCREEN INVENTORY

Public: landing page, how it works, services and pricing, service areas, mission, contractor recruitment, membership comparison, FAQ, contact, service guarantee, privacy policy, terms, contractor agreement, service policies, sign in, registration.

Homeowner: booking wizard, checkout, confirmation, dashboard, active booking tracking, booking history, booking details, service recovery status, rescheduling, cancellation, refund status, service report, photo gallery, reviews, saved properties, payment methods, receipts, messages, referrals, recovery credits, notifications, settings, support.

Contractor: recruitment page, onboarding, application status, verification documents, membership selection, subscription management, explore map, job list, standard job details, rescue job details, claim confirmation, active assignments, schedule, scheduling confirmation, fulfillment reconfirmation, deadline warnings, exception reporting, assignment release, navigation, arrival, before photographs, service checklist, after photographs, completion submission, job history, earnings, payouts, reliability dashboard, restrictions, appeals, service territories, availability, crew management, messages, reviews, achievements, referrals, community resources, support, settings.

Administration: operations dashboard, dispatch board, marketplace map, job management, recovery control center, rescue jobs, deadline monitoring, customers, contractors, applications, verification queue, memberships, reliability management, restrictions, appeals, quality review, disputes, refunds, financial ledger, payouts, rescue incentive reporting, markets, territories, waitlists, referrals, promotions, impact reporting, analytics, notifications, support, audit logs, permissions, business rules, platform settings.

---

# 30. TECHNICAL ARCHITECTURE

Recommended stack:

- Next.js App Router.
- TypeScript.
- React.
- Tailwind CSS.
- Accessible reusable component primitives.
- Supabase Authentication.
- PostgreSQL.
- PostGIS.
- Supabase Storage.
- Supabase Realtime.
- Stripe Connect.
- Stripe Billing.
- Mapbox or Google Maps.
- Transactional email.
- SMS provider.
- Web Push.
- Vercel.
- Centralized error monitoring.
- Privacy-conscious product analytics.
- Reliable background job infrastructure.

Use a modular monolith initially.

Do not introduce unnecessary microservices.

Do not implement multiple authentication or payment systems without a specific requirement.

## 30.1 Domain modules

Authentication. Users and permissions. Customers. Properties. Contractors. Contractor organizations. Verification. Memberships. Geography. Service catalog. Bookings. Dispatch. Claim eligibility. Assignments. Scheduling. Deadline enforcement. Reclamation. Rescue dispatch. Reliability. Restrictions. Appeals. Service evidence. Quality review. Payments. Ledger. Payouts. Messaging. Notifications. Referrals. Promotions. Administration. Analytics.

Business rules must live in reusable domain services.

Do not scatter critical rules across page components.

## 30.2 Background processing

Implement reliable background jobs for membership release windows, scheduling confirmation reminders, scheduling deadline enforcement, fulfillment reminders, contractor reconfirmation, critical deadline review, overdue detection, assignment reclamation, rescue job creation, rescue notification, rescue incentive escalation, restriction expiration, appointment reminders, payment reconciliation, payout updates, referral processing, verification expiration, and seasonal customer reminders.

Background tasks require idempotency, retry handling, execution history, observability, failure alerts, dead-letter handling, and safe replay.

## 30.3 Deadline engine architecture

Use persisted deadline records and reliable scheduled execution.

The browser is not the authoritative deadline engine.

Each deadline event must reference booking, assignment, deadline type, scheduled execution time, policy version, expected assignment state, execution status, and idempotency key.

Before executing an enforcement event: reload current booking and assignment state, verify the deadline remains applicable, check whether service has completed, check approved exceptions, check whether the assignment has changed, execute the appropriate action atomically, and record the outcome.

A stale timer associated with a previous assignment must not revoke a replacement assignment.

## 30.4 Geographic architecture

Use PostGIS for distance queries, radius searches, territory matching, market polygons, ZIP coverage, and geographic clustering.

Return only eligible marketplace data.

Do not expose nationwide customer address records to the browser.

---

# 31. DATABASE REQUIREMENTS

Design normalized relational tables with foreign keys, indexes, constraints and audit timestamps.

Identity: users, user_profiles, roles, user_roles, organizations, organization_members, authentication_events.

Customers and properties: customers, properties, property_access_details, property_images, customer_preferences.

Contractors: contractor_profiles, contractor_businesses, contractor_crew_members, contractor_verifications, contractor_documents, contractor_availability, contractor_service_areas, contractor_capabilities, contractor_capacity_rules, contractor_restrictions.

Memberships: membership_plans, membership_plan_versions, contractor_subscriptions, membership_entitlements, membership_usage, membership_promotions.

Services and geography: service_products, service_price_versions, markets, service_areas, service_area_postal_codes, market_capacity_rules, market_fulfillment_rules, market_waitlists.

Bookings and assignments: bookings, booking_items, booking_status_events, jobs, job_release_rules, job_assignments, job_claim_attempts, job_events, job_schedule_windows, job_exceptions, job_checklist_items, job_evidence.

Deadlines and recovery: fulfillment_policy_versions, assignment_deadlines, deadline_events, deadline_extensions, contractor_confirmations, assignment_reclamations, rescue_jobs, rescue_incentives, rescue_dispatch_events, recovery_cases, recovery_case_events, customer_recovery_credits.

Reliability and appeals: reliability_policy_versions, contractor_reliability_events, contractor_reliability_snapshots, contractor_warnings, contractor_restriction_events, contractor_appeals, contractor_appeal_events.

Quality assurance: quality_reviews, quality_review_events, remediation_cases, remediation_events.

Finance: customer_payments, payment_events, contractor_compensation, financial_transactions, ledger_entries, contractor_transfers, contractor_payouts, refunds, chargebacks, payment_webhook_events, payout_reconciliation_records.

Communication: conversations, conversation_members, messages, message_attachments, notifications, notification_preferences, notification_delivery_events.

Referrals and promotions: referral_codes, referral_attributions, referral_programs, referral_rewards, promotions, promotion_redemptions.

Reputation and impact: customer_reviews, contractor_achievements, contractor_achievement_awards, impact_programs, impact_contributions, impact_distributions.

Administration: support_cases, support_case_events, audit_logs, feature_flags, platform_settings, business_rule_versions, scheduled_tasks, background_job_executions.

This entity inventory defines required capabilities, not a mandate to create redundant tables.

Consolidate entities when appropriate without sacrificing integrity or auditability.

## 31.1 Required constraints

Enforce:

- One valid active assignment per job.
- Unique financial event identifiers.
- Unique payment webhook identifiers.
- Unique active rescue availability per job.
- Nonnegative applicable monetary values.
- Valid deadline relationships.
- Valid membership versions.
- Valid state transitions.
- Authorized assignment access.
- Historical compensation preservation.

## 31.2 Historical snapshots

Capture customer service price, membership plan version, contractor compensation percentage, base compensation, rescue incentive, accepted deadline, applicable policy version, and relevant assignment capacity rules.

Do not derive historical compensation from current membership configuration.

---

# 32. SECURITY AND PRIVACY

Implement security from the beginning.

Requirements: server-side authorization, database row-level security, role-based access, organization-level isolation, secure authentication, rate limiting, input validation, output sanitization, CSRF protection where applicable, secure file uploads, private storage, expiring signed URLs, signed payment webhooks, secrets management, audit logging, session revocation, administrative MFA, backup and recovery.

## 32.1 Customer privacy

Unassigned contractors receive only approximate locations and necessary nonidentifying service information.

Assigned contractors receive necessary fulfillment details.

When an assignment ends, revoke unnecessary access to exact address, gate codes, customer contact details, private property images, and booking conversations.

Retain only information required for legitimate operational, financial or legal purposes.

## 32.2 Contractor privacy

Do not expose bank details, identity documents, home addresses, private telephone numbers, sensitive background information, recovery history, or location outside authorized active service.

## 32.3 Photo privacy

Avoid unnecessary collection of occupants, vehicle plates, private interiors, neighboring properties, and sensitive personal information.

Define retention and deletion policies.

## 32.4 Fraud monitoring

Monitor duplicate payments, duplicate assignments, suspicious account creation, referral abuse, false completion, reused evidence, account takeover, unauthorized financial adjustments, and rescue incentive manipulation.

Provide human review and appeal mechanisms.

---

# 33. LEGAL AND OPERATIONAL REQUIREMENTS

Before production launch, validate Oregon and applicable state licensing requirements, insurance requirements, independent contractor classification, marketplace responsibilities, consumer protection, service guarantee terms, cancellation and refund policies, payment provider compliance, tax obligations, contractor tax reporting, worker safety obligations, privacy requirements, referral rules, promotional rules, recovery contribution disclosures, background screening requirements if used, contractor restriction policies, membership billing during restrictions, and compensation treatment after partial service.

Do not assume that describing workers as independent contractors establishes their legal classification.

Contractors must retain genuine control over availability, job selection and business operations.

Accepted assignments may carry transparent contractual fulfillment obligations, subject to applicable law.

Do not pressure contractors into unsafe work through deadline penalties, incentives or reliability scoring.

Legal and operational requirements must be reviewed before enabling production transactions.

---

# 34. ANALYTICS AND BUSINESS INTELLIGENCE

## 34.1 Customer funnel

Track landing page visits, address submissions, service eligibility, service selection, checkout initiated, payment completed, booking conversion, booking abandonment, repeat bookings, and referral conversion.

## 34.2 Contractor funnel

Track recruitment visits, applications started, applications completed, applications approved, first job claimed, first job completed, membership conversion, contractor retention, membership churn, and contractor inactivity.

## 34.3 Marketplace performance

Track gross merchandise value, platform service revenue, membership revenue, contractor compensation, available jobs, claim rate, average time to claim, unfilled bookings, completion rate, on-time fulfillment, customer cancellations, contractor cancellations, quality failure rate, repeat service rate, revenue by market, and contribution margin.

## 34.4 Deadline and recovery analytics

Track scheduling confirmation compliance, average time to schedule, original deadline fulfillment rate, revised deadline fulfillment rate, avoidable missed deadlines, excused delays, at-risk assignments, reclaimed assignments, voluntary assignment releases, rescue jobs created, rescue jobs claimed, rescue completion rate, average rescue claim time, average recovery time, average rescue incentive, total rescue incentive spending, recovery credits issued, refunds caused by failed fulfillment, customer retention after recovery, and repeat contractor failures.

Do not conceal missed original deadlines by replacing them with revised deadlines.

Report both original and customer-approved revised performance.

## 34.5 Geographic expansion analytics

Identify unserved customer demand, insufficient contractor coverage, contractor saturation, seasonal demand, excessive travel requirements, markets with frequent rescue jobs, markets requiring recruitment, and markets with weak contribution margins.

Support daily, weekly, monthly, annual and custom-date reporting.

Use actual operational data.

---

# 35. PERFORMANCE AND RELIABILITY

Target fast mobile first load, responsive map interaction, efficient geographic queries, minimal JavaScript payload, progressive image uploads, image compression, lazy-loaded galleries, server-rendered public pages, cached public service-area content, and reliable transactional processing.

## 35.1 Offline support

Preserve permitted local drafts for unsubmitted photographs, service checklist progress, service notes, and pending evidence uploads.

Protect sensitive local information.

Clearly display: saved locally, upload pending, upload failed, synchronizing, submitted.

Never claim remote completion while submission remains offline.

## 35.2 Operational resilience

A failure of email, SMS, push notifications or the map provider must not corrupt booking or financial records.

Deadline enforcement must continue independently of browser sessions.

Payment failures must not create duplicate jobs.

Background job retries must not create duplicate reclamations, rescue jobs or bonuses.

## 35.3 Monitoring

Alert authorized operations staff when deadline enforcement tasks fail, rescue jobs remain unclaimed, payment reconciliation fails, payouts fail, duplicate event processing is detected, marketplace coverage becomes insufficient, or service evidence uploads repeatedly fail.

---

# 36. SEO AND CUSTOMER ACQUISITION

Build public pages capable of attracting organic local search traffic.

Support gutter cleaning service pages, genuine service-area pages, state and county coverage, city-specific pages where actual coverage exists, unique metadata, canonical URLs, sitemap, structured data, social preview metadata, and fast rendering.

Example: `/gutter-cleaning/oregon/mcminnville`

City pages include actual availability, standard pricing, booking widget, relevant local information, and genuine reviews where available.

Do not generate thousands of low-quality pages for unserved markets.

Do not create fake business addresses or fabricated Google Business profiles.

Support campaign attribution and referral tracking.

---

# 37. IMPLEMENTATION PHASES

## Phase 1: Foundation

Repository structure. Design system. Authentication. Roles. Database migrations. Data access policies. Service catalog. Geographic markets. Development environments. Testing infrastructure.

## Phase 2: Customer booking

Public website. Address validation. Property eligibility. Saved properties. Booking wizard. Payment processing. Booking confirmation. Customer dashboard.

## Phase 3: Contractor marketplace

Contractor onboarding. Verification. Memberships. Territories. Availability. Map-first job exploration. Claim eligibility. Atomic assignment. Capacity enforcement. Scheduling.

## Phase 4: Deadline enforcement and recovery

Persisted deadline records. Scheduling confirmation deadlines. Fulfillment deadlines. Automated reminders. Reconfirmation. Critical deadline review. Automatic reclamation. Rescue job creation. Immediate rescue dispatch. Rescue incentives. Customer recovery communication. Reliability events. Restrictions. Appeals.

Do not postpone this phase until after production launch.

The marketplace is not operationally complete without failed-assignment recovery.

## Phase 5: Service fulfillment

Assignment details. Messaging. Arrival. Exception reporting. Before photographs. Service checklist. After photographs. Completion submission. Quality review. Remediation.

## Phase 6: Financial operations

Compensation snapshots. Financial ledger. Rescue incentive accounting. Contractor transfers. Payout tracking. Membership billing. Refunds. Recovery credits. Reconciliation.

## Phase 7: Administration

Operations dashboard. Dispatch control center. Recovery control center. Market capacity management. Reliability management. Support cases. Business rule configuration. Audit logs.

## Phase 8: Growth

Referrals. Recurring service reminders. Customer retention. Market waitlists. Local SEO. Contractor recruitment. Analytics. Achievements. Community resources.

## Phase 9: Production validation

Security review. Payment testing. Permission testing. Mobile usability testing. Accessibility testing. Claim concurrency testing. Deadline engine testing. Reclamation concurrency testing. Rescue dispatch testing. Financial reconciliation. Failure recovery testing. Legal review. Production documentation.

Prioritize foundational booking, claiming, fulfillment, recovery and payouts over decorative growth features.

---

# 38. ACCEPTANCE TESTS

The product is not complete until these workflows function end to end.

38.1 Customer purchase. An eligible homeowner can purchase single-story cleaning for $199 and two-story cleaning for $249. Failed payments do not create available jobs. Unsupported properties do not silently enter dispatch.

38.2 Membership compensation. Free receives 50%, Hustler 60%, Pro 70%. Membership access windows and quotas are enforced server-side.

38.3 Simultaneous claiming. Multiple eligible contractors attempt to claim the same job. Exactly one succeeds. Exactly one active assignment exists. No duplicate compensation obligation is created.

38.4 Active assignment capacity. Free with one unfinished assignment cannot claim another. Hustler with two cannot. Pro with five cannot unless approved capacity permits it. Completing or appropriately releasing an assignment restores capacity. Daily and monthly quotas remain independently enforced.

38.5 Scheduling deadline. A contractor claims a flexible job and fails to confirm scheduling within five hours. The system detects expiration, validates current state, reclaims when appropriate, records the reason, restores unused capacity, updates dispatch, and notifies affected parties. No second customer charge occurs.

38.6 Original completion deadline. A customer books with a 48-hour commitment. A contractor claims 12 hours later. The contractor receives 36 remaining hours, not a new 48-hour window.

38.7 Critical deadline intervention. An unfinished assignment reaches the critical review threshold. The contractor is unresponsive and lacks a viable service plan. The system evaluates and initiates appropriate recovery before the customer deadline expires.

38.8 Missed deadline. An unstarted assignment expires. The system marks it overdue, reclaims it, records a reliability event where appropriate, creates rescue availability, and notifies the customer and eligible replacement contractors.

38.9 In-progress deadline expiration. A contractor is actively performing service when the deadline expires. The system escalates for review rather than automatically dispatching a second contractor.

38.10 Rescue priority. A rescue job becomes available. Free, Hustler and Pro contractors receive immediate access if otherwise eligible. Normal membership priority windows do not delay rescue access.

38.11 Rescue compensation. A Pro contractor claims a two-story rescue job with a $25 incentive. Record customer price $249, base compensation $174.30, rescue incentive $25, total contractor compensation $199.30, platform gross share $49.70. The customer is not charged an additional $25.

38.12 Duplicate recovery prevention. Multiple background workers attempt to reclaim the same assignment. Only one valid reclamation occurs. Only one rescue availability record is created. No duplicate rescue incentive is generated.

38.13 Stale deadline event. An old assignment is reclaimed and replaced. A delayed background event associated with the old assignment must not revoke or alter the new assignment.

38.14 Completion and reclamation race. A contractor submits completion while a deadline enforcement worker attempts reclamation. Resolve the race atomically. Do not simultaneously mark the same service completed and dispatch an unnecessary replacement.

38.15 Legitimate safety exception. A contractor reports unsafe conditions. Support appropriate rescheduling or cancellation. No automatic negative reliability event for an approved safety exception.

38.16 Reliability restrictions. A contractor reaches the configured threshold for avoidable failures. Apply the appropriate warning or restriction. The contractor receives explanation, effective dates, and an appeal option. Earned compensation remains accessible.

38.17 Customer recovery. The original deadline cannot be met. The customer receives proactive notification, replacement or rescheduling options, and a refund option for unperformed service. The original deadline remains preserved in reporting.

38.18 Partial service. The original contractor performs part of a service before reassignment. Route compensation to review. Do not automatically pay the full original amount or automatically forfeit legitimately earned compensation.

38.19 Rescue abuse. A contractor responsible for an avoidable failed assignment attempts to claim the resulting rescue job. Block the claim under the default policy or route an authorized exception for review.

38.20 Privacy. An unassigned contractor cannot retrieve the customer's exact address through UI, direct API calls or database access. A reclaimed contractor loses unnecessary property access. Customers cannot access other customer records. Contractors cannot access other contractors' financial information.

38.21 Completion. The assigned contractor completes the workflow and submits required evidence. Quality review approves the service. The customer receives the completion report. Correct contractor compensation becomes payable.

38.22 Payment integrity. Duplicate payment webhooks do not duplicate bookings. Duplicate completion events do not duplicate compensation. Duplicate payout events do not duplicate transfers. Refunds create accurate financial adjustments.

38.23 Membership changes. A Pro contractor claims a job and subsequently downgrades. The original assignment retains its agreed Pro compensation. Future assignments follow the applicable new membership rules.

38.24 Connectivity. A contractor loses connectivity while collecting evidence. Permitted local progress is preserved. The application clearly identifies unsynchronized information. Submission resumes when connectivity returns.

38.25 Administration. An authorized administrator can investigate a booking from purchase through all assignments, reclamations, rescue attempts, completion and payout. Every material action is auditable. Historical financial records cannot be silently edited.

---

# 39. DEVELOPMENT DOCUMENTATION

Maintain this PRD as the single authoritative product specification.

Required supporting documentation:

- README.md: project overview and setup.
- PRD.md: authoritative product requirements.
- ARCHITECTURE.md: implemented technical architecture.
- DATABASE.md: schema and relationships.
- SECURITY.md: security model.
- OPERATIONS.md: deployment and operational procedures.
- DECISIONS.md: approved business and architectural decisions.
- CHANGELOG.md: material changes.

Do not repeatedly generate competing master plans.

Do not duplicate entire specifications across documents.

Before implementation: inspect the existing repository if available, identify reusable components and brand assets, identify conflicting legacy requirements, identify obsolete architecture, establish a coherent implementation sequence, define database migrations, identify external credentials and dependencies, separate approved requirements from proposed defaults, document unresolved business decisions, and establish acceptance tests.

Do not silently discard functioning code or existing production data.

When requirements change, update PRD.md and record the decision.

---

# 40. INITIAL BUSINESS RULE CONFIGURATION

Use the following as the proposed initial configuration. Store these rules centrally with versioning and effective dates.

| Rule | Initial value |
|---|---|
| Single-story price | $199 |
| Two-story price | $249 |
| Free membership | $0/month |
| Hustler membership | $14/month |
| Pro membership | $29/month |
| Free contractor share | 50% |
| Hustler contractor share | 60% |
| Pro contractor share | 70% |
| Free daily quota | 1 |
| Hustler daily quota | 2 |
| Pro daily quota | Unlimited |
| Free monthly quota | 10 |
| Hustler monthly quota | 20 |
| Pro monthly quota | Unlimited |
| Free active assignments | 1 |
| Hustler active assignments | 2 |
| Pro active assignments | 5 |
| Pro release | Immediately |
| Hustler release | After 60 minutes |
| Free release | After 120 minutes |
| Scheduling confirmation deadline | 5 hours after claim |
| Standard fulfillment window | 48 hours after booking |
| Standard deadline reminder | 24 hours remaining |
| Fulfillment reconfirmation | 12 hours remaining |
| Critical review | 6 hours remaining |
| Unstarted overdue assignment | Eligible for reclamation |
| Rescue access | Immediate for eligible tiers |
| Default rescue incentive | $25 |
| Customer recovery credit | $20 when eligible |
| Reliability review period | Rolling 30 days |
| First avoidable missed deadline | Warning |
| Second avoidable missed deadline | 24-hour restriction |
| Third avoidable missed deadline | 7-day restriction |
| Fourth avoidable missed deadline | Account review |
| Pro membership referral commission | 30% |
| Proposed customer referral discount | $20 |
| Proposed customer referral commission | 5% |
| Recovery contribution concept | 10%, disabled pending approval |

The two launch service prices and exclusive gutter cleaning scope are definitive requirements.

New recovery thresholds, penalties, bonuses, credits, capacity limits and referral configurations are proposed defaults requiring approval before production activation.

---

# 41. NONNEGOTIABLE DEVELOPMENT RULES

- There are exactly two service products.
- Single-story gutter cleaning costs $199.
- Two-story gutter cleaning costs $249.
- No repairs, installation or releveling.
- Contractors claim actual purchased jobs.
- No bidding or lead-selling.
- Membership entitlements are enforced server-side.
- Job assignments are controlled by authoritative backend transactions.
- Never allow duplicate active assignments.
- Never duplicate financial transactions.
- Preserve agreed historical contractor compensation.
- Claiming a job does not restart the customer deadline.
- Every assignment has a valid fulfillment commitment.
- Abandoned assignments must be recoverable.
- Rescue jobs bypass membership priority windows.
- Rescue incentives are funded transparently by GutterMade.
- Customers are never charged twice for assignment failure.
- Unlimited membership volume does not mean unlimited simultaneous assignments.
- Safety exceptions must not create automatic penalties.
- Paid membership does not exempt contractors from accountability.
- Earned compensation must remain protected.
- Contractors must have access to appeals.
- Customer deadlines cannot be silently extended.
- Original fulfillment performance must remain visible in reporting.
- Mobile usability is a primary requirement.
- Geographic eligibility is a first-class feature.
- Sensitive customer and contractor information remains private.
- Never fabricate reviews, earnings or availability.
- No blockchain, NFTs, DAOs, tokens or equity mechanics.
- Avoid unnecessary architectural complexity.
- Use configurable, versioned business rules.
- Do not charge real customers or contractors during development testing.
- Clearly separate sandbox and production services.
- Document unresolved business decisions.
- Build functional workflows before cosmetic extras.
- Do not launch without functioning deadline recovery.
- Keep the customer experience simple even when underlying operations are sophisticated.

---

# 42. FINAL PRODUCT VISION

GutterMade should become the easiest way in the United States to purchase residential gutter cleaning and the easiest way for qualified independent contractors to find additional paid work.

A homeowner should not need to research contractors, request estimates, compare bids, make telephone calls or negotiate prices.

A contractor should not need to buy leads, chase estimates, build marketing funnels or run advertisements merely to access GutterMade jobs.

The homeowner books. GutterMade distributes. The contractor claims. The contractor fulfills. GutterMade verifies. The contractor gets paid.

If an assignment fails, GutterMade automatically recovers the booking and coordinates replacement service.

The customer should experience one coherent service relationship, regardless of how many internal operational actions are required.

The marketplace must support thousands of geographic markets without abandoning the simplicity that makes the business attractive.

GutterMade is a technology-enabled service marketplace with transparent economics, reliable fulfillment, professional standards, meaningful economic opportunities and a recovery-oriented mission.

Build the entire product around these principles.

The complexity belongs behind the scenes.

The customer sees two prices and a booking button.

The contractor sees a map full of opportunities to earn money.

GutterMade handles everything between them.

---

# 43. APPROVED DIRECTION, 2026-11-28

The product owner approved this direction. It overrides any reading of this spec that locks the platform to Oregon or to two services forever.

Launch catalog remains exactly two services: single-story gutter cleaning at $199 and two-story gutter cleaning at $249. Do not launch softwash, roof cleaning, window washing, or general contracting yet.

The platform must be extensible without a rebuild:

- Markets are nationwide. Oregon may be the first seeded market. Geography is country, state, county, city, ZIP, and custom polygons. Oregon is not a schema special case.
- The service catalog is data. Each service has a name, a versioned price, eligibility rules, and whether a trade license is required. Future services, including softwash, roof cleaning, and window washing, stay inactive until approved.
- Two contractor paths. Jobs that do not require a license are available to approved contractors. A later path lets a contracting company submit a CCB license number and become eligible for jobs that require that license. Store the license field and verification status. Do not enable licensed contracting jobs until that path is approved.
- Per-job insurance is an integration seam so a policy can be bound through the platform for a job. No live carrier, no fake policies, and no charges until a provider is chosen.

Proposed defaults in section 40 remain proposed. This section does not approve new prices, license workflows, or insurance carriers.

---

# Addendum A — Extensibility (product owner, 2026-11-28)

This addendum does not replace the sections above. It records a product-owner direction for how launch scope is implemented.

Launch scope remains exactly two active services: single-story residential gutter cleaning at $199 and two-story residential gutter cleaning at $249. Softwash, roof cleaning, window washing, general contracting, and other services are not part of this launch and are not seeded.

The platform must not be hardcoded as a two-product catalog or as an Oregon-only business.

- Geography is nationwide from the start: country, state, county, city, ZIP code, and polygons. Oregon may be the first seeded market. Oregon is not a special case in the schema.
- The service catalog is data. A service has a name, price versions, eligibility rules, and a license-requirement flag. Further services can be added later by configuration and left inactive. Do not seed offerings that are not for sale.
- There are two contractor paths. Approved contractors can perform jobs that do not require a trade license. A later path lets a contracting company submit a CCB license number and, once that license is verified, become eligible for jobs that require it. The license number and verification status are stored now. Licensed contracting jobs stay off in this phase.
- Per-job insurance is an integration boundary only. No carrier is connected, no policy is fabricated, and no insurance charge is made.

See DECISIONS.md for this direction, for which section 40 values are proposed defaults, and for unresolved legal items.
