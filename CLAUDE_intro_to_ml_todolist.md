# Intro to ML Module - TODO List & Content Gaps

**Module:** `app/modules/intro-to-ml/page.tsx`
**Status:** In Progress - Content Enhancement Phase
**Note:** No refactoring needed for Module 1. Refactoring starts from Module 2 onwards.

---

## Current Status Overview

**File Stats:**
- Lines: 3,061
- Tokens: ~58,468
- Status: Comprehensive but needs specific enhancements

**Content Structure (Complete):**
- ✅ Part 1: What is Machine Learning?
- ✅ Part 2: Types of Machine Learning
- ✅ Part 3: The ML Pipeline (8 Steps)
- ✅ Bias & Variance section (basic)
- ✅ Systemic Bias section (basic - needs expansion)

---

## HIGH PRIORITY ADDITIONS (In Progress)

### 1. **Expand Systemic Bias Section** ⚠️ 🔴
**Location:** Line ~1193 (inside existing systemic bias section)
**Status:** IN PROGRESS

**Add the 5 Types of Systemic Bias:**

#### A. Data Bias
- **What it is:** Training data doesn't represent real-world diversity
- **Impact:**
  - Models fail on underrepresented groups
  - Poor performance for minorities
  - Unequal service quality
- **Examples:**
  - Face recognition trained mostly on light-skinned faces
  - Voice assistants trained on standard accents
  - Medical AI trained on specific demographics
- **How to Address:**
  - Collect diverse, representative datasets
  - Audit dataset composition by demographics
  - Use data augmentation for underrepresented groups
  - Measure performance across all subgroups

#### B. Label Bias
- **What it is:** Human annotators label data with prejudice
- **Impact:**
  - Subjective biases get baked into ground truth
  - Model learns human prejudices
  - Amplifies stereotypes
- **Examples:**
  - Resume screening: annotators rate similar resumes differently based on names
  - Recidivism prediction: judges' biased decisions become training labels
  - Content moderation: different standards for different groups
- **How to Address:**
  - Use multiple diverse annotators per data point
  - Measure inter-annotator agreement
  - Blind sensitive attributes during annotation
  - Use structured rubrics to reduce subjectivity
  - Regularly audit annotator decisions for patterns

#### C. Selection Bias
- **What it is:** How you choose data samples favors one category
- **Impact:**
  - Model doesn't generalize to real-world distribution
  - Overfit to specific populations
  - Fails when deployed broadly
- **Examples:**
  - Medical studies: only testing on volunteer participants (healthier than average)
  - E-commerce: training only on users who completed purchase (ignoring abandoned carts)
  - Credit scoring: only using data from people who got loans (survival bias)
- **How to Address:**
  - Random sampling when possible
  - Document selection criteria explicitly
  - Compare sample distribution to target population
  - Use stratified sampling to ensure representation
  - Account for sampling weights in model training

#### D. Algorithmic Bias
- **What it is:** The algorithm itself amplifies existing biases
- **Impact:**
  - Feedback loops make bias worse over time
  - Small initial biases become large disparities
  - Self-reinforcing discrimination
- **Examples:**
  - YouTube recommendations: slightly biased initial recs → more biased viewing → more biased recs
  - Predictive policing: more policing in area → more arrests → model predicts more crime → cycle continues
  - Hiring tools: algorithm optimizes for past hires → perpetuates existing demographics
- **How to Address:**
  - Use fairness-aware algorithms (fair regularization)
  - Apply disparate impact testing
  - Implement fairness constraints during training
  - Monitor feedback loops in production
  - Use techniques like adversarial debiasing

#### E. Measurement Bias
- **What it is:** Inputs (sensors, surveys) capture uneven quality data
- **Impact:**
  - Systematic errors for certain groups
  - Unreliable predictions for specific demographics
  - Hidden disparities in data quality
- **Examples:**
  - Pulse oximeters less accurate on darker skin → medical AI makes worse predictions
  - Smartphone GPS less accurate in certain neighborhoods → location-based services worse
  - Survey questions culturally biased → invalid responses from some groups
  - Camera sensors optimized for certain skin tones → photo quality varies
- **How to Address:**
  - Calibrate sensors across diverse conditions
  - Validate measurement tools on all target populations
  - Use multiple complementary measurement methods
  - Document measurement limitations and errors
  - Adjust for known measurement disparities

**Additional Content:**
- Add code examples for bias detection
- Add fairness metrics (demographic parity, equalized odds, equal opportunity)
- Add visualization of bias amplification
- Add real-world case studies (COMPAS, Amazon hiring tool, etc.)

---

### 2. **Data Leakage & Common Pitfalls** 🔴
**Location:** After Model Evaluation section (around line 2700)
**Status:** TODO
**Priority:** CRITICAL - Most common mistake in ML

**Content to Add:**

#### What is Data Leakage?
- Definition: When information from test set leaks into training
- Why it's dangerous: Falsely inflated performance metrics
- How it happens: Usually subtle and hard to detect

#### Types of Data Leakage:

**A. Target Leakage**
- Including features that won't be available at prediction time
- Example: Predicting hospital readmission using "discharge notes" (written AFTER readmission)
- Example: Predicting customer churn using "cancellation_date"

**B. Train-Test Contamination**
- Preprocessing on combined train+test data
- Example: Scaling/normalizing before splitting
- Example: Feature selection on full dataset

**C. Temporal Leakage**
- Training on future data to predict past
- Example: Using 2024 data to predict 2023 outcomes
- Not respecting time ordering in time series

**D. Duplication Leakage**
- Same data point in both train and test
- Near-duplicates across sets
- Example: Same customer with multiple transactions

#### Other Common Pitfalls:

**Class Imbalance Ignorance**
- 99% accuracy on 99:1 imbalanced dataset is meaningless
- Solution: Use stratified splitting, SMOTE, appropriate metrics

**Overfitting to Validation Set**
- Tuning hyperparameters by peeking at test set repeatedly
- Solution: Use proper train/val/test split, cross-validation

**Feature Engineering Gone Wrong**
- Creating features that are just transformations of target
- Using future information

**Ignoring Production Reality**
- Training on clean data, deploying to messy real-world
- Not considering serving latency constraints

**Code Examples:**
```python
# WRONG: Leakage example
from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)  # Leakage! Test statistics leak into training
X_train, X_test = train_test_split(X_scaled)

# CORRECT: No leakage
X_train, X_test = train_test_split(X)
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)  # Only transform, don't fit
```

---

### 3. **When NOT to Use ML** 🔴
**Location:** End of Part 1 or beginning of Part 3 (around line 1280)
**Status:** TODO
**Priority:** HIGH - Prevents wasted effort

**Content to Add:**

#### Scenarios Where Traditional Programming is Better:

**1. Rules are Simple & Known**
- If you can write clear if-then rules, do it!
- Example: Email validation, tax calculations, business rules
- ML adds unnecessary complexity

**2. Insufficient Data**
- ML needs lots of data (usually 1000+ samples minimum)
- Few hundred samples? Use simpler statistical methods
- No data? Use domain expert rules or heuristics

**3. Interpretability is Critical**
- Healthcare: Doctors need to understand decisions
- Legal: Algorithmic decisions must be explainable
- Finance: Regulatory requirements for transparency
- Use simpler models or rule-based systems

**4. High Cost of Errors**
- Life-critical systems (medical devices, aviation)
- Consider risk of ML unpredictability
- Formal verification may be needed

**5. Data is Too Noisy**
- If signal-to-noise ratio is too low
- ML will overfit to noise
- Need to improve data collection first

**6. Problem Changes Too Frequently**
- If rules change weekly
- ML retraining overhead is too high
- Traditional code is more maintainable

**7. ROI Doesn't Make Sense**
- ML projects are expensive (data, compute, talent, time)
- Cost-benefit analysis: Is improvement worth it?
- Simple baseline might be "good enough"

#### Decision Framework:
```
Start with simplest solution that works:
1. Hard-coded rules
2. Statistical heuristics
3. Simple ML (Linear/Logistic Regression)
4. Complex ML (Random Forest, XGBoost)
5. Deep Learning (only if 100K+ samples)

Only increase complexity when clearly justified!
```

#### Questions to Ask:
- Do I have enough quality data? (1000+ samples minimum)
- Do I have labels? (if no, unsupervised or get labels first)
- Is the problem actually predictable from available features?
- Can I deploy and maintain this in production?
- What's the cost of being wrong?
- Is interpretability required?
- What's my baseline performance to beat?

---

### 4. **Model Interpretability & Explainability** 🔴
**Location:** After Model Evaluation section (around line 2700)
**Status:** TODO
**Priority:** HIGH - Increasingly important in industry

**Content to Add:**

#### Why Interpretability Matters:
- Build trust with stakeholders
- Debug model failures
- Regulatory compliance (GDPR, fair lending)
- Scientific discovery
- Safety and ethics

#### Levels of Interpretability:

**1. Intrinsically Interpretable Models**
- Linear/Logistic Regression: coefficient = feature importance
- Decision Trees: visualize the tree structure
- Rule-based systems: explicit if-then rules
- Trade-off: Usually lower accuracy

**2. Model-Agnostic Methods (Work on Any Model)**

**A. Feature Importance**
- Permutation importance
- Drop-column importance
- SHAP feature importance

**B. SHAP (SHapley Additive exPlanations)**
- Game-theory based approach
- Shows contribution of each feature to prediction
- Works for any model type
- Individual predictions AND global understanding

**C. LIME (Local Interpretable Model-agnostic Explanations)**
- Explains individual predictions
- Fits simple model locally around one prediction
- Shows what features mattered for THIS specific case

**D. Partial Dependence Plots (PDP)**
- Shows relationship between feature and prediction
- Marginalizes out other features
- Helps understand feature effects

**E. ICE Plots (Individual Conditional Expectation)**
- Like PDP but shows individual instances
- Reveals heterogeneity in feature effects

#### When to Prioritize Interpretability:

**MUST HAVE Interpretability:**
- Healthcare (patient treatment decisions)
- Legal/Criminal justice (sentencing, parole)
- Finance (loan approvals, credit scoring)
- Hiring (anti-discrimination laws)

**NICE TO HAVE Interpretability:**
- Marketing (customer targeting)
- Recommendation systems
- Demand forecasting

**LESS CRITICAL Interpretability:**
- Image/speech recognition (care more about accuracy)
- Game AI (care about winning)
- Some industrial automation

#### Code Examples:
```python
import shap
import lime

# SHAP example
explainer = shap.TreeExplainer(model)
shap_values = explainer.shap_values(X_test)
shap.summary_plot(shap_values, X_test)

# LIME example
from lime.lime_tabular import LimeTabularExplainer
explainer = LimeTabularExplainer(X_train, mode='classification')
explanation = explainer.explain_instance(X_test[0], model.predict_proba)
```

---

## MEDIUM PRIORITY ADDITIONS

### 5. **ML Project Lifecycle**
**Location:** Before ML Pipeline section
**Status:** TODO
**Estimated Addition:** +300 lines

**Content:**
- Problem definition & feasibility study
- Stakeholder alignment
- Success metrics definition
- Data availability assessment
- Resource estimation (time, budget, team)
- Proof of concept phase
- Production deployment planning

---

### 6. **Real-World Case Studies**
**Location:** Throughout module or dedicated section at end
**Status:** TODO
**Estimated Addition:** +400 lines

**Content:**
- Netflix recommendation system
- Spotify music recommendations
- Tesla Autopilot
- Google Search ranking
- Fraud detection systems
- Medical diagnosis AI
- **ALSO Include Failures:**
  - Amazon hiring tool (gender bias)
  - Microsoft Tay chatbot
  - Apple Card credit limits
  - Zillow home buying algorithm

---

### 7. **ML in Production Challenges**
**Location:** After Deployment section
**Status:** TODO
**Estimated Addition:** +300 lines

**Content:**
- Serving latency requirements (real-time vs batch)
- Model versioning strategies
- A/B testing frameworks
- Canary deployments
- Rollback strategies
- Cost optimization at scale
- Model monitoring dashboards
- On-call and incident response

---

## LOWER PRIORITY ADDITIONS

### 8. **Regulatory & Compliance**
**Location:** Near systemic bias section
**Status:** TODO

**Content:**
- GDPR (right to explanation)
- CCPA (California Consumer Privacy Act)
- Fair lending laws
- HIPAA for healthcare AI
- Algorithmic accountability laws
- Industry-specific regulations

---

### 9. **Feature Store Concept**
**Location:** In Feature Engineering section
**Status:** TODO

**Content:**
- What is a feature store?
- Why centralize features?
- Benefits: consistency, reusability, versioning
- Popular tools: Feast, Tecton, AWS Feature Store
- When to implement one

---

### 10. **AutoML & Low-Code Solutions**
**Location:** End of Model Training section
**Status:** TODO

**Content:**
- What is AutoML?
- When to use AutoML
- Limitations and trade-offs
- Popular platforms: H2O.ai, AutoKeras, Google AutoML, Azure AutoML
- Neural Architecture Search (NAS)

---

## Content Enhancement Guidelines

### Writing Style:
- Keep the conversational, engaging tone
- Use real-world examples and analogies
- Include code snippets for practical implementation
- Add warnings/alerts for common mistakes
- Use emojis sparingly but effectively
- Large, bold text for emphasis

### Code Examples:
- Use Python with scikit-learn, pandas
- Include comments explaining each step
- Show both WRONG and CORRECT approaches
- Keep examples concise but complete

### Visual Hierarchy:
- Main sections: text-6xl or text-7xl
- Subsections: text-5xl
- Sub-subsections: text-4xl
- Body text: text-2xl to text-3xl
- Use color-coded boxes for different types of content

---

## Refactoring Plan (Future Modules)

**Note:** First module (intro-to-ml) will NOT be refactored. Keep as single large file.

**Starting from Module 2 onwards:**
- Extract common components
- Create reusable section layouts
- Separate content into smaller files
- Use content composition patterns
- Implement code example components
- Create interactive elements

---

## Completion Checklist

### Phase 1: High Priority (Current Sprint) 🔴
- [ ] Expand Systemic Bias with 5 types + impact + solutions
- [ ] Add Data Leakage & Common Pitfalls section
- [ ] Add When NOT to Use ML section
- [ ] Add Model Interpretability section

### Phase 2: Medium Priority
- [ ] ML Project Lifecycle
- [ ] Real-World Case Studies
- [ ] ML in Production Challenges

### Phase 3: Lower Priority
- [ ] Regulatory & Compliance
- [ ] Feature Store Concept
- [ ] AutoML & Low-Code Solutions

### Phase 4: Polish
- [ ] Review all content for clarity
- [ ] Check all code examples work
- [ ] Ensure consistent styling
- [ ] Add navigation/jump links
- [ ] Test responsive design
- [ ] Proofread for typos

---

## Estimated Final Size
- Current: 3,061 lines
- After High Priority additions: ~4,500 lines
- After Medium Priority additions: ~5,500 lines
- After Lower Priority additions: ~6,000 lines

---

## Notes
- This is an introductory module, so depth should be appropriate for beginners
- Advanced topics should be flagged and linked to future modules
- Maintain balance between comprehensive and overwhelming
- Each section should be self-contained and scannable
- Code examples should be copy-paste ready

---

**Last Updated:** 2025-11-06
**Next Review:** After Phase 1 completion
