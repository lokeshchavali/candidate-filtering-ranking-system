# Candidate Filtering & Ranking System

## Overview
A Next.js and React-based system that filters and ranks candidates based on a Job Description and recruiter-defined constraints.

## Features
- Job Description input with sample JD
- Hard candidate filtering (experience, location, salary)
- Weighted scoring and ranking
- Explainable results with accepted and rejected candidates
- Clear rejection reasons for transparency

## Tech Stack
- React
- Next.js (API Routes)
- JavaScript

## Scoring Logic
- Required Skills: 50%
- Preferred Skills: 20%
- Experience: 30%
- Final score normalized between 0 and 1

## How to Run
```bash
npm install
npm run dev
```
Open http://localhost:3000 in your browser.
