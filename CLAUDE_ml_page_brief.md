# Module 2 (Machine Learning) - Page Structure Quick Reference

**Last Updated:** 2025-11-09
**Purpose:** Quick reference for ML module page hierarchy and content structure

---

## 📊 4-LEVEL PAGE HIERARCHY

### **LEVEL 1: Module Landing Page** ✅ COMPLETE

**File:** `app/modules/machine-learning/page.tsx`
**URL:** `/modules/machine-learning`
**Status:** ✅ Built and working

**Contains:**
- Hero section with ML module overview
- 3 main category cards (Supervised, Unsupervised, Ensemble)
- "What You'll Master" section
- Recommended Learning Path
- Key stats: 25 algorithms total

**User Action:** Click one of 3 category cards to dive deeper

---

### **LEVEL 2: Category Overview Pages** 🚧 NEEDS CONTENT

3 pages that organize algorithms by learning type:

#### **2A. Supervised Learning Overview**
- **File:** `app/modules/machine-learning/supervised/page.tsx`
- **URL:** `/modules/machine-learning/supervised`
- **Status:** 🚧 Placeholder only, needs navigation cards
- **Should contain:**
  - Introduction to supervised learning (learning from labeled data)
  - 2 sub-category navigation cards:
    - **Regression** → Predict continuous values (5 algorithms)
    - **Classification** → Predict categories (5 algorithms)
  - When to use supervised learning
  - Labeled vs unlabeled data explanation

#### **2B. Unsupervised Learning Overview**
- **File:** `app/modules/machine-learning/unsupervised/page.tsx`
- **URL:** `/modules/machine-learning/unsupervised`
- **Status:** 🚧 Placeholder only, needs navigation cards
- **Should contain:**
  - Introduction to unsupervised learning (finding patterns without labels)
  - 2 sub-category navigation cards:
    - **Clustering** → Group similar data (4 algorithms)
    - **Dimensionality Reduction** → Reduce features (4 algorithms)
  - When to use unsupervised learning
  - Common use cases

#### **2C. Ensemble Methods Overview**
- **File:** `app/modules/machine-learning/ensemble/page.tsx`
- **URL:** `/modules/machine-learning/ensemble`
- **Status:** 🚧 Placeholder only, needs navigation cards
- **Should contain:**
  - Introduction to ensemble learning (combining multiple models)
  - Navigation cards for 7 ensemble algorithms
  - Bagging vs Boosting comparison
  - Why ensemble methods work better

**User Action:** Click sub-category card (regression/classification/clustering/etc.)

---

### **LEVEL 3: Sub-Category Overview Pages** 🚧 NEEDS CONTENT

4 pages that organize algorithms by problem type:

#### **3A. Regression Overview**
- **File:** `app/modules/machine-learning/supervised/regression/page.tsx`
- **URL:** `/modules/machine-learning/supervised/regression`
- **Status:** 🚧 Needs navigation cards
- **Should contain:**
  - What is regression? (predicting continuous values)
  - 5 algorithm navigation cards:
    1. Linear Regression
    2. Polynomial Regression
    3. Ridge Regression (L2)
    4. Lasso Regression (L1)
    5. Elastic Net
  - When to use regression vs classification
  - Common regression metrics (R², MAE, MSE)

#### **3B. Classification Overview**
- **File:** `app/modules/machine-learning/supervised/classification/page.tsx`
- **URL:** `/modules/machine-learning/supervised/classification`
- **Status:** 🚧 Needs navigation cards
- **Should contain:**
  - What is classification? (predicting categories)
  - 5 algorithm navigation cards:
    1. Logistic Regression
    2. K-Nearest Neighbors (KNN)
    3. Naive Bayes
    4. Support Vector Machines (SVM)
    5. Decision Trees
  - Binary vs multi-class classification
  - Common classification metrics (Accuracy, Precision, Recall, F1)

#### **3C. Clustering Overview**
- **File:** `app/modules/machine-learning/unsupervised/clustering/page.tsx`
- **URL:** `/modules/machine-learning/unsupervised/clustering`
- **Status:** 🚧 Needs navigation cards
- **Should contain:**
  - What is clustering? (grouping similar data)
  - 4 algorithm navigation cards:
    1. K-Means
    2. Hierarchical Clustering
    3. DBSCAN
    4. Mean Shift
  - How to choose K (number of clusters)
  - Clustering evaluation metrics

#### **3D. Dimensionality Reduction Overview**
- **File:** `app/modules/machine-learning/unsupervised/dimensionality-reduction/page.tsx`
- **URL:** `/modules/machine-learning/unsupervised/dimensionality-reduction`
- **Status:** 🚧 Needs navigation cards
- **Should contain:**
  - What is dimensionality reduction? (reducing feature count)
  - 4 algorithm navigation cards:
    1. PCA (Principal Component Analysis)
    2. t-SNE
    3. UMAP
    4. LDA (Linear Discriminant Analysis)
  - Curse of dimensionality
  - When to use dimensionality reduction

**User Action:** Click specific algorithm card (e.g., "Linear Regression")

---

### **LEVEL 4: Algorithm Detail Pages** 🎯 MAIN CONTENT

~25 pages - Each algorithm gets its own comprehensive tutorial page.

**Status:** 🚧 Linear Regression has full content (commented out), others need content

#### **Standard Page Structure (ALL algorithms follow this):**

**Uses Component:** `<AlgorithmLayout>` wrapper

**Contains 12 Standard Sections:**

##### **1. Quick Summary** (150-200 words)
- 2-3 sentence elevator pitch
- "In one sentence" definition
- Key characteristics

##### **2. Intuition & Analogies** 💡 (300-400 words)
- ELI5 (Explain Like I'm 5) explanation
- Real-world analogy
- Visual diagram or illustration
- "Why does this work?" explanation

##### **3. How It Works** ⚙️ (500-600 words)
- Step-by-step algorithm process (numbered list)
- Mathematical intuition (avoid heavy formulas)
- Visual flowchart
- Key equations with plain English explanations

##### **4. When to Use This Algorithm** ✅ (400-500 words)
- **Component:** `<ProConTable>` for strengths/weaknesses
- **Strengths** (3-5 bullet points)
- **Weaknesses** (3-5 bullet points)
- **Best Use Cases** (bulleted list)
- **When NOT to Use** (critical!)
- Quick decision guide

##### **5. Real-World Applications** 🏢 (400-500 words)
- **Component:** `<UseCaseCard>` (3-5 cards)
- Industry examples with:
  - Company name (e.g., Netflix, Uber, Amazon)
  - Specific problem
  - How algorithm solves it
  - Impact/results
- Diverse industries (finance, healthcare, e-commerce, etc.)

##### **6. Dataset Introduction** 📊 (300-400 words)
- **Component:** `<DatasetPreview>` table
- Dataset description (what, where from)
- Feature descriptions (what each column means)
- Target variable explanation
- Data source and ethics note
- First 5-10 rows preview

##### **7. Full ML Pipeline Implementation** 🔧 (800-1000 words)
- **Component:** `<CodeBlock>` for all code
- **7.1 Data Loading & Exploration**
  - Import libraries
  - Load dataset
  - Check shape, dtypes, missing values
- **7.2 Data Preprocessing**
  - Handle missing values
  - Encode categorical variables
  - Handle outliers
- **7.3 Feature Engineering**
  - Create new features (if applicable)
  - Transform existing features
- **7.4 Train-Test Split**
  - Split data (80/20 or 70/30)
  - ⚠️ BEFORE scaling to avoid data leakage
- **7.5 Feature Scaling**
  - StandardScaler, MinMaxScaler, etc.
  - Fit on train, transform on test
- **7.6 Model Training**
  - Initialize algorithm
  - Fit on training data
  - Explain parameters
- **7.7 Making Predictions**
  - Predict on test set
  - Show sample predictions
- **7.8 Hyperparameter Tuning** (if applicable)
  - GridSearchCV or RandomizedSearchCV
  - Parameter ranges
  - Best parameters found

##### **8. Model Evaluation** 📈 (500-600 words)
- **Component:** `<MetricsComparison>` for side-by-side metrics
- **For Regression:**
  - R² Score (coefficient of determination)
  - MAE (Mean Absolute Error)
  - MSE (Mean Squared Error)
  - RMSE (Root Mean Squared Error)
  - Residual plots
- **For Classification:**
  - Accuracy
  - Precision, Recall, F1 Score
  - Confusion Matrix
  - ROC Curve & AUC
- Cross-validation results
- What "good" scores look like for each metric

##### **9. Interpreting Results** 🧠 (400-500 words)
- How to read model output
- Feature importance (if applicable)
- Coefficient interpretation (for linear models)
- What predictions mean in business context
- SHAP values or LIME (for advanced interpretability)
- Decision boundaries (for classification)

##### **10. Common Pitfalls & Best Practices** ⚠️ (400-500 words)
- **Component:** `<ConceptCard type="warning">` for each pitfall
- Data leakage scenarios specific to this algorithm
- Overfitting/underfitting signs
- Computational considerations (speed, memory)
- Debugging tips
- "I tried this and it failed - why?" scenarios
- Best practices checklist

##### **11. Algorithm Comparison** 🔄 (300-400 words)
- **Component:** `<AlgorithmComparison>` table
- Compare with 2-3 similar algorithms
- Criteria: Speed, Accuracy, Interpretability, Scalability
- Visual scoring (1-5 stars or bars)
- "When to use X vs Y" decision guide
- Link to related algorithms

##### **12. Summary & Next Steps** 📚 (300-400 words)
- Key takeaways (3-5 bullet points)
- When to use vs when to avoid (recap)
- Recommended next algorithm to learn
- Practice exercises or challenges
- Additional resources:
  - Documentation links
  - Research papers
  - Blog posts
  - Video tutorials

**Total Length per Algorithm:** ~800-1,200 lines of code

---

## 🗺️ COMPLETE NAVIGATION FLOW EXAMPLE

**User Journey: Learning Linear Regression**

```
START: Homepage (/)
  ↓ Click "Machine Learning 🤖" card

LEVEL 1: /modules/machine-learning
  Shows: 3 category cards (Supervised, Unsupervised, Ensemble)
  ↓ Click "Supervised Learning 📊" card

LEVEL 2: /modules/machine-learning/supervised
  Shows: 2 sub-category cards (Regression, Classification)
  ↓ Click "Regression" card

LEVEL 3: /modules/machine-learning/supervised/regression
  Shows: 5 algorithm cards (Linear, Polynomial, Ridge, Lasso, Elastic Net)
  ↓ Click "Linear Regression 📈" card

LEVEL 4: /modules/machine-learning/supervised/regression/linear-regression
  Shows: FULL 12-SECTION TUTORIAL with theory, code, examples
  ↓ Read through content, copy code, learn!

END: User understands Linear Regression!
```

**Breadcrumb Trail:** Home > Machine Learning > Supervised Learning > Regression > Linear Regression

---

## 📦 REUSABLE COMPONENTS REFERENCE

**Location:** `components/ml/`

All algorithm pages (Level 4) use these components:

### **1. AlgorithmLayout** (Wrapper)
**Purpose:** Standard wrapper for all algorithm pages
**Features:** Breadcrumb, hero section, metadata badges, related algorithms, back-to-top
**Usage:**
```tsx
<AlgorithmLayout
  title="Linear Regression"
  icon="📈"
  category="Supervised Learning - Regression"
  difficulty="Beginner"
  timeToComplete="60 min read + 45 min practice"
  prerequisites={['Basic Statistics', 'Python Basics']}
  relatedAlgorithms={[...]}
>
  {/* 12 sections here */}
</AlgorithmLayout>
```

### **2. CodeBlock**
**Purpose:** Syntax-highlighted code with copy button
**Usage:** For all Python/JavaScript code examples
**Features:** Language badge, copy button, line numbers (optional)

### **3. ConceptCard**
**Purpose:** Highlight key concepts, warnings, tips
**Types:** `info | warning | tip | definition | example`
**Usage:**
```tsx
<ConceptCard type="warning" title="Common Pitfall">
  Never scale your data before splitting into train/test sets!
</ConceptCard>
```

### **4. DatasetPreview**
**Purpose:** Display sample datasets in beautiful tables
**Usage:** Section 6 (Dataset Introduction)
**Features:** Pagination, column type indicators, summary stats

### **5. MetricsComparison**
**Purpose:** Compare evaluation metrics side-by-side
**Usage:** Section 8 (Model Evaluation)
**Features:** Color coding (green=good, red=bad), tooltips

### **6. ProConTable**
**Purpose:** Display strengths vs weaknesses
**Usage:** Section 4 (When to Use)
**Features:** Two-column layout with checkmarks and X marks

### **7. UseCaseCard**
**Purpose:** Showcase real-world applications
**Usage:** Section 5 (Real-World Applications)
**Features:** Industry icon, company examples, problem/solution format

### **8. AlgorithmComparison**
**Purpose:** Compare multiple algorithms across dimensions
**Usage:** Section 11 (Algorithm Comparison)
**Features:** Multi-algorithm table, scoring system, recommendations

### **9. InteractiveVisualization**
**Purpose:** Embed interactive visualizations
**Usage:** Throughout (decision boundaries, regression lines, clusters)
**Features:** Canvas/SVG based, adjustable parameters, responsive

### **10. NavigationBreadcrumb**
**Purpose:** Breadcrumb trail for deep navigation
**Usage:** Automatically included in AlgorithmLayout
**Features:** Clickable trail, responsive, current page highlighted

---

## 📋 ALGORITHM LIST BY CATEGORY

### **Supervised Learning - Regression (5)**
1. Linear Regression 📈 - `linear-regression/page.tsx` (✅ content ready, commented)
2. Polynomial Regression 📐 - `polynomial-regression/page.tsx` (🚧 needs content)
3. Ridge Regression 🏔️ - `ridge-regression/page.tsx` (🚧 needs content)
4. Lasso Regression 🎯 - `lasso-regression/page.tsx` (🚧 needs content)
5. Elastic Net 🎪 - `elastic-net/page.tsx` (🚧 needs content)

### **Supervised Learning - Classification (5)**
1. Logistic Regression 📊 - `logistic-regression/page.tsx` (🚧 needs content)
2. K-Nearest Neighbors 🎯 - `knn/page.tsx` (🚧 needs content)
3. Naive Bayes 📧 - `naive-bayes/page.tsx` (🚧 needs content)
4. Support Vector Machines 🎯 - `svm/page.tsx` (🚧 needs content)
5. Decision Trees 🌳 - `decision-trees/page.tsx` (🚧 needs content)

### **Unsupervised Learning - Clustering (4)**
1. K-Means 🎯 - `kmeans/page.tsx` (🚧 needs content)
2. Hierarchical Clustering 🌲 - `hierarchical/page.tsx` (🚧 needs content)
3. DBSCAN 🔍 - `dbscan/page.tsx` (🚧 needs content)
4. Mean Shift 📍 - `mean-shift/page.tsx` (🚧 needs content)

### **Unsupervised Learning - Dimensionality Reduction (4)**
1. PCA 📉 - `pca/page.tsx` (🚧 needs content)
2. t-SNE 🗺️ - `t-sne/page.tsx` (🚧 needs content)
3. UMAP 🌐 - `umap/page.tsx` (🚧 needs content)
4. LDA 📊 - `lda/page.tsx` (🚧 needs content)

### **Ensemble Methods (7)**
1. Bagging & Random Forest 🌲 - `bagging/page.tsx` (🚧 needs content)
2. Boosting Overview 🚀 - `boosting/page.tsx` (🚧 needs content)
3. AdaBoost ⚡ - `adaboost/page.tsx` (🚧 needs content)
4. Gradient Boosting 📈 - `gradient-boosting/page.tsx` (🚧 needs content)
5. XGBoost 🏆 - `xgboost/page.tsx` (🚧 needs content)
6. LightGBM ⚡ - `lightgbm/page.tsx` (🚧 needs content)
7. CatBoost 🐱 - `catboost/page.tsx` (🚧 needs content)

**Total:** 25 algorithm pages

---

## 🎯 CURRENT STATUS SUMMARY

| Level | Type | Count | Status |
|-------|------|-------|--------|
| Level 1 | Module Landing | 1 | ✅ Complete |
| Level 2 | Category Overview | 3 | 🚧 Need nav cards |
| Level 3 | Sub-Category Overview | 4 | 🚧 Need nav cards |
| Level 4 | Algorithm Detail | 25 | 🚧 1 ready (commented), 24 need content |
| **Total** | **All Pages** | **33** | **1 done, 32 to go** |

---

## 🚀 NEXT STEPS

### **Immediate Priority:**
1. ✅ Build Level 2 overview pages (supervised, unsupervised, ensemble) with navigation cards
2. ✅ Build Level 3 overview pages (regression, classification, clustering, dim-reduction) with navigation cards
3. ✅ Uncomment and fix Linear Regression page (Level 4)
4. ✅ Use Linear Regression as template for 2-3 more algorithms
5. ✅ Scale to remaining algorithms

### **Estimated Effort:**
- Level 2 pages (3): ~2 hours total
- Level 3 pages (4): ~2 hours total
- Fix Linear Regression: ~1 hour
- Create 2-3 more algorithms: ~4-6 hours
- Remaining 21 algorithms: ~40-50 hours

---

## 📝 NOTES

- **Design Consistency:** All pages use same color schemes, animations, spacing
- **Mobile Responsive:** All pages must work on mobile, tablet, desktop
- **SEO Optimized:** Each page has proper title, meta description, headings
- **Code Quality:** All code examples must be copy-paste ready and working
- **Content Quality:** Follow 12-section template religiously for consistency

---

**For detailed implementation plan, see:** `CLAUDE_ml_todolist.md`
**For project overview, see:** `CLAUDE.md`
