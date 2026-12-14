# Caleb Underdown’s analytics portfolio

How do operational findings translate into financial decisions?

[Open Caleb Underdown’s analytics portfolio](https://calebunderdown.com/)

![Caleb Underdown’s analytics portfolio overview](screenshots/overview.jpg)

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1 --directory dist` and open http://127.0.0.1:8000/. The interface uses HTML, CSS and JavaScript without a build step.

## Method and findings

This repository contains the homepage, résumé, interactive audit example, three local models, SQL kit, PDF briefs and a Linecheck preview. The full Linecheck application runs separately.

Start with the career highlights and open each project’s walkthrough. The real work history and fictional examples are labeled separately. Compare each executive brief with its original dashboard settings before adjusting filters.

Run `python tests/check.py` to check local links. This repository does not deploy the website automatically.

## Data guide

| Field | Meaning |
| --- | --- |
| Career highlights | Verified work history and annualized savings |
| Interactive projects | Simulated data with adjustable filters or scenarios |
| Executive briefs | Static findings at the original settings |
| SQL kit | Eight queries, ticket data and a SQLite database |

## Limitations

Dashboard filters apply in the browser. The downloadable reports retain their baseline values.

## Scope

Caleb Underdown developed these portfolio examples with assistance from ChatGPT Sites and Codex for implementation, synthetic data, documentation and validation. The demonstration records contain no employer, church or client data.
