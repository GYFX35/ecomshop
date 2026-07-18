import re

class AISalesEngine:
    """
    AI Sales Engine for E-commerce & Dropshipping.
    Uses heuristic rules, text template generators, and mathematical simulations
    to optimize product sales and dropshipping tasks.
    """

    def generate_product_copy(self, product_name, niche, tone="Persuasive"):
        """
        AI-powered Product Copywriter. Generates highly converting product descriptions,
        social media ad hook lines, and SEO keywords based on a given product name, tone, and niche.
        """
        if not product_name:
            return {}

        descriptions = {
            "Persuasive": f"🔥 Transform your lifestyle with the ultimate {product_name}! Specially engineered for the modern {niche} enthusiast, this game-changing solution elevates your daily routine instantly. Over 10,000+ happy customers can't be wrong. Tap into peak performance and experience the future today! Free worldwide shipping included.",
            "Professional": f"The {product_name} represents the next generation of quality and performance tailored specifically for the {niche} sector. Precision-designed with certified premium materials, it delivers unparalleled reliability and seamless integration into your professional workflow. Order now to secure your high-capacity inventory allocation.",
            "Excited": f"🎉 Oh. My. Gosh! Get ready to be absolutely blown away by the all-new {product_name}! 🙌 Say goodbye to old-school solutions and HELLO to the most viral {niche} trend sweeping the internet! Limited stock available - claim yours NOW with 50% OFF and start living your best life!",
            "Minimalist": f"Simple. Elegant. Effective. The {product_name} is the only tool you need for {niche}. Designed to strip away the clutter, it does exactly what it promises without any unnecessary complexity."
        }

        hooks = {
            "Persuasive": f"Still struggling with outdated solutions? Here is why the viral {product_name} is selling out everywhere...",
            "Professional": f"Discover the engineering breakthrough that is optimization-focused for the {niche} industry.",
            "Excited": f"OMG! 😱 This is the exact {product_name} that is currently breaking the internet!",
            "Minimalist": f"Meet the clean, premium, effortless {product_name}. Less is more."
        }

        selected_tone = tone if tone in descriptions else "Persuasive"
        desc = descriptions[selected_tone]
        hook = hooks[selected_tone]

        seo_keywords = [
            product_name.lower(),
            f"best {product_name.lower()}",
            niche.lower(),
            "dropshipping trends",
            "buy online",
            f"{niche.lower()} gadgets"
        ]

        return {
            "product": product_name,
            "tone": selected_tone,
            "niche": niche,
            "description": desc,
            "ad_hook": hook,
            "seo_keywords": seo_keywords
        }

    def simulate_price_optimization(self, wholesale_price, shipping_cost, competitor_price, retail_price):
        """
        AI pricing and conversion rate prediction tool.
        Simulates conversion rates, sales volume, and gross profit margins based on pricing.
        """
        base_cost = wholesale_price + shipping_cost
        if retail_price <= base_cost:
            return {
                "margin_percent": 0.0,
                "profit_per_sale": 0.0,
                "conversion_rate": 0.0,
                "monthly_sales_estimate": 0,
                "monthly_profit_estimate": 0.0,
                "recommendation": "CRITICAL: Retail price is lower than or equal to unit cost! Increase price immediately."
            }

        profit_per_sale = retail_price - base_cost
        margin_percent = (profit_per_sale / retail_price) * 100

        # Heuristic conversion rate prediction based on markup and competitor price comparison
        markup_ratio = retail_price / base_cost
        competitor_ratio = retail_price / competitor_price if competitor_price > 0 else 1.0

        # Higher markup = lower conversion. Higher price than competitor = lower conversion.
        base_cr = 3.5  # average conversion rate 3.5%

        # Penalties/bonuses
        if markup_ratio > 3.0:
            base_cr -= 1.5  # over 3x markup penalizes conversion rate
        elif markup_ratio < 1.8:
            base_cr += 1.0  # cheaper pricing rewards conversion rate

        if competitor_ratio > 1.2:
            base_cr -= 1.2  # 20%+ more expensive than competitor hurts conversion
        elif competitor_ratio < 0.9:
            base_cr += 0.8  # cheaper than competitor boosts conversion

        # Bound CR between 0.5% and 8.0%
        predicted_cr = max(0.5, min(8.0, base_cr))

        # Monthly traffic estimate (standard mock ad campaign of 10,000 visitors)
        traffic = 10000
        monthly_sales = int((predicted_cr / 100) * traffic)
        monthly_profit = monthly_sales * profit_per_sale

        # Recommendation engine
        if margin_percent < 30:
            rec = "Profit margin is low (<30%). Consider raising the price or negotiating a lower wholesale rate with the supplier."
        elif predicted_cr < 1.5:
            rec = "Low conversion rate predicted. The price is too high compared to base cost or competitor. Lower the price to boost volume."
        elif margin_percent > 65:
            rec = "Excellent profit margins (>65%). Run scaling ad campaigns aggressively on TikTok/Meta to capture market share."
        else:
            rec = "Optimal balance. Price points are aligned with standard industry sweet-spots. Focus on organic SEO ranking."

        return {
            "margin_percent": round(margin_percent, 2),
            "profit_per_sale": round(profit_per_sale, 2),
            "conversion_rate_percent": round(predicted_cr, 2),
            "monthly_sales_estimate": monthly_sales,
            "monthly_profit_estimate": round(monthly_profit, 2),
            "recommendation": rec
        }

    def analyze_review_sentiment(self, reviews):
        """
        Heuristic sentiment analysis for product customer feedback.
        Categorizes reviews and highlights dropshipping product defects or positive points.
        """
        if not reviews:
            return {"sentiment": "Neutral", "positive_count": 0, "negative_count": 0, "score": 0.0, "defects_detected": []}

        positive_keywords = ["love", "great", "excellent", "perfect", "good", "fast", "best", "satisfied", "amazing", "high quality"]
        negative_keywords = ["bad", "cheap", "broken", "scam", "slow", "terrible", "worst", "poor", "returned", "disappointed", "damaged"]
        defect_keywords = {
            "Shipping Delay": ["shipping took long", "slow shipping", "took a month", "late", "delay"],
            "Quality Control Issues": ["broken", "fragile", "cheap plastic", "tore", "fell apart", "scratched"],
            "Not As Described": ["different size", "wrong color", "fake", "doesn't work", "deceptive"]
        }

        pos_count = 0
        neg_count = 0
        detected_defects = set()

        for review in reviews:
            review_lower = review.lower()
            # check keywords
            for pk in positive_keywords:
                pos_count += len(re.findall(r'\b' + re.escape(pk) + r'\b', review_lower))
            for nk in negative_keywords:
                neg_count += len(re.findall(r'\b' + re.escape(nk) + r'\b', review_lower))

            # defect check
            for defect, keywords in defect_keywords.items():
                for kw in keywords:
                    if kw in review_lower:
                        detected_defects.add(defect)

        total = pos_count + neg_count
        sentiment_score = 0.0
        if total > 0:
            sentiment_score = (pos_count - neg_count) / total

        if sentiment_score > 0.2:
            overall = "Positive"
        elif sentiment_score < -0.2:
            overall = "Negative"
        else:
            overall = "Neutral"

        return {
            "overall_sentiment": overall,
            "sentiment_score": round(sentiment_score, 2),
            "positive_keyword_hits": pos_count,
            "negative_keyword_hits": neg_count,
            "detected_defects": list(detected_defects),
            "supplier_action_recommendation": "Maintain supplier contract. Product is healthy." if overall != "Negative" else "High risk! Review quality assurance with supplier or switch dropshipping partners due to negative feedback."
        }
