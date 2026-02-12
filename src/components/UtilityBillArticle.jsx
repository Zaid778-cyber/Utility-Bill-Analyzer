import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Zap,
  TrendingDown,
  AlertCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/article.css";

const UtilityBillArticle = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const sections = [
    {
      id: 1,
      title: "🔌 Understanding Your Electricity Bill",
      icon: <Zap size={24} />,
      content: `
        Your electricity bill comprises multiple components:
        
        • **Base Units Cost**: The primary charge based on units consumed (kWh)
        • **Fuel Price Adjustment (FPA)**: Fluctuates based on international fuel prices
        • **General Sales Tax (GST)**: Government tax typically 15-17%
        • **Surcharges**: Fixed charges for meter, maintenance, and FC surcharge
        • **Distribution & Transmission Losses**: Cost recovery by utility companies
        
        Understanding these components helps you identify where costs accumulate and which areas you can control.
      `,
    },
    {
      id: 2,
      title: "💡 Practical Tips to Save Electricity",
      icon: <Lightbulb size={24} />,
      content: `
        1. **Switch to LED Lighting**
           - LED bulbs consume 75% less energy than incandescent bulbs
           - A single 60W incandescent bulb costs ~400 PKR/month; LED equivalent costs ~50 PKR/month
           - ROI: Usually within 2-3 months
        
        2. **Optimize Air Conditioning Usage**
           - AC accounts for 40-60% of residential electricity bills
           - Set temperature to 24-26°C instead of 20-22°C
           - Every 1°C reduction increases consumption by ~3-5%
           - Use ceiling fans with AC for better air circulation
           - Clean filters monthly for efficiency
        
        3. **Refrigerator Management**
           - Clean condenser coils every 3 months
           - Don't place hot items inside; let them cool first
           - Keep door seals intact and close promptly
           - Set temperature to 4°C; colder settings waste energy
        
        4. **Water Heating Optimization**
           - Use instant geysers instead of storage tanks for peak hours
           - Reduce water heater temperature to 55°C
           - Install solar water heaters for long-term savings
           - Potential savings: 1,000-2,000 PKR/month
        
        5. **Washing Machine Efficiency**
           - Use cold water for 80% of washes (saves heating energy)
           - Run full loads only; partial loads waste energy
           - Use eco mode when available
        
        6. **Standby Power Elimination**
           - Unplug chargers, monitors, and devices when not in use
           - Standby mode consumes 5-10% of total electricity
           - Use power strips with switches for easy control
      `,
    },
    {
      id: 3,
      title: "📊 Peak vs Off-Peak Hours Strategy",
      icon: <TrendingDown size={24} />,
      content: `
        Most Pakistani utility companies (HESCO, WAPDA) offer Time-of-Use tariffs:
        
        **Peak Hours (Usually 6 AM - 9 PM)**: Higher rate per unit
        **Off-Peak Hours (Usually 9 PM - 6 AM)**: Lower rate (25-40% cheaper)
        
        Smart Usage Strategy:
        • Shift heavy-load tasks to off-peak hours:
          - Run washing machines at 10 PM - 6 AM
          - Use water heaters during off-peak periods
          - Schedule charging of devices overnight
          - Potential savings: 20-30% on total bill
        
        • Avoid simultaneous high-load operations during peak:
          - Don't run AC + water heater + iron together
          - Stagger usage: Cooking → Laundry → Entertainment
      `,
    },
    {
      id: 4,
      title: "🏠 Home Infrastructure Improvements",
      icon: <AlertCircle size={24} />,
      content: `
        **Long-term Investments for Maximum Savings**:
        
        1. **Solar Panel Installation**
           - Initial cost: 150,000 - 500,000 PKR (depending on capacity)
           - Monthly savings: 30-100% reduction in bill
           - Payback period: 3-5 years
           - Lifespan: 25+ years
           - Eligible for government incentives in some regions
        
        2. **Energy-Efficient Appliances**
           - Star-rated refrigerators: 30-40% less energy
           - Inverter ACs: 25-35% energy savings
           - Induction cooktops: 20-30% more efficient than gas
           - LED/CFL bulbs: 75% energy reduction
        
        3. **Insulation & Ventilation**
           - Proper window sealing reduces AC load by 15-20%
           - Thermal insulation in summer can save 2,000-3,000 PKR/month
           - Ceiling fans reduce AC dependency by 30%
        
        4. **Energy Audit**
           - Get professional energy audit (1,500-3,000 PKR)
           - Identifies specific consumption patterns
           - Provides customized savings plan
      `,
    },
    {
      id: 5,
      title: "📈 Monthly Savings Potential",
      icon: <TrendingDown size={24} />,
      content: `
        Based on Average Pakistani Household (200-250 units/month):
        
        **Quick Wins (Immediate, 0 PKR investment)**:
        - Reduce AC by 2°C: Save 500-800 PKR/month (3-5%)
        - Unplug standby devices: Save 300-500 PKR/month (2%)
        - Shift loads to off-peak: Save 1,000-1,500 PKR/month (8-10%)
        
        **Low-Cost Improvements (5,000-10,000 PKR)**:
        - LED bulb conversion: Save 800-1,200 PKR/month
        - Improved AC maintenance: Save 500-800 PKR/month
        
        **Total Potential Monthly Savings: 3,000-5,500 PKR (20-30%)**
        **Annual Savings: 36,000-66,000 PKR**
        
        **Long-term Investment**:
        - Solar installation (5 kW): Save 80,000-120,000 PKR/year (70-100% reduction)
        - ROI in 3-4 years, then 25+ years of free electricity
      `,
    },
    {
      id: 6,
      title: "⚠️ Common Mistakes to Avoid",
      icon: <AlertCircle size={24} />,
      content: `
        1. **Leaving AC Running in Empty Rooms**
           - Waste: 200-500 PKR/month
           - Close doors to AC-free rooms; use zone cooling
        
        2. **Keeping Refrigerator Temperature Too Cold**
           - Setting to -5°C vs 4°C wastes 15-20% energy
           - Proper temperature is 4°C for food safety
        
        3. **Not Maintaining AC Filters**
           - Dirty filters reduce efficiency by 15-30%
           - Increases energy consumption and electricity bill
        
        4. **Using Old, Inefficient Appliances**
           - 10-year-old refrigerator uses 2x more energy than modern ones
           - Replace when cost of usage exceeds replacement cost
        
        5. **Ignoring Phantom Loads**
           - TV, microwave, router in standby mode waste energy
           - Use smart power strips or unplug when not in use
        
        6. **Not Monitoring Your Bills**
           - Sudden spikes indicate problems or meter malfunction
           - Compare month-to-month to track savings
      `,
    },
    {
      id: 7,
      title: "🎯 30-Day Action Plan to Reduce Bills",
      icon: <Lightbulb size={24} />,
      content: `
        **Week 1: Awareness & Quick Wins**
        - ☑️ Review last 3 months of bills and identify patterns
        - ☑️ Unplug all standby devices (Save 300-500 PKR)
        - ☑️ Set AC to 24°C instead of current setting
        - ☑️ Turn off lights in unused rooms
        
        **Week 2: Behavior Change**
        - ☑️ Shift washing/ironing to 10 PM - 6 AM (off-peak)
        - ☑️ Use ceiling fans during moderate weather
        - ☑️ Close doors to maintain AC efficiency
        - ☑️ Clean AC filters
        
        **Week 3: Low-Cost Improvements**
        - ☑️ Replace 5-10 most-used bulbs with LEDs
        - ☑️ Fix water leaks (every drop counts)
        - ☑️ Adjust water heater temperature to 55°C
        
        **Week 4: Monitor & Plan**
        - ☑️ Compare Week 4 usage with Week 1
        - ☑️ Document savings achieved
        - ☑️ Plan next steps: Solar, appliance upgrades, etc.
        
        **Expected Result: 15-25% reduction in 30 days**
      `,
    },
  ];

  const toggleSection = (id) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <div className="article-container">
      <motion.div
        className="article-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>💰 Complete Guide: How to Save Money on Electricity</h1>
        <p>
          Practical strategies to reduce your utility bills by 20-30%
          immediately, and up to 70-100% with long-term investments
        </p>
      </motion.div>

      <motion.div
        className="article-intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="intro-card">
          <h2>Why This Matters?</h2>
          <p>
            The average Pakistani household spends{" "}
            <strong>8,000-12,000 PKR monthly</strong> on electricity. With smart
            strategies, you can reduce this by{" "}
            <strong>3,000-5,000 PKR immediately</strong> without sacrificing
            comfort. This guide provides actionable steps backed by real data
            from utility companies like HESCO, WAPDA, and K-Electric.
          </p>
        </div>
      </motion.div>

      <div className="sections-container">
        {sections.map((section, index) => (
          <motion.div
            key={section.id}
            className="section-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <button
              className="section-header"
              onClick={() => toggleSection(section.id)}
            >
              <div className="header-left">
                <span className="section-icon">{section.icon}</span>
                <h3>{section.title}</h3>
              </div>
              <span className="toggle-icon">
                {expandedSection === section.id ? (
                  <ChevronUp size={24} />
                ) : (
                  <ChevronDown size={24} />
                )}
              </span>
            </button>

            <AnimatePresence>
              {expandedSection === section.id && (
                <motion.div
                  className="section-content"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {section.content.split("\n").map((line, i) => (
                    <p key={i} className="content-line">
                      {line}
                    </p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="article-cta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h2>Start Saving Today!</h2>
        <p>
          Upload your utility bill above to get a personalized analysis of your
          consumption patterns and AI-powered recommendations specific to your
          usage profile.
        </p>
        <button className="cta-button">📊 Analyze My Bill Now</button>
      </motion.div>
    </div>
  );
};

export default UtilityBillArticle;
