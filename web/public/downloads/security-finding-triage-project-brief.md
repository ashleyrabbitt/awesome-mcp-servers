# Triage AI-generated security findings into maintainer-reviewed fixes

## Business goal

Convert automated security reports on an authorized repository into confirmed, prioritized findings and reviewed changes, with a reliable release decision.

## Inputs to supply

- Written repository and assessment scope, including approved methods and test environment.
- A named maintainer and private reporting channel.
- The target version, dependency inventory, existing test commands and release procedure.
- A small sample of reports, including duplicate and non-applicable examples.

## Requested delivery

Deliver a reviewed finding register with source references, affected version, supporting evidence, owner, severity rationale and disposition. For confirmed findings, provide narrow proposed changes, relevant test results, maintainer review and recovery instructions.

## Acceptance test

Use a controlled, owned example containing a dependency advisory, a duplicate report and a report outside the installed version's affected range.

1. Check that the advisory reference and installed version are recorded.
2. Check that duplicate and non-applicable reports receive a reasoned disposition.
3. For one confirmed finding, inspect the proposed change and relevant tests in a separate branch.
4. Require the maintainer's decision before publishing a fix or sharing sensitive finding details.

No production testing, external disclosure or release is included without the corresponding authorization.

## How we will measure it

Record reports reviewed, confirmed findings, duplicate and non-applicable findings, accepted patches, unresolved findings, maintainer review minutes and direct cost. Keep each proposed change connected to its report and test evidence.

## Handoff

Deliver the private register, source and advisory references, reviewed change set, test evidence, release decision, recovery procedure, unresolved work and designated owner.

## Provider response

Explain fees, ongoing tooling costs, permitted assessment methods, requested permissions, evidence standards, escalation process and expected timelines.

## Fill in before sharing

Repository and version: ______
Authorization and scope: ______
Maintainer and reviewer: ______
Private reporting channel: ______
Pilot report limit: ______
Maximum effort and cost: ______
Required tests and acceptance criteria: ______
Review date and sign-off: ______

## Further reading

- [Anthropic OSS Scanner early results (December 22, 2026)](https://www.anthropic.com/research/oss-scanner-dec-2026)
- [AI Superpower security and trust guidance](https://aisuperpower.cc/security#finding-triage-heading)
