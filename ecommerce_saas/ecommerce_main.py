import json
import os
from ai_sales_engine import AISalesEngine

def load_suppliers():
    path = os.path.join(os.path.dirname(__file__), 'supplier_data.json')
    try:
        with open(path, 'r') as f:
            return json.load(f)
    except Exception:
        return []

def display_menu():
    print("\n==============================================")
    print("🤖 AI E-Commerce & Dropshipping SaaS Engine 🚀")
    print("==============================================")
    print("1. Find AI Trending Dropshipping Products")
    print("2. Run AI Product Copywriter")
    print("3. Run AI Price & Profit Simulator")
    print("4. Run Review Sentiment & Defect Analyzer")
    print("5. Exit")
    print("==============================================")

def main():
    engine = AISalesEngine()
    products = load_suppliers()

    while True:
        display_menu()
        choice = input("Enter choice (1-5): ").strip()

        if choice == '1':
            print("\n--- 🔥 AI Trending Dropshipping Products ---")
            if not products:
                print("No product database available.")
                continue
            # Sort products by trend score descending
            sorted_products = sorted(products, key=lambda x: x.get('ai_trend_score', 0), reverse=True)
            for i, p in enumerate(sorted_products, 1):
                print(f"{i}. {p['name']} | Score: {p['ai_trend_score']}/100")
                print(f"   Category: {p['category']} | Niche: {p['niche']}")
                print(f"   Wholesale Price: ${p['wholesale_price']} | Suggested Retail: ${p['suggested_retail_price']}")
                print(f"   Supplier: {p['supplier']} | Est. Shipping Time: {p['shipping_time_days']} days")
                print("-" * 50)

        elif choice == '2':
            print("\n--- ✍️ AI Product Copywriter ---")
            pname = input("Enter product name (e.g. Smart Watch): ").strip()
            niche = input("Enter target audience/niche (e.g. Tech Lovers, Athletes): ").strip()
            print("Select copywriting tone:")
            print("1. Persuasive\n2. Professional\n3. Excited\n4. Minimalist")
            tone_choice = input("Choice (1-4, default 1): ").strip()
            tones = {"1": "Persuasive", "2": "Professional", "3": "Excited", "4": "Minimalist"}
            selected_tone = tones.get(tone_choice, "Persuasive")

            copy = engine.generate_product_copy(pname, niche, selected_tone)
            if copy:
                print("\n" + "=" * 40)
                print(f"PRODUCT: {copy['product']}")
                print(f"TONE: {copy['tone']} | NICHE: {copy['niche']}")
                print("=" * 40)
                print(f"📢 AD HOOK LINE:\n{copy['ad_hook']}\n")
                print(f"📝 HIGH CONVERTING DESCRIPTION:\n{copy['description']}\n")
                print(f"🔍 SEO KEYWORDS:\n{', '.join(copy['seo_keywords'])}")
                print("=" * 40)
            else:
                print("Invalid input.")

        elif choice == '3':
            print("\n--- 💰 AI Price & Profit Simulator ---")
            try:
                wholesale = float(input("Enter Product Wholesale Price ($): "))
                shipping = float(input("Enter Supplier Shipping Cost ($): "))
                competitor = float(input("Enter Competitor Retail Price ($): "))
                retail = float(input("Enter Your Proposed Retail Price ($): "))

                sim = engine.simulate_price_optimization(wholesale, shipping, competitor, retail)
                print("\n" + "=" * 45)
                print(f"Price Analysis Results:")
                print("=" * 45)
                print(f"Total Unit Cost: ${wholesale + shipping:.2f}")
                print(f"Proposed Profit: ${sim['profit_per_sale']:.2f} per unit")
                print(f"Gross profit Margin: {sim['margin_percent']}%")
                print(f"Predicted Conversion Rate (CR): {sim['conversion_rate_percent']}%")
                print(f"Estimated Monthly Volume: {sim['monthly_sales_estimate']} sales (per 10k visits)")
                print(f"Estimated Monthly Net Profit: ${sim['monthly_profit_estimate']:.2f}")
                print(f"\n💡 AI RECOMMENDATION:\n{sim['recommendation']}")
                print("=" * 45)
            except ValueError:
                print("Please enter valid numeric values.")

        elif choice == '4':
            print("\n--- 💬 Review Sentiment & Defect Analyzer ---")
            print("Enter product reviews below. Enter an empty line when finished.")
            reviews = []
            while True:
                r_line = input("Review: ").strip()
                if not r_line:
                    break
                reviews.append(r_line)

            if not reviews:
                print("No reviews entered.")
                continue

            analysis = engine.analyze_review_sentiment(reviews)
            print("\n" + "=" * 45)
            print("Sentiment & Defect Analysis Results:")
            print("=" * 45)
            print(f"Overall Sentiment: {analysis['overall_sentiment']}")
            print(f"Sentiment Score: {analysis['sentiment_score']} (ranges -1.0 to 1.0)")
            print(f"Positive Keywords Count: {analysis['positive_keyword_hits']}")
            print(f"Negative Keywords Count: {analysis['negative_keyword_hits']}")
            print(f"Detected Dropshipping Defects: {', '.join(analysis['detected_defects']) if analysis['detected_defects'] else 'None'}")
            print(f"\n📢 AI SUPPLIER ACTION:\n{analysis['supplier_action_recommendation']}")
            print("=" * 45)

        elif choice == '5':
            print("Thank you for using AI E-Commerce & Dropshipping SaaS Platform. Goodbye!")
            break
        else:
            print("Invalid choice.")

if __name__ == "__main__":
    main()
