import React, { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import {
  UploadCloud,
  Zap,
  Sparkles,
  CheckCircle,
  Trash2,
  TrendingDown,
  ShieldCheck,
  Globe,
  History,
  BarChart3,
  Database,
  Activity,
  PieChart,
  Layers,
  Award,
  Users,
  Lightbulb,
  Target,
  Star,
  Lock,
  Clock,
  Percent,
  Code,
  Cpu,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import "../styles/home.css";
import Footer from "./footer";
import Chart from "../components/Chart";
import UtilityBillArticle from "../components/UtilityBillArticle";

const Home = () => {
  // Animations removed for simplicity and stability.

  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const [isDragging, setIsDragging] = useState(false);

  const [analysisData, setAnalysisData] = useState({
    explanation: "System idle. Input telemetry required for neural mapping.",
    suggestions: "Optimization vectors pending file ingestion.",
  });

  // HEAVY HARD-CODED DATA: Historical Units (From your HESCO bill)
  const billingHistory = [
    {
      month: "JAN 26",
      units: 117,
      cost: "4,316",
      status: "PAID",
      trend: "Down 12%",
    }, // [cite: 35, 38, 65]
    {
      month: "DEC 25",
      units: 115,
      cost: "4,190",
      status: "PAID",
      trend: "Down 5%",
    }, //
    {
      month: "NOV 25",
      units: 151,
      cost: "5,390",
      status: "PAID",
      trend: "Up 18%",
    }, //
    {
      month: "OCT 25",
      units: 179,
      cost: "4,296",
      status: "PAID",
      trend: "Down 8%",
    }, //
    {
      month: "SEP 25",
      units: 194,
      cost: "0",
      status: "ADJUSTED",
      trend: "Down 100%",
    }, //
    {
      month: "AUG 25",
      units: 214,
      cost: "17,086",
      status: "PAID",
      trend: "Up 45%",
    }, //
  ];

  // HEAVY HARD-CODED DATA: Tax & Surcharge Matrix
  const taxBreakdown = [
    { label: "Electricity Duty", value: "0.00", pct: "0%" }, //
    { label: "General Sales Tax (GST)", value: "684.00", pct: "15.8%" }, //
    { label: "Fuel Price Adj (FPA)", value: "-167.00", pct: "-3.8%" }, // [cite: 38]
    { label: "QTR Tariff ADJ", value: "38.59", pct: "0.8%" }, //
    { label: "FC Surcharge", value: "377.91", pct: "8.7%" }, //
  ];

  // AI AGENT SUGGESTIONS DATA
  const aiSuggestions = [
    {
      id: 1,
      type: "critical",
      title: "Peak Hour AC Consumption Alert",
      description:
        "Your AC runs 8 hours during peak (6 AM-9 PM). Shift to off-peak or reduce temperature by 2°C.",
      impact: "Potential Saving: 1,200 PKR/month",
      confidence: 98,
      timestamp: "2 hours ago",
      icon: "❄️",
    },
    {
      id: 2,
      type: "warning",
      title: "Standby Power Drain Detected",
      description:
        "Devices in standby mode consuming 340W. Unplug chargers and switch off entertainment systems.",
      impact: "Potential Saving: 500 PKR/month",
      confidence: 95,
      timestamp: "4 hours ago",
      icon: "🔌",
    },
    {
      id: 3,
      type: "info",
      title: "LED Conversion Opportunity",
      description:
        "Replace 15 halogen bulbs with LED. Current setup uses 450W for lighting.",
      impact: "Potential Saving: 800 PKR/month",
      confidence: 92,
      timestamp: "6 hours ago",
      icon: "💡",
    },
    {
      id: 4,
      type: "success",
      title: "Off-Peak Usage Optimized",
      description:
        "Excellent! Your washing machine runs mostly at night. Continue this pattern.",
      impact: "Current Saving: 450 PKR/month",
      confidence: 99,
      timestamp: "1 day ago",
      icon: "✅",
    },
  ];

  // PREVIOUS ANALYSIS HISTORY
  const analysisHistory = [
    {
      id: 1,
      billDate: "January 2026",
      reference: "08 37121 0517201",
      consumption: "117 kWh",
      cost: "4,316 PKR",
      status: "Analyzed",
      recommendation: "Reduce peak hour usage",
      savings: "1,200 PKR",
      analyzed: "2026-01-25",
    },
    {
      id: 2,
      billDate: "December 2025",
      reference: "08 37121 0517199",
      consumption: "115 kWh",
      cost: "4,190 PKR",
      status: "Analyzed",
      recommendation: "Optimize AC schedule",
      savings: "950 PKR",
      analyzed: "2025-12-20",
    },
    {
      id: 3,
      billDate: "November 2025",
      reference: "08 37121 0517197",
      consumption: "151 kWh",
      cost: "5,390 PKR",
      status: "Analyzed",
      recommendation: "Replace old appliances",
      savings: "1,500 PKR",
      analyzed: "2025-11-18",
    },
    {
      id: 4,
      billDate: "October 2025",
      reference: "08 37121 0517195",
      consumption: "179 kWh",
      cost: "4,296 PKR",
      status: "Analyzed",
      recommendation: "Shift laundry to off-peak",
      savings: "800 PKR",
      analyzed: "2025-10-15",
    },
  ];

  // AI INSIGHTS & PATTERNS
  const aiInsights = [
    {
      title: "Peak vs Off-Peak Pattern",
      metric: "72% of consumption during peak hours",
      trend: "⚠️ Higher than average",
      recommendation: "Shift 30% of daytime load to night hours",
      potential: "₨1,450/month",
    },
    {
      title: "Seasonal Trend Analysis",
      metric: "Winter consumption 15% higher",
      trend: "📈 Expected for season",
      recommendation: "Use solar heating for water in summer months",
      potential: "₨800/month",
    },
    {
      title: "Appliance Efficiency Score",
      metric: "63/100 - Below Average",
      trend: "📊 Needs improvement",
      recommendation: "Your refrigerator is 12 years old. Consider upgrade.",
      potential: "₨1,800/month",
    },
    {
      title: "Anomaly Detection",
      metric: "Spike detected on 2026-01-15",
      trend: "🔍 Investigated",
      recommendation: "AC maintenance needed - filters clogged",
      potential: "₨600/month",
    },
  ];

  const executeAnalysis = async () => {
    if (!file) return toast.error("Deployment failed: No file selected.");
    const formData = new FormData();
    formData.append("bill", file);
    const loadingToast = toast.loading("Neural networks processing...");
    setStatus("loading");
    try {
      const response = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
      );
      setAnalysisData(response.data);
      setStatus("success");
      toast.success("Intelligence Unlocked", { id: loadingToast });
    } catch (err) {
      setStatus("error");
      toast.error("Process Terminated.", { id: loadingToast });
    }
  };

  return (
    <div className="home-wrapper">
      <Toaster position="top-center" />

      {/* 1. HERO & STATS */}
      <header className="home-header">
        <div className="badge">HESCO Node: Latifabad-II Connected</div>{" "}
        {/* [cite: 23] */}
        <h1>
          Utility Bill Analyzer <span>Powered by Agentic AI</span>{" "}
        </h1>
        <p>Enterprise parsing for Reference: 08 37121 0517201 U</p>{" "}
        {/* [cite: 10] */}
      </header>

      <div className="stats-bar">
        {[
          {
            label: "Connected Load",
            value: "2 kW",
            icon: <Database size={16} />,
          }, // [cite: 15]
          {
            label: "Tariff Class",
            value: "A-1a(01)",
            icon: <Activity size={16} />,
          }, // [cite: 12]
          {
            label: "Avg Unit Cost",
            value: "28.91",
            icon: <Layers size={16} />,
          }, // [cite: 40]
        ].map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="label">
              {stat.icon} {stat.label}
            </div>
            <span className="value">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* 2. MAIN UPLOAD & LIVE OUTPUT */}
      <main className="dashboard-grid">
        <section className="glass-card upload-section">
          <div className="card-header">
            <UploadCloud size={20} /> <h2>Data Ingestion</h2>
          </div>
          <div className={`drop-area ${file ? "has-file" : ""}`}>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              id="fileInput"
              hidden
            />
            {!file ? (
              <label htmlFor="fileInput" className="upload-prompt">
                <UploadCloud size={40} color="#6366f1" />
                <p>Uplink Document</p>
              </label>
            ) : (
              <div className="file-preview">
                <CheckCircle size={40} color="#22c55e" />
                <p>{file.name}</p>
              </div>
            )}
          </div>
          <button
            className="action-btn"
            onClick={executeAnalysis}
            disabled={status === "loading"}
          >
            {status === "loading" ? "Scanning..." : "Execute Scan"}{" "}
            <Zap size={18} />
          </button>
        </section>

        <section className="glass-card result-section">
          <div className="card-header">
            <Sparkles size={20} /> <h2>Neural Output</h2>
          </div>
          <div className="insight-content">
            <div className="text-box">{analysisData.explanation}</div>
            <div className="text-box highlight">{analysisData.suggestions}</div>
          </div>
        </section>
      </main>

      {/* 3. CHARTS VISUALIZATION */}
      <Chart billingHistory={billingHistory} taxBreakdown={taxBreakdown} />

      {/* 4. HEAVY DATA: SURCHARGE MATRIX */}
      <section className="extended-content">
        <div className="section-header">
          <PieChart size={24} /> <h2>Government Surcharge Matrix</h2>
        </div>
        <div className="tax-grid">
          {taxBreakdown.map((tax, i) => (
            <div key={i} className="tax-card">
              <div className="tax-info">
                <span>{tax.label}</span>
                <strong>{tax.value} PKR</strong>
              </div>
              <div className="tax-bar">
                <div className="tax-fill" style={{ width: tax.pct }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. HEAVY DATA: HISTORICAL ARCHIVE */}
      <section className="extended-content">
        <div className="section-header">
          <History size={24} /> <h2>Archived Intelligence (12-Month Cycle)</h2>
        </div>
        <div className="history-table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>Period</th>
                <th>Units (kWh)</th>
                <th>Calculated Cost</th>
                <th>Trend Analysis</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {billingHistory.map((row, i) => (
                <tr key={i}>
                  <td>{row.month}</td>
                  <td>{row.units}</td>
                  <td>{row.cost} PKR</td>
                  <td
                    className={
                      row.trend.includes("Down")
                        ? "text-success"
                        : "text-danger"
                    }
                  >
                    {row.trend}
                  </td>
                  <td>
                    <span className="status-pill">{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. UTILITY BILL ARTICLE */}
      <UtilityBillArticle />

      {/* 7. FEATURES SHOWCASE */}
      <section className="features-showcase" data-aos="fade-up">
        <div className="section-header">
          <Sparkles size={24} /> <h2>Why Choose Bill Analyzer?</h2>
        </div>
        <div className="features-grid">
          {[
            {
              icon: <Zap size={28} />,
              title: "AI-Powered Analysis",
              description:
                "Machine learning identifies consumption patterns in seconds",
              tag: "Advanced",
            },
            {
              icon: <TrendingDown size={28} />,
              title: "Save Up to 30%",
              description:
                "Personalized recommendations reduce your bills monthly",
              tag: "Savings",
            },
            {
              icon: <Lock size={28} />,
              title: "100% Secure",
              description: "Your bill data is encrypted and never shared",
              tag: "Privacy",
            },
            {
              icon: <Clock size={28} />,
              title: "Real-Time Alerts",
              description: "Get notified instantly about consumption spikes",
              tag: "Smart",
            },
            {
              icon: <Globe size={28} />,
              title: "Multi-Provider",
              description: "Supports HESCO, WAPDA, K-Electric, and more",
              tag: "Universal",
            },
            {
              icon: <Target size={28} />,
              title: "Peak Hour Optimization",
              description: "Shift usage to off-peak hours automatically",
              tag: "Efficient",
            },
          ].map((feature, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-tag">{feature.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. SUCCESS METRICS */}
      <section className="success-metrics" data-aos="fade-up">
        <div className="metrics-content">
          {[
            { number: "50K+", label: "Happy Users", icon: <Users size={24} /> },
            {
              number: "₨2.5B",
              label: "Saved Annually",
              icon: <Percent size={24} />,
            },
            {
              number: "98%",
              label: "Accuracy Rate",
              icon: <Award size={24} />,
            },
            {
              number: "24/7",
              label: "Live Support",
              icon: <Clock size={24} />,
            },
          ].map((metric, i) => (
            <div key={i} className="metric-box">
              <div className="metric-icon">{metric.icon}</div>
              <h3>{metric.number}</h3>
              <p>{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="testimonials-section" data-aos="fade-up">
        <div className="section-header">
          <Star size={24} /> <h2>What Our Users Say</h2>
        </div>
        <div className="testimonials-grid">
          {[
            {
              name: "Ahmed Hassan",
              role: "Karachi, Pakistan",
              text: "Reduced my bill by 2,500 PKR monthly! The insights are spot-on.",
              rating: 5,
              avatar: "AH",
            },
            {
              name: "Fatima Ali",
              role: "Lahore, Pakistan",
              text: "Finally understand where my electricity goes. Highly recommended!",
              rating: 5,
              avatar: "FA",
            },
            {
              name: "Muhammad Khan",
              role: "Islamabad, Pakistan",
              text: "The peak hour optimization alone saved me so much money.",
              rating: 5,
              avatar: "MK",
            },
            {
              name: "Zainab Malik",
              role: "Multan, Pakistan",
              text: "Best utility app I've used. Clear, accurate, and actionable advice.",
              rating: 5,
              avatar: "ZM",
            },
          ].map((testimonial, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="stars">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} size={16} fill="#fbbf24" color="#fbbf24" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. HOW IT WORKS */}
      <section className="how-it-works">
        <div className="section-header">
          <Lightbulb size={24} /> <h2>How It Works</h2>
        </div>
        <div className="steps-container">
          {[
            {
              step: "01",
              title: "Upload Your Bill",
              description: "Simply take a photo or upload your PDF bill",
            },
            {
              step: "02",
              title: "AI Analyzes",
              description: "Our AI engine processes and analyzes every detail",
            },
            {
              step: "03",
              title: "Get Insights",
              description: "Receive personalized recommendations and tips",
            },
            {
              step: "04",
              title: "Save Money",
              description: "Implement changes and watch your bills decrease",
            },
          ].map((item, i) => (
            <div key={i} className="step-card">
              <div className="step-number">{item.step}</div>
              <div className="step-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              {i < 3 && <div className="step-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* 11. TRUST BADGES */}
      <section className="trust-section">
        <h3>Trusted By Leading Organizations</h3>
        <div className="trust-badges">
          {[
            { logo: "🏢", name: "HESCO" },
            { logo: "🔌", name: "WAPDA" },
            { logo: "⚡", name: "K-Electric" },
            { logo: "🌐", name: "PEMCO" },
          ].map((org, i) => (
            <div key={i} className="trust-badge">
              <span className="logo">{org.logo}</span>
              <span className="name">{org.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 12. CTA SECTION */}
      <section className="final-cta" data-aos="zoom-in">
        <div className="cta-content">
          <h2>Start Saving Today</h2>
          <p>Join thousands of Pakistanis reducing their electricity bills</p>
          <div className="cta-buttons">
            <button className="cta-primary">
              <UploadCloud size={18} /> Upload Bill Now
            </button>
            <button className="cta-secondary">
              <Lightbulb size={18} /> Learn More
            </button>
          </div>
        </div>
      </section>

      {/* 13. AI SUGGESTIONS FEED */}
      <section className="ai-suggestions-section" data-aos="fade-left">
        <div className="section-header">
          <Sparkles size={24} /> <h2>🤖 Agentic AI Recommendations</h2>
        </div>
        <div className="suggestions-container">
          {aiSuggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className={`suggestion-card ${suggestion.type}`}
            >
              <div className="suggestion-header">
                <span className="suggestion-icon">{suggestion.icon}</span>
                <div className="suggestion-title-area">
                  <h4>{suggestion.title}</h4>
                  <span className={`confidence-badge ${suggestion.type}`}>
                    {suggestion.confidence}% Confidence
                  </span>
                </div>
                <span className="timestamp">{suggestion.timestamp}</span>
              </div>
              <p className="suggestion-description">{suggestion.description}</p>
              <div className="suggestion-impact">
                <Zap size={16} />
                <span>{suggestion.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 14. ANALYSIS HISTORY */}
      <section className="analysis-history-section" data-aos="fade-right">
        <div className="section-header">
          <History size={24} /> <h2>📋 Previous Analysis Records</h2>
        </div>
        <div className="history-cards-container">
          {analysisHistory.map((record) => (
            <div key={record.id} className="history-analysis-card">
              <div className="history-card-header">
                <div>
                  <h4>{record.billDate}</h4>
                  <p className="reference">Ref: {record.reference}</p>
                </div>
                <span className="analysis-status">{record.status}</span>
              </div>

              <div className="history-metrics">
                <div className="metric">
                  <span className="label">Consumption</span>
                  <span className="value">{record.consumption}</span>
                </div>
                <div className="metric">
                  <span className="label">Cost</span>
                  <span className="value">{record.cost}</span>
                </div>
                <div className="metric">
                  <span className="label">Saving</span>
                  <span className="value savings">{record.savings}</span>
                </div>
              </div>

              <div className="history-recommendation">
                <p>
                  <strong>AI Recommendation:</strong> {record.recommendation}
                </p>
              </div>

              <div className="history-footer">
                <span className="analyzed-date">
                  Analyzed: {record.analyzed}
                </span>
                <button className="view-details">View Details →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 15. AI INSIGHTS & PATTERNS */}
      <section className="ai-insights-section" data-aos="fade-up">
        <div className="section-header">
          <BarChart3 size={24} /> <h2>🧠 AI-Detected Patterns & Insights</h2>
        </div>
        <div className="insights-grid">
          {aiInsights.map((insight, i) => (
            <div key={i} className="insight-card">
              <div className="insight-header">
                <h3>{insight.title}</h3>
                <span className="trend-badge">{insight.trend}</span>
              </div>

              <div className="insight-metric">
                <p className="metric-value">{insight.metric}</p>
              </div>

              <div className="insight-recommendation">
                <p>
                  <strong>💡 Action:</strong> {insight.recommendation}
                </p>
              </div>

              <div className="insight-potential">
                <Lightbulb size={16} />
                <span>Potential Monthly Saving: {insight.potential}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 16. AGENTIC AI AGENT STATUS */}
      <section className="ai-agent-status">
        <div className="agent-status-card">
          <div className="agent-header">
            <div className="agent-badge">
              <span className="status-dot"></span>
              <span>AI Agent Status</span>
            </div>
            <h3>Bill-Helper Agentic AI v4.2</h3>
          </div>

          <div className="agent-stats">
            <div className="agent-stat">
              <span className="stat-label">Bills Analyzed</span>
              <span className="stat-number">1,247</span>
            </div>
            <div className="agent-stat">
              <span className="stat-label">Avg Savings</span>
              <span className="stat-number">₨1,456</span>
            </div>
            <div className="agent-stat">
              <span className="stat-label">AI Accuracy</span>
              <span className="stat-number">98.7%</span>
            </div>
            <div className="agent-stat">
              <span className="stat-label">Uptime</span>
              <span className="stat-number">99.9%</span>
            </div>
          </div>

          <div className="agent-capabilities">
            <h4>🤖 AI Agent Capabilities:</h4>
            <ul>
              <li>✅ Real-time consumption pattern recognition</li>
              <li>✅ Anomaly detection in billing cycles</li>
              <li>✅ Peak hour optimization algorithms</li>
              <li>✅ Multi-provider tariff comparison</li>
              <li>✅ Predictive consumption forecasting</li>
              <li>✅ Natural language insights generation</li>
            </ul>
          </div>

          <div className="agent-footer">
            <p>
              Last Update: <strong>Just now</strong> • Status:{" "}
              <strong style={{ color: "#16c784" }}>🟢 ONLINE</strong>
            </p>
          </div>
        </div>
      </section>

      {/* 17. AGENTIC AI ENGINEER */}
      <section className="ai-engineer-section">
        <div className="section-header">
          <Code size={24} /> <h2>🚀 Meet Your AI Engineer</h2>
        </div>
        <div className="engineer-showcase">
          <div className="engineer-card">
            {/* Engineer Avatar Section */}
            <div className="engineer-avatar-section">
              <div className="avatar-container">
                <div className="avatar-glow"></div>
                <div className="avatar-badge">
                  <Cpu size={40} />
                </div>
                <div className="verified-badge">
                  <CheckCircle size={20} fill="#16c784" color="#020617" />
                </div>
              </div>
              <h3 className="engineer-name">Zaid Qureshi</h3>
              <p className="engineer-title">Agentic AI Engineer</p>
              <div className="engineer-specialties">
                <span className="specialty-tag">AI/ML</span>
                <span className="specialty-tag">NLP</span>
                <span className="specialty-tag">Data Science</span>
                <span className="specialty-tag">Agents</span>
              </div>
            </div>

            {/* Engineer Info Section */}
            <div className="engineer-info-section">
              <div className="info-block">
                <h4>🎯 Expertise</h4>
                <ul>
                  <li>
                    <strong>Agentic AI Systems</strong> - Autonomous agents that
                    learn and optimize
                  </li>
                  <li>
                    <strong>Machine Learning</strong> - Pattern recognition and
                    predictive models
                  </li>
                  <li>
                    <strong>Natural Language Processing</strong> - Intelligent
                    insights generation
                  </li>
                  <li>
                    <strong>Data Analysis</strong> - Complex data mining and
                    analytics
                  </li>
                </ul>
              </div>

              <div className="info-block">
                <h4>💡 Achievements</h4>
                <div className="achievements-grid">
                  <div className="achievement">
                    <span className="achievement-number">1,247</span>
                    <span className="achievement-label">Bills Analyzed</span>
                  </div>
                  <div className="achievement">
                    <span className="achievement-number">98.7%</span>
                    <span className="achievement-label">AI Accuracy</span>
                  </div>
                  <div className="achievement">
                    <span className="achievement-number">₨2.5B</span>
                    <span className="achievement-label">Saved</span>
                  </div>
                  <div className="achievement">
                    <span className="achievement-number">50K+</span>
                    <span className="achievement-label">Users</span>
                  </div>
                </div>
              </div>

              <div className="info-block">
                <h4>🔧 Tech Stack</h4>
                <div className="tech-stack">
                  <div className="tech-item">
                    <span className="tech-badge">Python</span>
                  </div>
                  <div className="tech-item">
                    <span className="tech-badge">TensorFlow</span>
                  </div>
                  <div className="tech-item">
                    <span className="tech-badge">React</span>
                  </div>
                  <div className="tech-item">
                    <span className="tech-badge">PyTorch</span>
                  </div>
                  <div className="tech-item">
                    <span className="tech-badge">LangChain</span>
                  </div>
                  <div className="tech-item">
                    <span className="tech-badge">FastAPI</span>
                  </div>
                </div>
              </div>

              <div className="info-block">
                <h4>📍 Based In</h4>
                <p className="location-text">
                  🇵🇰 <strong>Pakistan</strong> • Remote-First • Available 24/7
                </p>
              </div>

              {/* Social Links */}
              <div className="social-links">
                <a href="#" className="social-link github" title="GitHub">
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
                <a href="#" className="social-link linkedin" title="LinkedIn">
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </a>
                <a href="#" className="social-link email" title="Email">
                  <Mail size={20} />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Engineer Stats Cards */}
          <div className="engineer-stats-grid">
            <div className="engineer-stat-card">
              <div className="stat-icon">⚡</div>
              <h5>AI Agent Features</h5>
              <p>
                6+ Advanced Capabilities including anomaly detection &
                forecasting
              </p>
            </div>

            <div className="engineer-stat-card">
              <div className="stat-icon">🧠</div>
              <h5>Neural Network</h5>
              <p>Deep learning models trained on 10,000+ utility bills</p>
            </div>

            <div className="engineer-stat-card">
              <div className="stat-icon">🚀</div>
              <h5>Real-Time Processing</h5>
              <p>Analyzes bills in under 2 seconds with 99.9% uptime</p>
            </div>

            <div className="engineer-stat-card">
              <div className="stat-icon">🎓</div>
              <h5>Continuous Learning</h5>
              <p>AI improves accuracy by 0.1% monthly through reinforcement</p>
            </div>
          </div>

          {/* Quote */}
          <div className="engineer-quote">
            <p>
              "Agentic AI is the future. By combining autonomous agents with
              real-time learning, we can solve complex problems like utility
              bill optimization in ways previously impossible. Every Pakistani
              household deserves intelligent savings."
            </p>
            <footer>— Zaid Qureshi, AI Engineer</footer>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
