# Release notes

## 1.1.0 for Mac - December 2026

IGAH Analytics now runs on Macs with Apple silicon (M1 or newer) and macOS 14 Sonoma or later, with the
same features as the Windows version: download `IGAH-Analytics-1.1.0-mac-arm64.dmg`.

- The app, its engine and IGAH Python are built for macOS. Pipelines, AutoML, Analytics, Experiments,
  Endpoints, notebooks and scripts work as on Windows.
- Tooltips, menus and the shortcut lists show the Mac keys (for example ⌘S, and ⇧⌘Z to redo) and the Mac's
  own wording, such as Finder and the macOS firewall.
- LightGBM and XGBoost work without Homebrew: the app carries the OpenMP library they need.
- The app is not signed with an Apple Developer ID. The first time, open it with **Open Anyway** in
  **System Settings > Privacy & Security**.
- The user guide explains installing and using IGAH on a Mac.

## 1.1.0 - December 2026: IGAH Analytics

IGAH becomes **IGAH Analytics**, with three new work areas.

- **Learn**: a path of ten levels from *Zero* to *Hero*. Each level has a lesson, hands-on steps that open
  samples and analyses for you, a quiz that explains every answer, and a rank to earn. A library of 102
  hand-picked, mostly free data sources, courses, books, podcasts, videos, tools and communities.
- **Analytics**: business analytics without code - KPI overview, pivot table, trend and forecast (ETS with
  prediction intervals), RFM customer segmentation, cohort retention, Pareto (ABC), market basket analysis,
  key driver analysis and funnel analysis.
- **Experiments**: sample size and power, experiment designs (completely randomized, randomized blocks, Latin
  square, full and fractional factorial, A/B/n split), A/B test, compare groups (t-test / ANOVA), paired
  comparison, factorial ANOVA, chi-square, correlation, regression with p-values, Cronbach's alpha, normality
  check and one-sample test. Every test reports effect sizes, assumption checks and APA-style sentences,
  and a short guide helps you choose the right test.
- Every analysis shows the Python code that repeats it, and opens it in a notebook with one click.
- 21 new modules (115 in total), six new sample datasets and four new sample pipelines (17 in total).
- The user guide grows to 240 pages, with chapters on Learn, business analytics, statistics and
  experiments, and four new worked use cases.

Updating from 1.0 keeps your pipelines, data, models, notebooks and Python environments; the Start menu
entry is renamed *IGAH Analytics*.

## 1.0.0 - December 2026

The first release of IGAH: a visual machine learning designer with 94 modules and 39 algorithms (including
LightGBM, XGBoost and CatBoost), AutoML, endpoints with API keys, data profiling reports, Jupyter
notebooks, Python scripts and a manager for Python environments, packages and versions.
