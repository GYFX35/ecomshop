import React, { useState } from 'react';
import { ethers } from 'ethers';

// Mock trending products from our supplier_data.json
const initialProducts = [
  {
    id: "prod-101",
    name: "Smart Self-Cleaning Water Bottle",
    category: "Fitness & Outdoor",
    wholesale_price: 14.50,
    suggested_retail_price: 39.99,
    supplier: "HydroClean Tech Co.",
    shipping_cost: 4.20,
    shipping_time_days: 8,
    inventory_available: 1250,
    ai_trend_score: 94,
    demand_growth: "+22% MoM",
    niche: "Eco-friendly Fitness"
  },
  {
    id: "prod-102",
    name: "Ergonomic Memory Foam Lumbar Support",
    category: "Home Office",
    wholesale_price: 8.10,
    suggested_retail_price: 24.99,
    supplier: "ComfortZone Mfg.",
    shipping_cost: 3.80,
    shipping_time_days: 10,
    inventory_available: 850,
    ai_trend_score: 88,
    demand_growth: "+15% MoM",
    niche: "Work From Home"
  },
  {
    id: "prod-103",
    name: "RGB LED Smart Sunset Projection Lamp",
    category: "Home Decor",
    wholesale_price: 4.50,
    suggested_retail_price: 19.99,
    supplier: "AuraLite Electronics",
    shipping_cost: 2.90,
    shipping_time_days: 7,
    inventory_available: 3200,
    ai_trend_score: 97,
    demand_growth: "+45% MoM",
    niche: "TikTok Viral Decor"
  },
  {
    id: "prod-104",
    name: "Portable Pet Hair Remover Brush",
    category: "Pet Supplies",
    wholesale_price: 2.10,
    suggested_retail_price: 12.99,
    supplier: "FurFree Products",
    shipping_cost: 1.50,
    shipping_time_days: 12,
    inventory_available: 5000,
    ai_trend_score: 91,
    demand_growth: "+18% MoM",
    niche: "Pet Owners"
  },
  {
    id: "prod-105",
    name: "Ultra-Thin Wireless Charging Pad",
    category: "Consumer Electronics",
    wholesale_price: 6.80,
    suggested_retail_price: 21.99,
    supplier: "VoltCharge Ltd.",
    shipping_cost: 2.50,
    shipping_time_days: 6,
    inventory_available: 1900,
    ai_trend_score: 85,
    demand_growth: "+8% MoM",
    niche: "Minimalist Accessories"
  }
];

export default function EcommerceSaaS() {
  const [activeTab, setActiveTab] = useState('trends');
  const [importedProducts, setImportedProducts] = useState([]);

  // Blockchain sync logs
  const [blockchainLogs, setBlockchainLogs] = useState([]);
  const [syncStatus, setSyncStatus] = useState('Idle');

  // Copywriter State
  const [productName, setProductName] = useState('Smart Self-Cleaning Water Bottle');
  const [niche, setNiche] = useState('Eco-friendly Fitness');
  const [tone, setTone] = useState('Persuasive');
  const [generatedCopy, setGeneratedCopy] = useState(null);

  // Optimizer State
  const [wholesale, setWholesale] = useState(14.50);
  const [shipping, setShipping] = useState(4.20);
  const [competitor, setCompetitor] = useState(34.99);
  const [retail, setRetail] = useState(39.99);
  const [optimizationResult, setOptimizationResult] = useState(null);

  // Sentiment State
  const [reviewInput, setReviewInput] = useState(
    "I love this bottle! Best purchase ever, super fast shipping!\nThe bottle broke after two days. So fragile, cheap plastic.\nTook almost 4 weeks to arrive, slow shipping. Otherwise it is good quality."
  );
  const [sentimentResult, setSentimentResult] = useState(null);

  // Log function to simulate Web3 Ethers integrity logging
  const logToBlockchain = async (event) => {
    setSyncStatus('Logging to Decentralized Ledger...');
    const hash = ethers.id(event + Date.now());
    const newLog = {
      event,
      hash: hash.substring(0, 18) + '...',
      time: new Date().toLocaleTimeString()
    };
    setBlockchainLogs(prev => [newLog, ...prev].slice(0, 6));
    await new Promise(r => setTimeout(r, 600));
    setSyncStatus('Integrity Verified.');
  };

  // 1. Trend import handler
  const handleImportProduct = (prod) => {
    if (importedProducts.some(p => p.id === prod.id)) {
      alert(`${prod.name} is already imported into your store!`);
      return;
    }
    const updated = [...importedProducts, prod];
    setImportedProducts(updated);
    logToBlockchain(`Imported ${prod.name} into Dropshipping Store`);
  };

  // 2. Mock copywriting logic matching Python
  const handleGenerateCopy = () => {
    if (!productName || !niche) {
      alert("Please fill in both fields");
      return;
    }

    const descriptions = {
      "Persuasive": `🔥 Transform your lifestyle with the ultimate ${productName}! Specially engineered for the modern ${niche} enthusiast, this game-changing solution elevates your daily routine instantly. Over 10,000+ happy customers can't be wrong. Tap into peak performance and experience the future today! Free worldwide shipping included.`,
      "Professional": `The ${productName} represents the next generation of quality and performance tailored specifically for the ${niche} sector. Precision-designed with certified premium materials, it delivers unparalleled reliability and seamless integration into your professional workflow. Order now to secure your high-capacity inventory allocation.`,
      "Excited": `🎉 Oh. My. Gosh! Get ready to be absolutely blown away by the all-new ${productName}! 🙌 Say goodbye to old-school solutions and HELLO to the most viral ${niche} trend sweeping the internet! Limited stock available - claim yours NOW with 50% OFF and start living your best life!`,
      "Minimalist": `Simple. Elegant. Effective. The ${productName} is the only tool you need for ${niche}. Designed to strip away the clutter, it does exactly what it promises without any unnecessary complexity.`
    };

    const hooks = {
      "Persuasive": `Still struggling with outdated solutions? Here is why the viral ${productName} is selling out everywhere...`,
      "Professional": `Discover the engineering breakthrough that is optimization-focused for the ${niche} industry.`,
      "Excited": `OMG! 😱 This is the exact ${productName} that is currently breaking the internet!`,
      "Minimalist": `Meet the clean, premium, effortless ${productName}. Less is more.`
    };

    const desc = descriptions[tone] || descriptions["Persuasive"];
    const hook = hooks[tone] || hooks["Persuasive"];
    const keywords = [
      productName.toLowerCase(),
      `best ${productName.toLowerCase()}`,
      niche.toLowerCase(),
      "dropshipping trends",
      "buy online",
      `${niche.toLowerCase()} gadgets`
    ];

    setGeneratedCopy({
      description: desc,
      ad_hook: hook,
      seo_keywords: keywords.join(', ')
    });
    logToBlockchain(`Generated AI Copywriter assets for "${productName}"`);
  };

  // 3. Mock price optimizer matching Python
  const handleOptimizePricing = () => {
    const baseCost = Number(wholesale) + Number(shipping);
    if (Number(retail) <= baseCost) {
      setOptimizationResult({
        marginPercent: 0,
        profitPerSale: 0,
        conversionRate: 0,
        monthlySales: 0,
        monthlyProfit: 0,
        recommendation: "CRITICAL: Retail price is lower than or equal to unit cost! Increase price immediately."
      });
      return;
    }

    const profitPerSale = Number(retail) - baseCost;
    const marginPercent = (profitPerSale / Number(retail)) * 100;

    const markupRatio = Number(retail) / baseCost;
    const competitorRatio = competitor > 0 ? Number(retail) / Number(competitor) : 1.0;

    let baseCr = 3.5;
    if (markupRatio > 3.0) baseCr -= 1.5;
    else if (markupRatio < 1.8) baseCr += 1.0;

    if (competitorRatio > 1.2) baseCr -= 1.2;
    else if (competitorRatio < 0.9) baseCr += 0.8;

    const predictedCr = Math.max(0.5, Math.min(8.0, baseCr));
    const traffic = 10000;
    const monthlySales = Math.floor((predictedCr / 100) * traffic);
    const monthlyProfit = monthlySales * profitPerSale;

    let rec = "";
    if (marginPercent < 30) {
      rec = "Profit margin is low (<30%). Consider raising the price or negotiating a lower wholesale rate with the supplier.";
    } else if (predictedCr < 1.5) {
      rec = "Low conversion rate predicted. The price is too high compared to base cost or competitor. Lower the price to boost volume.";
    } else if (marginPercent > 65) {
      rec = "Excellent profit margins (>65%). Run scaling ad campaigns aggressively on TikTok/Meta to capture market share.";
    } else {
      rec = "Optimal balance. Price points are aligned with standard industry sweet-spots. Focus on organic SEO ranking.";
    }

    setOptimizationResult({
      marginPercent: marginPercent.toFixed(1),
      profitPerSale: profitPerSale.toFixed(2),
      conversionRate: predictedCr.toFixed(1),
      monthlySales,
      monthlyProfit: monthlyProfit.toFixed(2),
      recommendation: rec
    });
    logToBlockchain(`Ran Price Simulation for retail target $${retail}`);
  };

  // 4. Mock Review sentiment & defect matching Python
  const handleAnalyzeSentiment = () => {
    if (!reviewInput.trim()) {
      alert("Please enter some reviews");
      return;
    }

    const reviews = reviewInput.split('\n').filter(r => r.trim() !== "");
    const positiveKeywords = ["love", "great", "excellent", "perfect", "good", "fast", "best", "satisfied", "amazing", "high quality"];
    const negativeKeywords = ["bad", "cheap", "broken", "scam", "slow", "terrible", "worst", "poor", "returned", "disappointed", "damaged"];

    const defectKeywords = {
      "Shipping Delay": ["shipping took long", "slow shipping", "took a month", "late", "delay"],
      "Quality Control Issues": ["broken", "fragile", "cheap plastic", "tore", "fell apart", "scratched"],
      "Not As Described": ["different size", "wrong color", "fake", "doesn't work", "deceptive"]
    };

    let posCount = 0;
    let negCount = 0;
    const detectedDefects = new Set();

    reviews.forEach(review => {
      const rl = review.toLowerCase();

      positiveKeywords.forEach(pk => {
        const matches = rl.match(new RegExp('\\b' + pk + '\\b', 'g'));
        if (matches) posCount += matches.length;
      });

      negativeKeywords.forEach(nk => {
        const matches = rl.match(new RegExp('\\b' + nk + '\\b', 'g'));
        if (matches) negCount += matches.length;
      });

      Object.entries(defectKeywords).forEach(([defect, keywords]) => {
        keywords.forEach(kw => {
          if (rl.includes(kw)) {
            detectedDefects.add(defect);
          }
        });
      });
    });

    const total = posCount + negCount;
    let score = 0.0;
    if (total > 0) {
      score = (posCount - negCount) / total;
    }

    let overall = "Neutral";
    if (score > 0.2) overall = "Positive";
    else if (score < -0.2) overall = "Negative";

    setSentimentResult({
      overall,
      score: score.toFixed(2),
      positiveHits: posCount,
      negativeHits: negCount,
      defects: Array.from(detectedDefects),
      recommendation: overall === "Negative"
        ? "⚠️ High risk! Review quality assurance with supplier or switch dropshipping partners due to negative feedback."
        : "✅ Maintain supplier contract. Product is healthy."
    });
    logToBlockchain(`Analyzed Sentiment for ${reviews.length} product reviews`);
  };

  // Store connection sync simulator
  const handleStoreSync = () => {
    if (importedProducts.length === 0) {
      alert("No products in import list to sync!");
      return;
    }
    logToBlockchain(`Synchronized ${importedProducts.length} items to Shopify & WooCommerce live stores`);
    alert(`Successfully synchronized ${importedProducts.length} items to Shopify & WooCommerce!`);
  };

  return (
    <div className="ecommerce-saas-container" style={{ color: 'white', textAlign: 'left', padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>

      <div className="title-banner" style={{ borderBottom: '2px solid #61dafb', paddingBottom: '15px', marginBottom: '25px' }}>
        <h2 style={{ margin: 0, color: '#61dafb' }}>🧠 AI E-Commerce & Dropshipping SaaS</h2>
        <p style={{ color: '#aaa', margin: '5px 0 0 0' }}>Supercharge your store. Find viral products, auto-write high-converting copies, simulate pricing, and sync to multiple platforms securely.</p>
      </div>

      <div className="tabs" style={{ marginBottom: '25px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button className={`tab-btn ${activeTab === 'trends' ? 'active' : ''}`} onClick={() => setActiveTab('trends')}>🔥 Find Trends</button>
        <button className={`tab-btn ${activeTab === 'copywriter' ? 'active' : ''}`} onClick={() => setActiveTab('copywriter')}>✍️ AI Copywriter</button>
        <button className={`tab-btn ${activeTab === 'optimizer' ? 'active' : ''}`} onClick={() => setActiveTab('optimizer')}>💰 Price Simulator</button>
        <button className={`tab-btn ${activeTab === 'sentiment' ? 'active' : ''}`} onClick={() => setActiveTab('sentiment')}>💬 Review Intelligence</button>
        <button className={`tab-btn ${activeTab === 'store-sync' ? 'active' : ''}`} onClick={() => setActiveTab('store-sync')}>📦 Store Sync Dashboard ({importedProducts.length})</button>
      </div>

      <div className="content-area" style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr', gap: '25px' }}>

        {/* LEFT COLUMN: SELECTED PANEL */}
        <div className="main-panel" style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333' }}>

          {/* 1. TRENDS PANEL */}
          {activeTab === 'trends' && (
            <div>
              <h3 style={{ marginTop: 0, color: '#61dafb' }}>🔥 Hot Dropshipping Products (AI Identified)</h3>
              <p style={{ color: '#bbb' }}>The catalog is scanned in real-time by our AI using global social media engagement metrics and supplier volume increases.</p>

              <div className="product-list" style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                {initialProducts.map(prod => {
                  const alreadyImported = importedProducts.some(p => p.id === prod.id);
                  return (
                    <div key={prod.id} className="product-item" style={{ background: '#282c34', padding: '15px', borderRadius: '8px', border: '1px solid #444', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ background: '#3b5998', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>AI Trend: {prod.ai_trend_score}%</span>
                          <span style={{ color: '#00ff00', fontSize: '13px' }}>{prod.demand_growth}</span>
                        </div>
                        <h4 style={{ margin: '8px 0', color: '#fff' }}>{prod.name}</h4>
                        <p style={{ margin: 0, fontSize: '13px', color: '#aaa' }}>
                          Category: <strong>{prod.category}</strong> | Target Audience: <strong>{prod.niche}</strong>
                        </p>
                        <p style={{ margin: '5px 0 0 0', fontSize: '13px', color: '#aaa' }}>
                          Supplier: <strong>{prod.supplier}</strong> (Delivered in {prod.shipping_time_days} days)
                        </p>
                      </div>

                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '150px' }}>
                        <div>
                          <div style={{ fontSize: '13px', color: '#888' }}>Cost: ${prod.wholesale_price.toFixed(2)}</div>
                          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#61dafb' }}>Retail Target: ${prod.suggested_retail_price.toFixed(2)}</div>
                        </div>
                        <button
                          className="import-btn"
                          disabled={alreadyImported}
                          onClick={() => {
                            handleImportProduct(prod);
                            // Autofill optimizer inputs for easier test & usage
                            setWholesale(prod.wholesale_price);
                            setShipping(prod.shipping_cost);
                            setProductName(prod.name);
                            setNiche(prod.niche);
                          }}
                          style={{
                            background: alreadyImported ? '#444' : '#61dafb',
                            color: alreadyImported ? '#888' : '#20232a',
                            border: 'none',
                            padding: '8px 12px',
                            borderRadius: '5px',
                            cursor: alreadyImported ? 'not-allowed' : 'pointer',
                            fontWeight: 'bold',
                            transition: '0.3s'
                          }}
                        >
                          {alreadyImported ? '✓ In Import Queue' : '⚡ Import Product'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. COPYWRITER PANEL */}
          {activeTab === 'copywriter' && (
            <div>
              <h3 style={{ marginTop: 0, color: '#61dafb' }}>✍️ AI Copywriting Asset Generator</h3>
              <p style={{ color: '#bbb' }}>Formulate perfect landing page copy and social ads hooks based on niche and selected brand voice.</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', margin: '20px 0' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Product Name</label>
                  <input
                    type="text"
                    value={productName}
                    onChange={e => setProductName(e.target.value)}
                    style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Audience / Niche</label>
                  <input
                    type="text"
                    value={niche}
                    onChange={e => setNiche(e.target.value)}
                    style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Brand / Copywriting Tone</label>
                <select
                  value={tone}
                  onChange={e => setTone(e.target.value)}
                  style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white' }}
                >
                  <option value="Persuasive">Persuasive (Urgency & Benefits focused)</option>
                  <option value="Professional">Professional (Quality & Technical description)</option>
                  <option value="Excited">Excited (TikTok / Viral social media hook style)</option>
                  <option value="Minimalist">Minimalist (Clean & Elegant brand messaging)</option>
                </select>
              </div>

              <button
                onClick={handleGenerateCopy}
                style={{ background: '#61dafb', color: '#20232a', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                🪄 Generate AI Sales Copy
              </button>

              {generatedCopy && (
                <div style={{ marginTop: '25px', background: '#282c34', padding: '20px', borderRadius: '8px', border: '1px solid #444' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#61dafb' }}>📢 Social Media Ad Hook</h4>
                  <p style={{ background: '#1c1e22', padding: '12px', borderRadius: '5px', fontStyle: 'italic', color: '#fff', fontSize: '14px', borderLeft: '4px solid #61dafb' }}>
                    "{generatedCopy.ad_hook}"
                  </p>

                  <h4 style={{ margin: '20px 0 10px 0', color: '#61dafb' }}>📝 High-Converting Product Description</h4>
                  <p style={{ background: '#1c1e22', padding: '12px', borderRadius: '5px', color: '#eee', fontSize: '14px', lineHeight: '1.5' }}>
                    {generatedCopy.description}
                  </p>

                  <h4 style={{ margin: '20px 0 5px 0', color: '#61dafb' }}>🔍 Suggested SEO & Ad Hashtags</h4>
                  <span style={{ fontSize: '13px', color: '#aaa', wordBreak: 'break-all' }}>{generatedCopy.seo_keywords}</span>
                </div>
              )}
            </div>
          )}

          {/* 3. OPTIMIZER PANEL */}
          {activeTab === 'optimizer' && (
            <div>
              <h3 style={{ marginTop: 0, color: '#61dafb' }}>💰 Pricing & Profit Simulator</h3>
              <p style={{ color: '#bbb' }}>Model your dropshipping price strategy. Our AI simulator predicts potential Conversion Rates and estimated Net Profits based on margins and competitor dynamics.</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', margin: '20px 0' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Wholesale Price ($)</label>
                  <input
                    type="number"
                    value={wholesale}
                    onChange={e => setWholesale(e.target.value)}
                    style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Shipping Cost ($)</label>
                  <input
                    type="number"
                    value={shipping}
                    onChange={e => setShipping(e.target.value)}
                    style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Competitor Retail Price ($)</label>
                  <input
                    type="number"
                    value={competitor}
                    onChange={e => setCompetitor(e.target.value)}
                    style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Your Target Retail Price ($)</label>
                  <input
                    type="number"
                    value={retail}
                    onChange={e => setRetail(e.target.value)}
                    style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white' }}
                  />
                </div>
              </div>

              <button
                onClick={handleOptimizePricing}
                style={{ background: '#61dafb', color: '#20232a', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                📊 Simulate Sales Economics
              </button>

              {optimizationResult && (
                <div style={{ marginTop: '25px', background: '#282c34', padding: '20px', borderRadius: '8px', border: '1px solid #444' }}>
                  <h4 style={{ margin: '0 0 15px 0', color: '#61dafb' }}>📈 Simulated Metrics (Based on 10,000 traffic visits)</h4>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '15px' }}>
                    <div style={{ background: '#1c1e22', padding: '12px', borderRadius: '5px', textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', color: '#aaa' }}>Profit margin</div>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#61dafb', marginTop: '5px' }}>{optimizationResult.marginPercent}%</div>
                    </div>
                    <div style={{ background: '#1c1e22', padding: '12px', borderRadius: '5px', textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', color: '#aaa' }}>Profit/Unit</div>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#00ff00', marginTop: '5px' }}>${optimizationResult.profitPerSale}</div>
                    </div>
                    <div style={{ background: '#1c1e22', padding: '12px', borderRadius: '5px', textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', color: '#aaa' }}>Predicted CR</div>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#61dafb', marginTop: '5px' }}>{optimizationResult.conversionRate}%</div>
                    </div>
                    <div style={{ background: '#1c1e22', padding: '12px', borderRadius: '5px', textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', color: '#aaa' }}>Monthly Sales</div>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ffb900', marginTop: '5px' }}>{optimizationResult.monthlySales}</div>
                    </div>
                  </div>

                  <div style={{ background: '#1c1e22', padding: '15px', borderRadius: '5px', marginTop: '15px', border: '1px solid #333' }}>
                    <div style={{ fontSize: '13px', color: '#aaa' }}>Estimated Monthly Net Income:</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#00ff00', marginTop: '3px' }}>${optimizationResult.monthlyProfit}</div>
                  </div>

                  <h4 style={{ margin: '20px 0 5px 0', color: '#61dafb' }}>💡 AI Price Recommendation:</h4>
                  <p style={{ margin: 0, fontSize: '14px', color: '#eee', lineHeight: '1.4' }}>{optimizationResult.recommendation}</p>
                </div>
              )}
            </div>
          )}

          {/* 4. SENTIMENT INTELLIGENCE */}
          {activeTab === 'sentiment' && (
            <div>
              <h3 style={{ marginTop: 0, color: '#61dafb' }}>💬 AI Review Intelligence & Defect Detector</h3>
              <p style={{ color: '#bbb' }}>Screen customer reviews or supplier feedback. Our AI filters bad feedback, counts sentiments, and warns you of underlying product defects (e.g. shipping delay, broken parts) instantly.</p>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Paste Reviews (One review per line)</label>
                <textarea
                  rows={6}
                  value={reviewInput}
                  onChange={e => setReviewInput(e.target.value)}
                  style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white', fontFamily: 'monospace', fontSize: '13px' }}
                />
              </div>

              <button
                onClick={handleAnalyzeSentiment}
                style={{ background: '#61dafb', color: '#20232a', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                🔍 Analyze Reviews for Defects
              </button>

              {sentimentResult && (
                <div style={{ marginTop: '25px', background: '#282c34', padding: '20px', borderRadius: '8px', border: '1px solid #444' }}>
                  <h4 style={{ margin: '0 0 15px 0', color: '#61dafb' }}>📊 Review Sentiment Dashboard</h4>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                    <div style={{ background: '#1c1e22', padding: '12px', borderRadius: '5px' }}>
                      <span style={{ fontSize: '12px', color: '#aaa' }}>Overall Sentiment</span>
                      <div style={{ fontSize: '18px', fontWeight: 'bold', color: sentimentResult.overall === 'Positive' ? '#00ff00' : (sentimentResult.overall === 'Negative' ? '#ff4d4d' : '#ffb900') }}>
                        {sentimentResult.overall} (Score: {sentimentResult.score})
                      </div>
                    </div>
                    <div style={{ background: '#1c1e22', padding: '12px', borderRadius: '5px' }}>
                      <span style={{ fontSize: '12px', color: '#aaa' }}>Keyword Matches</span>
                      <div style={{ fontSize: '14px', marginTop: '4px' }}>
                        💚 Positive: {sentimentResult.positiveHits} | ❤️ Negative: {sentimentResult.negativeHits}
                      </div>
                    </div>
                  </div>

                  <div style={{ background: '#1c1e22', padding: '12px', borderRadius: '5px', marginBottom: '15px' }}>
                    <div style={{ fontSize: '13px', color: '#aaa', marginBottom: '5px' }}>Detected Dropshipping Defect Categories:</div>
                    {sentimentResult.defects.length === 0 ? (
                      <span style={{ color: '#00ff00', fontWeight: 'bold', fontSize: '14px' }}>✓ No shipping or quality defects detected.</span>
                    ) : (
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        {sentimentResult.defects.map(d => (
                          <span key={d} style={{ background: '#ff4d4d', color: 'white', padding: '3px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>⚠️ {d}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  <h4 style={{ margin: '15px 0 5px 0', color: '#61dafb' }}>📢 AI Supplier Action Recommendation:</h4>
                  <p style={{ margin: 0, fontSize: '14px', color: '#eee', lineHeight: '1.4' }}>{sentimentResult.recommendation}</p>
                </div>
              )}
            </div>
          )}

          {/* 5. STORE SYNC PANEL */}
          {activeTab === 'store-sync' && (
            <div>
              <h3 style={{ marginTop: 0, color: '#61dafb' }}>📦 Store Integration Dashboard</h3>
              <p style={{ color: '#bbb' }}>Manage products that are queued for your dropshipping storefront. Connect and sync to Shopify, WooCommerce, or Magento safely.</p>

              <div style={{ background: '#282c34', padding: '15px', borderRadius: '8px', border: '1px solid #444', marginBottom: '20px' }}>
                <h4 style={{ margin: '0 0 10px 0' }}>Active Integrations:</h4>
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                  <div style={{ padding: '8px 12px', background: '#1c1e22', borderRadius: '5px', border: '1px solid #444', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00ff00' }}></span>
                    <span>Shopify: <strong>Connected</strong></span>
                  </div>
                  <div style={{ padding: '8px 12px', background: '#1c1e22', borderRadius: '5px', border: '1px solid #444', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00ff00' }}></span>
                    <span>WooCommerce: <strong>Connected</strong></span>
                  </div>
                  <div style={{ padding: '8px 12px', background: '#1c1e22', borderRadius: '5px', border: '1px solid #444', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff3b30' }}></span>
                    <span>Magento: <strong>Disconnected</strong></span>
                  </div>
                </div>
              </div>

              <h4 style={{ margin: '20px 0 10px 0' }}>Products in Queue ({importedProducts.length})</h4>
              {importedProducts.length === 0 ? (
                <div style={{ padding: '20px', background: '#282c34', borderRadius: '8px', textAlign: 'center', color: '#888', border: '1px dashed #555' }}>
                  No imported products yet. Visit the <strong>🔥 Find Trends</strong> tab to choose and import products.
                </div>
              ) : (
                <div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                    {importedProducts.map(p => (
                      <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#282c34', padding: '10px 15px', borderRadius: '5px', border: '1px solid #444' }}>
                        <span>{p.name} <small style={{ color: '#888' }}>({p.category})</small></span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <span style={{ color: '#00ff00', fontWeight: 'bold' }}>${p.suggested_retail_price}</span>
                          <button
                            onClick={() => {
                              const updated = importedProducts.filter(item => item.id !== p.id);
                              setImportedProducts(updated);
                              logToBlockchain(`Removed ${p.name} from Store Queue`);
                            }}
                            style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontSize: '13px' }}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleStoreSync}
                    style={{ background: '#00ff00', color: '#20232a', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    🚀 Synchronize Now to Active Stores
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: WEB3 LEDGER AND SYNC STATUS */}
        <div className="right-sidebar">

          <div style={{ background: '#1c1e22', padding: '20px', borderRadius: '10px', border: '1px solid #333', marginBottom: '20px' }}>
            <h3 style={{ marginTop: 0, color: '#61dafb', fontSize: '16px' }}>🔐 Web3 Integrity Engine</h3>
            <p style={{ fontSize: '12px', color: '#aaa', margin: '5px 0 15px 0' }}>All configuration synchronizations, imports, and pricing simulations are logged on-chain using simulated Web3 technology to guarantee audit trails.</p>

            <div style={{ background: '#282c34', padding: '10px', borderRadius: '5px', border: '1px solid #444', marginBottom: '15px' }}>
              <span style={{ fontSize: '12px', color: '#888' }}>Sync Status:</span>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#00ff00', marginTop: '2px' }}>{syncStatus}</div>
            </div>

            <h4 style={{ fontSize: '13px', margin: '0 0 10px 0', color: '#fff' }}>Ledger Logs:</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {blockchainLogs.length === 0 ? (
                <li style={{ fontSize: '12px', color: '#888' }}>Ledger is active. Try importing a product or generating ad copy to write hashes on-chain.</li>
              ) : (
                blockchainLogs.map((log, index) => (
                  <li key={index} style={{ fontSize: '11px', borderBottom: '1px solid #333', padding: '6px 0', wordBreak: 'break-all' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#bbb', marginBottom: '2px' }}>
                      <span>{log.event}</span>
                      <span style={{ color: '#888' }}>{log.time}</span>
                    </div>
                    <small style={{ color: '#61dafb', fontFamily: 'monospace' }}>Tx: {log.hash}</small>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div style={{ background: '#1c1e22', padding: '20px', borderRadius: '10px', border: '1px solid #333' }}>
            <h3 style={{ marginTop: 0, color: '#61dafb', fontSize: '16px' }}>⚡ Quick Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: '#eee' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Trending Products:</span>
                <strong>{initialProducts.length}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Import Queue size:</span>
                <strong style={{ color: '#61dafb' }}>{importedProducts.length}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Average ROI Potential:</span>
                <strong style={{ color: '#00ff00' }}>+174%</strong>
              </div>
            </div>
          </div>

        </div>

      </div>

      <style jsx>{`
        .tab-btn {
          background: #282c34;
          color: #aaa;
          border: 1px solid #444;
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }
        .tab-btn:hover {
          color: #fff;
          border-color: #61dafb;
        }
        .tab-btn.active {
          background: #61dafb;
          color: #20232a;
          border-color: #61dafb;
        }
      `}</style>
    </div>
  );
}
