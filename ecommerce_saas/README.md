# AI E-Commerce & Dropshipping SaaS Platform (Backend Engine)

An AI-powered Software-as-a-Service system focused on finding trending items, maximizing conversions, optimizing prices, writing copywriting materials automatically, and managing suppliers safely.

## Key Modules

1. **AI Trending Score Database (`supplier_data.json`)**
   - Stores wholesale details, pricing, supplier name, and AI trend metrics.

2. **AI Sales Engine (`ai_sales_engine.py`)**
   - **Product Copywriter:** Generates customized viral descriptions, target niche ad hooks, and SEO keywords based on four unique tones: Persuasive, Professional, Excited, Minimalist.
   - **Price Optimizer:** Simulates profit margins, conversion rate, monthly sales volumes, and net profits depending on competitor pricing and unit costs.
   - **Review Analyzer:** Screens custom text files or live store reviews, highlights dropshipping defects, identifies shipping or quality control failures, and outputs supplier risk alerts.

3. **CLI Dashboard (`ecommerce_main.py`)**
   - Interactive command-line utility to interact with the backend AI features.

## How to Run CLI Utility
```bash
python3 ecommerce_saas/ecommerce_main.py
```
