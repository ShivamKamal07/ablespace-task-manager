# Part 2 — Product Understanding: AbleSpace Caseload → Take Data

> **Note on how this was put together:** I only have the one screenshot of the **Caseload** list
> (the "before" screen, with the **Take Data** button highlighted) — I don't have an AbleSpace
> login, so I haven't been able to click into the actual Take Data screen myself. The assignment
> specifically asks you to explore *that* screen's workflow, which needs firsthand interaction
> (or more screenshots of it) that I don't have. **Please treat this as a starting scaffold, not
> a finished submission** — you'll want to log in, click "Take Data" on a real student row, walk
> through the actual data-entry flow, and replace the placeholder sections below with what you
> actually see. I've filled in what I can respond to (the Caseload screen itself) and left clear
> markers for what needs your firsthand screenshots.

## What the Caseload screen shows

The Caseload tab (under **Capture** in the left nav) is a roster view: a table of students with
columns for **Full Name**, **Last Name**, **IEP Due** date, **Eval Due** date, **Collaborators**
(avatar stack — presumably the providers/teachers assigned to that student), **Service Time**
(e.g. "OT – 30mins/Wk", "Spe..."), **School**, and an **Actions** column with a **Take Data**
button plus an overflow menu. Above the table: tabs/counts for **Students (15)** and **Groups
(12)**, an **Unscheduled (39)** indicator, a search box, and an **Add Student** button.

My read on the workflow, based on this screen alone: a provider (OT, speech therapist, etc.)
opens their Caseload to see everyone on their roster, checks who has data collection due for the
day/week (Service Time column suggests a recurring schedule, e.g. "30 mins/week"), and clicks
**Take Data** next to a specific student to log a session.

## [PLACEHOLDER] Walking through the Take Data screen itself

*(Replace this section with real screenshots + your own description once you click "Take Data" on
a student row. Things worth capturing: what fields you're asked to fill in — goals/objectives
being tracked, a rating or scoring method, session notes, duration — and how you save/submit.)*

1. Click **Take Data** on a student row →
2. …
3. …

## UX / functionality improvements (from the Caseload screen alone)

A few things stand out just from this list view — worth revisiting once you've seen the actual
Take Data flow, since some of these may already be addressed there:

- **"Unscheduled (39)" has no visible action.** It's a prominent number but it's not clear what
  happens if you click it, or what "unscheduled" means in context (unscheduled sessions? students
  without a service time assigned?). If it's meant to flag a problem needing attention, it could
  link straight to a filtered view of those 39 records.
- **Service Time column is truncated** ("Spe..." in the screenshot) with no visible way to see
  the full value without extra clicks — a tooltip or a wider default column would help, especially
  since this looks like exactly the info a provider scans for at a glance.
- **No visible way to filter by "data due today"** — for a provider managing 15+ students across
  multiple service schedules, the highest-value view is probably "who do I need to see today,"
  not the full alphabetical roster. A quick filter or a dedicated "Today" view would reduce
  scanning.
- **Collaborators are shown only as avatars** with no name on hover indicated — for a roster
  screen used daily, knowing at a glance *who* the other collaborators are (without a hover/click)
  could save time, e.g. showing the first collaborator's name plus a "+2" for the rest.
- **Take Data as a single-click action** from a dense table risks mis-clicks (accidentally opening
  data entry for the wrong student). A brief confirm-context step (student name + today's date
  shown prominently at the top of the Take Data screen) mitigates this — worth confirming that's
  already how it works.

## Suggested next step

Log into the AbleSpace demo/staging environment, click into a student's **Take Data** flow
end-to-end (ideally start a session, fill it out, and submit it), and either:

- swap this file's placeholder section for a real screenshots-plus-description walkthrough, or
- record a short video walkthrough instead, per the assignment's "document or video" option.
