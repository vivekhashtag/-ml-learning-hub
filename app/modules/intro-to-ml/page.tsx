"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { getModuleById } from "@/modules/config";

export default function IntroToMLPage() {
  const module = getModuleById("intro-to-ml");

  if (!module) {
    return <div>Module not found</div>;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <Link
            href="/"
            className="text-3xl text-gray-700 hover:text-gray-900 transition-colors duration-200 flex items-center font-bold"
          >
            <span className="text-4xl mr-3">←</span>
            <span>Back to Home</span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-orange-50 via-yellow-50 to-red-50">
        <div
          className={`absolute top-0 right-0 w-96 h-96 bg-linear-to-br ${module.color} rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float`}
        ></div>
        <div
          className={`absolute bottom-0 left-0 w-96 h-96 bg-linear-to-br ${module.color} rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float`}
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className={`inline-block p-10 rounded-3xl bg-linear-to-br ${module.color} mb-10 shadow-2xl`}
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-9xl">{module.icon}</span>
            </motion.div>

            <h1 className="text-7xl sm:text-8xl md:text-9xl font-black text-gray-900 mb-8 tracking-tight leading-tight">
              Introduction to
              <br />
              Machine Learning
            </h1>

            <p className="text-3xl sm:text-4xl text-gray-700 mb-10 max-w-5xl leading-relaxed font-semibold">
              Your comprehensive journey from understanding what ML is to
              mastering the complete pipeline
            </p>

            <div className="flex flex-wrap gap-6">
              <span className="px-8 py-4 bg-white rounded-full text-2xl font-bold text-gray-900 shadow-lg">
                📚 Beginner Friendly
              </span>
              <span className="px-8 py-4 bg-white rounded-full text-2xl font-bold text-gray-900 shadow-lg">
                ⏱️ 90 min read
              </span>
              <span className="px-8 py-4 bg-white rounded-full text-2xl font-bold text-gray-900 shadow-lg">
                🎯 Complete Guide
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is Machine Learning - Detailed */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mb-12 leading-tight">
            What is Machine Learning?
          </h2>

          <div className="mb-16">
            <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
              Machine Learning represents a{" "}
              <span className="font-black text-purple-600">
                fundamental paradigm shift
              </span>{" "}
              in how we solve problems with computers. Instead of explicitly
              programming every decision rule, we create systems that can{" "}
              <span className="font-black">discover patterns</span> and
              <span className="font-black"> relationships from data</span>.
            </p>

            <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
              Think of it as{" "}
              <span className="font-black text-blue-600">
                teaching rather than programming
              </span>
              —we show the machine examples of what we want, and it learns the
              underlying patterns that connect inputs to outputs.
            </p>

            <p className="text-3xl text-gray-700 leading-relaxed font-medium">
              The power of machine learning lies not in its complexity, but in
              its ability to find patterns that humans might never discover.
              When a radiologist looks at an X-ray, they rely on years of
              training and pattern recognition. A machine learning model can
              analyze
              <span className="font-black text-blue-600">
                {" "}
                millions of X-rays
              </span>{" "}
              and discover subtle patterns that even experienced doctors might
              miss—not because it's "smarter," but because it can process vast
              amounts of data and detect minute statistical relationships.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 mb-16">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-linear-to-br from-blue-50 to-cyan-50 rounded-3xl p-10 border-4 border-blue-200 shadow-xl"
            >
              <h3 className="text-5xl font-black text-gray-900 mb-6">
                📖 Traditional Definition
              </h3>
              <p className="text-2xl text-gray-700 leading-relaxed mb-6 font-medium">
                Machine Learning is a{" "}
                <span className="font-black text-blue-700">
                  subset of artificial intelligence
                </span>{" "}
                that provides systems the ability to automatically learn and
                improve from experience without being explicitly programmed.
              </p>
              <div className="bg-white rounded-2xl p-6 mt-6">
                <p className="text-xl text-gray-600 italic leading-relaxed">
                  "A computer program is said to learn from experience E with
                  respect to some task T and some performance measure P, if its
                  performance on T, as measured by P, improves with experience
                  E."
                  <br />
                  <span className="font-bold">
                    - Tom Mitchell, Carnegie Mellon University
                  </span>
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-linear-to-br from-purple-50 to-pink-50 rounded-3xl p-10 border-4 border-purple-200 shadow-xl"
            >
              <h3 className="text-5xl font-black text-gray-900 mb-6">
                💡 Practical Definition
              </h3>
              <p className="text-2xl text-gray-700 leading-relaxed mb-6 font-medium">
                Instead of writing rules, we{" "}
                <span className="font-black text-purple-700">
                  show the computer examples
                </span>{" "}
                and let it figure out the rules itself. It's like teaching a
                child to recognize animals—you don't program rules like "if it
                has 4 legs and barks, it's a dog." You show them many examples
                of dogs, and they learn to recognize the distinguishing features
                themselves.
              </p>
              <div className="bg-white rounded-2xl p-6 mt-6">
                <p className="text-xl font-black text-purple-700 mb-3">
                  Real-World Analogy:
                </p>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Learning to ride a bike: You don't memorize physics equations.
                  You try, fall, adjust, and improve through experience. Machine
                  Learning works the same way!
                </p>
              </div>
            </motion.div>
          </div>

          {/* Why ML Works - Deep Explanation */}
          <div className="bg-linear-to-r from-indigo-50 to-purple-50 rounded-3xl p-12 mb-16 border-4 border-indigo-200 shadow-xl">
            <h3 className="text-6xl font-black text-gray-900 mb-10">
              🧠 Why Machine Learning Works
            </h3>
            <p className="text-3xl text-gray-700 leading-relaxed mb-10 font-medium">
              Machine learning works because of{" "}
              <span className="font-black text-indigo-600">
                three fundamental assumptions
              </span>{" "}
              about the world:
            </p>

            <div className="space-y-8">
              <div className="bg-white rounded-3xl p-10 shadow-lg">
                <h4 className="text-4xl font-black text-indigo-600 mb-6">
                  1. Patterns Exist 🎯
                </h4>
                <p className="text-2xl text-gray-700 leading-relaxed mb-6 font-medium">
                  There are underlying relationships between cause and effect,
                  between features and outcomes.
                </p>
                <div className="space-y-4 mb-6">
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-indigo-600">•</span>{" "}
                    Customer behavior isn't random—it follows patterns based on
                    demographics, past behavior, and external factors
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-indigo-600">•</span> House
                    prices aren't arbitrary—they're influenced by size,
                    location, age, and amenities in predictable ways
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-indigo-600">•</span>{" "}
                    Weather follows atmospheric patterns that can be modeled and
                    predicted
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-indigo-600">•</span>{" "}
                    Disease symptoms correlate with underlying medical
                    conditions
                  </p>
                </div>
                <div className="bg-indigo-50 rounded-2xl p-6">
                  <p className="text-xl text-indigo-900 leading-relaxed">
                    <span className="font-black">Example:</span> People who buy
                    coffee in the morning often buy pastries. This pattern
                    exists because of human behavior and can be learned from
                    data. A model can discover that coffee + morning time = high
                    probability of pastry purchase, without being explicitly
                    told this rule.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-10 shadow-lg">
                <h4 className="text-4xl font-black text-purple-600 mb-6">
                  2. Patterns are Learnable 📚
                </h4>
                <p className="text-2xl text-gray-700 leading-relaxed mb-6 font-medium">
                  Given enough examples, these patterns can be discovered and
                  represented mathematically.
                </p>
                <div className="space-y-4 mb-6">
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-purple-600">•</span> The
                    relationship between house features and prices can be
                    captured in a model
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-purple-600">•</span> The
                    factors that make an email spam can be encoded in algorithms
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-purple-600">•</span>{" "}
                    Complex image patterns can be learned through neural
                    networks
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-purple-600">•</span> The
                    model doesn't need to see every possible example—it learns
                    general rules
                  </p>
                </div>
                <div className="bg-purple-50 rounded-2xl p-6">
                  <p className="text-xl text-purple-900 leading-relaxed">
                    <span className="font-black">Example:</span> After seeing
                    10,000 emails, a model learns that words like "lottery,"
                    "winner," and "claim now" together strongly indicate
                    spam—even if it never saw this exact combination before. It
                    understands the underlying pattern: urgency + money + claims
                    = likely spam.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-10 shadow-lg">
                <h4 className="text-4xl font-black text-pink-600 mb-6">
                  3. Patterns Generalize ⚡
                </h4>
                <p className="text-2xl text-gray-700 leading-relaxed mb-6 font-medium">
                  What we learn from past data can be applied to future, unseen
                  data.
                </p>
                <div className="space-y-4 mb-6">
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-pink-600">•</span> Customer
                    churn patterns from last year help predict this year's churn
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-pink-600">•</span>{" "}
                    Fraudulent transaction characteristics persist over time
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-pink-600">•</span> Models
                    trained on historical data make accurate future predictions
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-pink-600">•</span> The
                    magic of ML: it doesn't just memorize, it learns principles
                  </p>
                </div>
                <div className="bg-pink-50 rounded-2xl p-6">
                  <p className="text-xl text-pink-900 leading-relaxed">
                    <span className="font-black">Example:</span> A model trained
                    on cat photos from the internet can recognize your friend's
                    cat in a photo it's never seen, because it learned general
                    "cat-ness" features: pointy ears, whiskers, specific facial
                    structure, fur patterns. These features generalize across
                    all cats, not just the training examples.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* The Paradigm Shift - Expanded */}
      <section className="max-w-7xl mx-auto px-6 py-24 bg-linear-to-br from-gray-50 to-white rounded-3xl">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mb-10 leading-tight">
            The Fundamental Paradigm Shift
          </h2>

          <p className="text-3xl text-gray-700 leading-relaxed mb-16 font-medium">
            Understanding the difference between traditional programming and
            machine learning is crucial. This isn't just a technical
            difference—it's a{" "}
            <span className="font-black text-purple-600">
              completely different way of thinking
            </span>{" "}
            about solving problems.
          </p>

          <div className="grid md:grid-cols-2 gap-10 mb-16">
            <div>
              <div className="bg-red-100 rounded-3xl p-10 mb-8 border-4 border-red-300 shadow-xl">
                <h4 className="text-5xl font-black text-red-900 mb-6">
                  ❌ Traditional Programming
                </h4>
                <p className="text-3xl text-red-800 mb-6 font-black">
                  Input + Rules → Output
                </p>

                <div className="bg-white rounded-2xl p-8 font-mono text-xl mb-8">
                  <div className="text-gray-800 leading-relaxed">
                    <span className="text-red-600 font-bold">if</span>{" "}
                    temperature {">"} 30°C:
                    <br />
                    &nbsp;&nbsp;
                    <span className="text-blue-600 font-bold">return</span>{" "}
                    <span className="text-green-600 font-bold">"Hot"</span>
                    <br />
                    <span className="text-red-600 font-bold">elif</span>{" "}
                    temperature {">"} 20°C:
                    <br />
                    &nbsp;&nbsp;
                    <span className="text-blue-600 font-bold">return</span>{" "}
                    <span className="text-green-600 font-bold">"Warm"</span>
                    <br />
                    <span className="text-red-600 font-bold">else</span>:<br />
                    &nbsp;&nbsp;
                    <span className="text-blue-600 font-bold">return</span>{" "}
                    <span className="text-green-600 font-bold">"Cold"</span>
                  </div>
                </div>

                <div className="bg-red-50 rounded-2xl p-8">
                  <p className="text-2xl font-black text-red-900 mb-6">
                    Major Problems:
                  </p>
                  <div className="space-y-4">
                    <p className="text-xl text-red-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Rules are
                      rigid and inflexible - no nuance
                    </p>
                    <p className="text-xl text-red-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Can't
                      handle exceptions or edge cases
                    </p>
                    <p className="text-xl text-red-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Breaks down
                      completely with complex patterns
                    </p>
                    <p className="text-xl text-red-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Requires
                      manual updates for every single change
                    </p>
                    <p className="text-xl text-red-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Doesn't
                      improve with more data
                    </p>
                    <p className="text-xl text-red-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Programmer
                      bias gets hardcoded
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-green-100 rounded-3xl p-10 mb-8 border-4 border-green-300 shadow-xl">
                <h4 className="text-5xl font-black text-green-900 mb-6">
                  ✅ Machine Learning
                </h4>
                <p className="text-3xl text-green-800 mb-6 font-black">
                  Input + Output → Rules
                </p>

                <div className="bg-white rounded-2xl p-8 font-mono text-xl mb-8">
                  <div className="text-gray-800 leading-relaxed">
                    Historical Data + Labels
                    <br />
                    &nbsp;&nbsp;↓
                    <br />
                    Model learns patterns
                    <br />
                    &nbsp;&nbsp;↓
                    <br />
                    New Data → Prediction
                  </div>
                </div>

                <div className="bg-green-50 rounded-2xl p-8">
                  <p className="text-2xl font-black text-green-900 mb-6">
                    Major Advantages:
                  </p>
                  <div className="space-y-4">
                    <p className="text-xl text-green-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Flexible
                      and adaptive to new patterns
                    </p>
                    <p className="text-xl text-green-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Handles
                      complexity naturally
                    </p>
                    <p className="text-xl text-green-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Improves
                      automatically with more data
                    </p>
                    <p className="text-xl text-green-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Discovers
                      hidden patterns humans miss
                    </p>
                    <p className="text-xl text-green-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Makes
                      nuanced, probabilistic decisions
                    </p>
                    <p className="text-xl text-green-800 leading-relaxed font-medium">
                      <span className="text-3xl font-black">→</span> Learns from
                      data, not programmer assumptions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Real Example Comparison */}
          <div className="bg-white rounded-3xl p-12 shadow-2xl border-4 border-gray-200 mb-16">
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              Real-World Example: Credit Approval
            </h3>

            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h4 className="text-3xl font-bold text-red-600 mb-6">
                  Traditional Approach ❌
                </h4>
                <div className="bg-gray-50 rounded-2xl p-6 font-mono text-lg mb-6">
                  <div className="text-gray-800 leading-relaxed">
                    <span className="text-red-600">def</span>{" "}
                    approve_loan(applicant):
                    <br />
                    &nbsp;&nbsp;<span className="text-red-600">if</span>{" "}
                    credit_score {">"} 700:
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    <span className="text-red-600">if</span> income {">"} 50000:
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <span className="text-red-600">if</span> debt_ratio {"<"}{" "}
                    0.3:
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <span className="text-blue-600">return</span>{" "}
                    <span className="text-green-600">"APPROVED"</span>
                    <br />
                    &nbsp;&nbsp;<span className="text-blue-600">
                      return
                    </span>{" "}
                    <span className="text-green-600">"DENIED"</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-xl text-gray-700">
                    <span className="font-black text-red-600">Problem:</span>{" "}
                    What if credit score is 699 but everything else is perfect?
                  </p>
                  <p className="text-xl text-gray-700">
                    <span className="font-black text-red-600">Problem:</span>{" "}
                    How to consider 100+ factors?
                  </p>
                  <p className="text-xl text-gray-700">
                    <span className="font-black text-red-600">Problem:</span>{" "}
                    Rules are too rigid!
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-green-600 mb-6">
                  ML Approach ✅
                </h4>
                <div className="bg-gray-50 rounded-2xl p-6 font-mono text-lg mb-6">
                  <div className="text-gray-800 leading-relaxed">
                    <span className="text-blue-600">from</span> sklearn{" "}
                    <span className="text-blue-600">import</span> RandomForest
                    <br />
                    <br />
                    <span className="text-gray-600">
                      # Load historical data
                    </span>
                    <br />X = data[all_features]{" "}
                    <span className="text-gray-600"># 100+</span>
                    <br />
                    y = data['approved']
                    <br />
                    <br />
                    <span className="text-gray-600"># Model learns</span>
                    <br />
                    model.fit(X, y)
                    <br />
                    <br />
                    <span className="text-gray-600"># Predicts</span>
                    <br />
                    model.predict(new_applicant)
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-xl text-gray-700">
                    <span className="font-black text-green-600">Solution:</span>{" "}
                    Considers ALL factors together!
                  </p>
                  <p className="text-xl text-gray-700">
                    <span className="font-black text-green-600">Solution:</span>{" "}
                    Learns complex relationships!
                  </p>
                  <p className="text-xl text-gray-700">
                    <span className="font-black text-green-600">Solution:</span>{" "}
                    Makes nuanced decisions!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* STATISTICS VS MACHINE LEARNING */}
      <section className="max-w-7xl mx-auto px-6 py-24 bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.div
              className="inline-block p-10 rounded-3xl bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 mb-10 shadow-2xl"
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <span className="text-8xl">📊➡️🤖</span>
            </motion.div>
            <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mb-8 leading-tight">
              Statistics vs Machine Learning
            </h2>
            <p className="text-3xl text-gray-700 leading-relaxed font-semibold max-w-5xl mx-auto">
              When do we cross the bridge from traditional statistics to machine
              learning?
            </p>
          </div>

          {/* The Confusion */}
          <div className="mb-20">
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              The Big Question 🤔
            </h3>
            <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
              Here's what confuses most people:{" "}
              <span className="font-black text-indigo-600">
                Linear regression is taught in Statistics 101 AND in Machine
                Learning courses!
              </span>{" "}
              So... is it statistics or machine learning?
            </p>
            <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
              The answer:{" "}
              <span className="font-black text-purple-600">
                It depends on HOW and WHY you're using it!
              </span>
            </p>
          </div>

          {/* Key Differences */}
          <div className="grid md:grid-cols-2 gap-10 mb-20">
            {/* Statistics */}
            <div className="bg-white rounded-3xl p-10 shadow-xl border-4 border-blue-200">
              <div className="text-6xl mb-6">📊</div>
              <h3 className="text-4xl font-black text-blue-600 mb-6">
                Traditional Statistics
              </h3>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black">Goal:</span> Understand
                  relationships & test hypotheses
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black">Question:</span> "Is there a
                  relationship between X and Y?"
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black">Focus:</span> Inference,
                  causality, p-values, confidence intervals
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black">Data Size:</span> Often smaller
                  (100s to 1,000s)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black">Interpretability:</span> Must
                  understand coefficients
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black">Model:</span> Simple,
                  interpretable (linear models)
                </p>
              </div>
            </div>

            {/* Machine Learning */}
            <div className="bg-white rounded-3xl p-10 shadow-xl border-4 border-purple-200">
              <div className="text-6xl mb-6">🤖</div>
              <h3 className="text-4xl font-black text-purple-600 mb-6">
                Machine Learning
              </h3>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black">Goal:</span> Make accurate
                  predictions on new data
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black">Question:</span> "What will
                  happen next?"
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black">Focus:</span> Prediction
                  accuracy, generalization
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black">Data Size:</span> Usually larger
                  (10,000s to millions)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black">Interpretability:</span> Accuracy
                  matters more than understanding
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black">Model:</span> Can be complex
                  (neural networks, ensembles)
                </p>
              </div>
            </div>
          </div>

          {/* Real Examples */}
          <div className="mb-20">
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              Same Tool, Different Purpose 🔧
            </h3>

            <div className="space-y-10">
              {/* Example 1: Medical Study */}
              <div className="bg-white rounded-3xl p-10 shadow-lg">
                <h4 className="text-4xl font-black text-indigo-600 mb-6">
                  📋 Medical Study (Statistics)
                </h4>
                <p className="text-3xl text-gray-700 leading-relaxed mb-6 font-medium">
                  <span className="font-black">Scenario:</span> Does smoking
                  cause lung cancer?
                </p>
                <div className="ml-10 space-y-4">
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-indigo-600">
                      ✓
                    </span>{" "}
                    Collect data from 1,000 people
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-indigo-600">
                      ✓
                    </span>{" "}
                    Run regression: cancer rate vs smoking
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-indigo-600">
                      ✓
                    </span>{" "}
                    Calculate p-value: Is relationship statistically
                    significant?
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-indigo-600">
                      ✓
                    </span>{" "}
                    Interpret coefficient: Each cigarette per day increases risk
                    by X%
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-indigo-600">
                      ✓
                    </span>{" "}
                    <span className="font-black">Goal:</span> Prove causation,
                    inform policy
                  </p>
                </div>
              </div>

              {/* Example 2: Netflix */}
              <div className="bg-white rounded-3xl p-10 shadow-lg">
                <h4 className="text-4xl font-black text-purple-600 mb-6">
                  🎬 Netflix Recommendations (Machine Learning)
                </h4>
                <p className="text-3xl text-gray-700 leading-relaxed mb-6 font-medium">
                  <span className="font-black">Scenario:</span> What movie will
                  user watch next?
                </p>
                <div className="ml-10 space-y-4">
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      ✓
                    </span>{" "}
                    Collect data from 200 million users
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      ✓
                    </span>{" "}
                    Train complex model: viewing history, ratings, time of day,
                    device
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      ✓
                    </span>{" "}
                    Test accuracy: Does model predict correctly?
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      ✓
                    </span>{" "}
                    Deploy: Make predictions for every user
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      ✓
                    </span>{" "}
                    <span className="font-black">Goal:</span> Maximize watch
                    time, don't need to understand "why"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* When to Use What */}
          <div className="bg-linear-to-br from-yellow-50 to-orange-50 rounded-3xl p-12 border-4 border-orange-300">
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              When Do You Cross the Bridge? 🌉
            </h3>
            <div className="space-y-8">
              <div>
                <h4 className="text-3xl font-black text-blue-600 mb-4">
                  Use Statistics When:
                </h4>
                <div className="ml-10 space-y-4">
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-blue-600">→</span>{" "}
                    You need to prove causation (A causes B)
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-blue-600">→</span>{" "}
                    You must understand and explain relationships
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-blue-600">→</span>{" "}
                    You have limited data (few hundred samples)
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-blue-600">→</span>{" "}
                    You need confidence intervals and hypothesis tests
                  </p>
                </div>
              </div>
              <div>
                <h4 className="text-3xl font-black text-purple-600 mb-4">
                  Use Machine Learning When:
                </h4>
                <div className="ml-10 space-y-4">
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      →
                    </span>{" "}
                    Prediction accuracy is more important than understanding
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      →
                    </span>{" "}
                    You have lots of data (10,000+ samples)
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      →
                    </span>{" "}
                    Relationships are complex and non-linear
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      →
                    </span>{" "}
                    You need to make predictions on new, unseen data
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      →
                    </span>{" "}
                    You have many features (100s or 1000s)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* The Grey Area */}
          <div className="mt-20">
            <div className="bg-gray-100 rounded-3xl p-10 border-2 border-gray-300">
              <h4 className="text-4xl font-black text-gray-700 mb-6">
                🌓 The Grey Area
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium mb-4">
                Many modern applications sit in between! For example:
              </p>
              <div className="ml-10 space-y-4">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-3xl text-gray-600">•</span>{" "}
                  <span className="font-black">Interpretable ML:</span> Using ML
                  for prediction BUT requiring explanations (medical diagnosis,
                  loan decisions)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-3xl text-gray-600">•</span>{" "}
                  <span className="font-black">Causal ML:</span> Using ML
                  techniques to understand causation, not just correlation
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-3xl text-gray-600">•</span>{" "}
                  <span className="font-black">Bayesian ML:</span> Combining
                  statistical inference with ML prediction
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* PART 2: Types of Machine Learning */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <span className="text-3xl font-black text-orange-600 bg-orange-100 px-8 py-3 rounded-full">
              PART 2
            </span>
            <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mt-8 mb-10 leading-tight">
              Types of Machine Learning
            </h2>
            <p className="text-3xl text-gray-700 font-medium max-w-4xl mx-auto">
              Understanding the three main categories and when to use each one
            </p>
          </div>

          {/* Supervised Learning */}
          <div className="mb-20">
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="bg-linear-to-r from-violet-500 to-purple-500 rounded-3xl p-12 text-white shadow-2xl mb-10"
            >
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="text-6xl font-black mb-4">
                    Supervised Learning
                  </h3>
                  <p className="text-3xl font-semibold text-white/90">
                    Learning from Labeled Examples
                  </p>
                </div>
                <span className="text-5xl font-black bg-white text-purple-600 px-10 py-6 rounded-full shadow-xl">
                  75%
                </span>
              </div>

              <p className="text-2xl leading-relaxed mb-8 font-medium">
                In supervised learning, we have a "teacher" (labeled data) that
                tells the model the correct answers during training. The model
                learns the mapping between inputs and outputs, then applies this
                learning to new, unseen data.
              </p>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8">
                <h4 className="text-3xl font-black mb-6">Core Concept:</h4>
                <div className="space-y-4 text-2xl">
                  <p>
                    <span className="text-3xl font-black">→</span> You have
                    input data (features) and correct output labels
                  </p>
                  <p>
                    <span className="text-3xl font-black">→</span> Model learns
                    the relationship between inputs and outputs
                  </p>
                  <p>
                    <span className="text-3xl font-black">→</span> After
                    training, it predicts outputs for new inputs
                  </p>
                  <p>
                    <span className="text-3xl font-black">→</span> Like learning
                    with answer keys in school!
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Regression Section */}
            <div className="bg-white rounded-3xl p-12 border-4 border-purple-200 shadow-xl mb-10">
              <h4 className="text-5xl font-black text-purple-600 mb-8">
                📈 Regression: Predicting Numbers
              </h4>

              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                Regression is used when you want to predict a{" "}
                <span className="font-black">continuous numerical value</span>.
                The output is a number on a continuous scale, not a category.
              </p>

              <div className="bg-purple-50 rounded-2xl p-8 mb-8">
                <h5 className="text-3xl font-black text-purple-900 mb-6">
                  When to Use Regression:
                </h5>
                <div className="space-y-4 text-2xl text-purple-800">
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Predicting
                    house prices (e.g., $350,000)
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Forecasting
                    stock prices (e.g., $142.50)
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Estimating
                    sales revenue (e.g., $1.2M)
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Predicting
                    temperature (e.g., 72.5°F)
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Estimating
                    customer lifetime value
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Forecasting
                    demand quantities
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 mb-8">
                <h5 className="text-3xl font-black text-white mb-6">
                  Real Example: House Price Prediction
                </h5>
                <div className="bg-gray-800 rounded-xl p-6 font-mono text-xl text-green-400 mb-6">
                  <div className="leading-relaxed">
                    <span className="text-blue-400">from</span>{" "}
                    sklearn.linear_model{" "}
                    <span className="text-blue-400">import</span>{" "}
                    LinearRegression
                    <br />
                    <br />
                    <span className="text-gray-500">
                      # Features: size, bedrooms, location, age
                    </span>
                    <br />
                    X = [[2000, 3, 'downtown', 5],
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[1500, 2, 'suburb', 10],
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[3000, 4, 'downtown', 2]]
                    <br />
                    <br />
                    <span className="text-gray-500">
                      # Prices (what we want to predict)
                    </span>
                    <br />
                    y = [500000, 300000, 700000]
                    <br />
                    <br />
                    <span className="text-gray-500"># Train the model</span>
                    <br />
                    model = LinearRegression()
                    <br />
                    model.fit(X, y)
                    <br />
                    <br />
                    <span className="text-gray-500">
                      # Predict new house price
                    </span>
                    <br />
                    new_house = [[2500, 3, 'downtown', 3]]
                    <br />
                    price = model.predict(new_house)
                    <br />
                    <span className="text-yellow-400">print</span>(
                    <span className="text-orange-400">
                      f"Predicted: ${"{price[0]:,.0f}"}"
                    </span>
                    )
                  </div>
                </div>
                <p className="text-xl text-gray-300 leading-relaxed">
                  The model learns that downtown location + larger size = higher
                  price, and applies this to predict new houses!
                </p>
              </div>

              <div className="bg-purple-100 rounded-2xl p-8">
                <h5 className="text-3xl font-black text-purple-900 mb-6">
                  Popular Regression Algorithms:
                </h5>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-purple-600 mb-3">
                      Linear Regression
                    </h6>
                    <p className="text-xl text-gray-700">
                      Fits a straight line through data points. Simple and
                      interpretable.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-purple-600 mb-3">
                      Polynomial Regression
                    </h6>
                    <p className="text-xl text-gray-700">
                      Fits curves for non-linear relationships.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-purple-600 mb-3">
                      Random Forest Regressor
                    </h6>
                    <p className="text-xl text-gray-700">
                      Uses multiple decision trees for complex patterns.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-purple-600 mb-3">
                      Neural Networks
                    </h6>
                    <p className="text-xl text-gray-700">
                      Deep learning for highly complex non-linear patterns.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Classification Section */}
            <div className="bg-white rounded-3xl p-12 border-4 border-blue-200 shadow-xl">
              <h4 className="text-5xl font-black text-blue-600 mb-8">
                🎯 Classification: Predicting Categories
              </h4>

              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                Classification is used when you want to predict which{" "}
                <span className="font-black">category or class</span> something
                belongs to. The output is a discrete label, not a number.
              </p>

              <div className="bg-blue-50 rounded-2xl p-8 mb-8">
                <h5 className="text-3xl font-black text-blue-900 mb-6">
                  When to Use Classification:
                </h5>
                <div className="space-y-4 text-2xl text-blue-800">
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Email: Spam
                    or Not Spam
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Medical:
                    Disease Present or Absent
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Credit:
                    Approve or Deny
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Customer:
                    Will Churn or Stay
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Image: Cat,
                    Dog, or Bird
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Sentiment:
                    Positive, Neutral, or Negative
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span> Fraud:
                    Fraudulent or Legitimate
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 mb-8">
                <h5 className="text-3xl font-black text-white mb-6">
                  Real Example: Email Spam Detection
                </h5>
                <div className="bg-gray-800 rounded-xl p-6 font-mono text-xl text-green-400 mb-6">
                  <div className="leading-relaxed">
                    <span className="text-blue-400">from</span>{" "}
                    sklearn.naive_bayes{" "}
                    <span className="text-blue-400">import</span> MultinomialNB
                    <br />
                    <br />
                    <span className="text-gray-500">
                      # Email features: word frequencies
                    </span>
                    <br />
                    <span className="text-gray-500">
                      # [free, winner, click, meeting, project]
                    </span>
                    <br />X = [[10, 8, 5, 0, 0],{" "}
                    <span className="text-gray-500"># spam</span>
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0, 1, 0, 5, 4],{" "}
                    <span className="text-gray-500"># not spam</span>
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[8, 12, 3, 0, 0]]{" "}
                    <span className="text-gray-500"># spam</span>
                    <br />
                    <br />
                    <span className="text-gray-500">
                      # Labels (1=spam, 0=not spam)
                    </span>
                    <br />
                    y = [1, 0, 1]
                    <br />
                    <br />
                    <span className="text-gray-500"># Train classifier</span>
                    <br />
                    clf = MultinomialNB()
                    <br />
                    clf.fit(X, y)
                    <br />
                    <br />
                    <span className="text-gray-500"># Classify new email</span>
                    <br />
                    new_email = [[7, 10, 4, 1, 0]]
                    <br />
                    prediction = clf.predict(new_email)
                    <br />
                    <span className="text-yellow-400">print</span>(
                    <span className="text-orange-400">"Spam!"</span>{" "}
                    <span className="text-blue-400">if</span> prediction[0] == 1{" "}
                    <span className="text-blue-400">else</span>{" "}
                    <span className="text-orange-400">"Not Spam"</span>)
                  </div>
                </div>
                <p className="text-xl text-gray-300 leading-relaxed">
                  The model learns that high frequencies of words like "free,"
                  "winner," "click" typically mean spam!
                </p>
              </div>

              <div className="bg-blue-100 rounded-2xl p-8">
                <h5 className="text-3xl font-black text-blue-900 mb-6">
                  Popular Classification Algorithms:
                </h5>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-blue-600 mb-3">
                      Logistic Regression
                    </h6>
                    <p className="text-xl text-gray-700">
                      Binary classification (yes/no decisions). Fast and
                      interpretable.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-blue-600 mb-3">
                      Decision Trees
                    </h6>
                    <p className="text-xl text-gray-700">
                      Creates if-then rules. Easy to visualize and understand.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-blue-600 mb-3">
                      Random Forest
                    </h6>
                    <p className="text-xl text-gray-700">
                      Combines many decision trees. Highly accurate and robust.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-blue-600 mb-3">
                      SVM (Support Vector Machine)
                    </h6>
                    <p className="text-xl text-gray-700">
                      Finds optimal decision boundaries. Great for complex data.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-blue-600 mb-3">
                      Naive Bayes
                    </h6>
                    <p className="text-xl text-gray-700">
                      Based on probability. Excellent for text classification.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-blue-600 mb-3">
                      Neural Networks
                    </h6>
                    <p className="text-xl text-gray-700">
                      Deep learning for images, speech, and complex patterns.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Unsupervised Learning */}
          <div className="mb-20">
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="bg-linear-to-r from-cyan-500 to-blue-500 rounded-3xl p-12 text-white shadow-2xl mb-10"
            >
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="text-6xl font-black mb-4">
                    Unsupervised Learning
                  </h3>
                  <p className="text-3xl font-semibold text-white/90">
                    Finding Patterns Without Labels
                  </p>
                </div>
                <span className="text-5xl font-black bg-white text-blue-600 px-10 py-6 rounded-full shadow-xl">
                  20%
                </span>
              </div>

              <p className="text-2xl leading-relaxed mb-8 font-medium">
                In unsupervised learning, there's no "teacher" or labeled data.
                The algorithm must discover hidden patterns and structures in
                the data on its own. Think of it as exploratory data
                analysis—finding what you don't know you're looking for!
              </p>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8">
                <h4 className="text-3xl font-black mb-6">Core Concept:</h4>
                <div className="space-y-4 text-2xl">
                  <p>
                    <span className="text-3xl font-black">→</span> You only have
                    input data, no labels or correct answers
                  </p>
                  <p>
                    <span className="text-3xl font-black">→</span> Model finds
                    patterns, groups, and structures automatically
                  </p>
                  <p>
                    <span className="text-3xl font-black">→</span> Discovers
                    insights you didn't know existed
                  </p>
                  <p>
                    <span className="text-3xl font-black">→</span> Like
                    organizing a messy room—you decide the categories!
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Clustering */}
            <div className="bg-white rounded-3xl p-12 border-4 border-cyan-200 shadow-xl mb-10">
              <h4 className="text-5xl font-black text-cyan-600 mb-8">
                🔵 Clustering: Grouping Similar Items
              </h4>

              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                Clustering algorithms group similar data points together. Items
                in the same cluster are more similar to each other than to items
                in other clusters.
              </p>

              <div className="bg-cyan-50 rounded-2xl p-8 mb-8">
                <h5 className="text-3xl font-black text-cyan-900 mb-6">
                  Real-World Use Cases:
                </h5>
                <div className="space-y-4 text-2xl text-cyan-800">
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span>{" "}
                    <span className="font-black">Customer Segmentation:</span>{" "}
                    Group customers by behavior (high-value, bargain hunters,
                    seasonal shoppers)
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span>{" "}
                    <span className="font-black">Document Organization:</span>{" "}
                    Automatically group similar articles or documents
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span>{" "}
                    <span className="font-black">Image Compression:</span> Group
                    similar colors to reduce file size
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span>{" "}
                    <span className="font-black">Anomaly Detection:</span> Find
                    outliers that don't fit any group
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span>{" "}
                    <span className="font-black">Social Network Analysis:</span>{" "}
                    Identify communities or friend groups
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black">•</span>{" "}
                    <span className="font-black">Gene Sequence Analysis:</span>{" "}
                    Group similar genetic patterns
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 mb-8">
                <h5 className="text-3xl font-black text-white mb-6">
                  Example: Customer Segmentation
                </h5>
                <div className="bg-gray-800 rounded-xl p-6 font-mono text-xl text-green-400 mb-6">
                  <div className="leading-relaxed">
                    <span className="text-blue-400">from</span> sklearn.cluster{" "}
                    <span className="text-blue-400">import</span> KMeans
                    <br />
                    <br />
                    <span className="text-gray-500">
                      # Customer features: [age, income, spending]
                    </span>
                    <br />
                    X = [[25, 50000, 5000],
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[45, 80000, 12000],
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[35, 60000, 7000],
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[52, 90000, 15000]]
                    <br />
                    <br />
                    <span className="text-gray-500">
                      # Cluster into 2 groups
                    </span>
                    <br />
                    kmeans = KMeans(n_clusters=2)
                    <br />
                    clusters = kmeans.fit_predict(X)
                    <br />
                    <br />
                    <span className="text-yellow-400">
                      print
                    </span>(clusters){" "}
                    <span className="text-gray-500"># [0, 1, 0, 1]</span>
                    <br />
                    <span className="text-gray-500">
                      # Group 0: Younger, lower income
                    </span>
                    <br />
                    <span className="text-gray-500">
                      # Group 1: Older, higher income
                    </span>
                  </div>
                </div>
                <p className="text-xl text-gray-300 leading-relaxed">
                  The algorithm automatically discovered two customer segments
                  without being told what makes them different!
                </p>
              </div>

              <div className="bg-cyan-100 rounded-2xl p-8">
                <h5 className="text-3xl font-black text-cyan-900 mb-6">
                  Popular Clustering Algorithms:
                </h5>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-cyan-600 mb-3">
                      K-Means
                    </h6>
                    <p className="text-xl text-gray-700">
                      Groups data into K clusters. Fast and widely used.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-cyan-600 mb-3">
                      DBSCAN
                    </h6>
                    <p className="text-xl text-gray-700">
                      Density-based clustering. Finds clusters of arbitrary
                      shapes.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-cyan-600 mb-3">
                      Hierarchical Clustering
                    </h6>
                    <p className="text-xl text-gray-700">
                      Creates a tree of clusters. Shows relationships at
                      different levels.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <h6 className="text-2xl font-black text-cyan-600 mb-3">
                      Gaussian Mixture Models
                    </h6>
                    <p className="text-xl text-gray-700">
                      Probabilistic clustering. Soft assignments with
                      probabilities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reinforcement Learning */}
          <div className="mb-20">
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="bg-linear-to-r from-orange-500 to-red-500 rounded-3xl p-12 text-white shadow-2xl"
            >
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h3 className="text-6xl font-black mb-4">
                    Reinforcement Learning
                  </h3>
                  <p className="text-3xl font-semibold text-white/90">
                    Learning Through Trial and Error
                  </p>
                </div>
                <span className="text-5xl font-black bg-white text-red-600 px-10 py-6 rounded-full shadow-xl">
                  4%
                </span>
              </div>

              <p className="text-2xl leading-relaxed mb-8 font-medium">
                Reinforcement Learning is like training a dog with treats and
                corrections. An agent learns to make optimal decisions by
                interacting with an environment, receiving rewards for good
                actions and penalties for bad ones.
              </p>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 mb-8">
                <h4 className="text-3xl font-black mb-6">Core Concept:</h4>
                <div className="space-y-4 text-2xl">
                  <p>
                    <span className="text-3xl font-black">→</span> Agent
                    interacts with environment through actions
                  </p>
                  <p>
                    <span className="text-3xl font-black">→</span> Environment
                    provides rewards (+) or penalties (-)
                  </p>
                  <p>
                    <span className="text-3xl font-black">→</span> Agent learns
                    policy: which action to take in each state
                  </p>
                  <p>
                    <span className="text-3xl font-black">→</span> Goal:
                    maximize total reward over time
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 text-gray-800">
                <h5 className="text-3xl font-black text-red-600 mb-6">
                  Real-World Applications:
                </h5>
                <div className="space-y-4 text-2xl">
                  <p className="font-medium">
                    <span className="text-4xl font-black text-red-600">•</span>{" "}
                    <span className="font-black">Game AI:</span> AlphaGo
                    mastering Go, defeating world champions
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black text-red-600">•</span>{" "}
                    <span className="font-black">Robotics:</span> Robots
                    learning to walk, grasp objects, navigate
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black text-red-600">•</span>{" "}
                    <span className="font-black">Autonomous Vehicles:</span>{" "}
                    Self-driving cars learning optimal driving
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black text-red-600">•</span>{" "}
                    <span className="font-black">Resource Management:</span>{" "}
                    Optimizing data center cooling and energy
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black text-red-600">•</span>{" "}
                    <span className="font-black">Trading:</span> Stock trading
                    bots learning strategies
                  </p>
                  <p className="font-medium">
                    <span className="text-4xl font-black text-red-600">•</span>{" "}
                    <span className="font-black">Personalization:</span>{" "}
                    Recommendation systems adapting to user feedback
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Comparison Table */}
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-10 shadow-2xl border-4 border-gray-200"
            >
              <h3 className="text-5xl font-black text-gray-900 mb-8 text-center">
                📊 Quick Comparison: The 3 Types
              </h3>
              <p className="text-2xl text-gray-600 mb-10 text-center font-medium">
                Here's everything you need to know at a glance
              </p>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-linear-to-r from-purple-100 via-pink-100 to-orange-100">
                      <th className="border-2 border-gray-300 px-6 py-5 text-left text-2xl font-black text-gray-900">
                        Feature
                      </th>
                      <th className="border-2 border-gray-300 px-6 py-5 text-left text-2xl font-black text-purple-600">
                        Supervised
                      </th>
                      <th className="border-2 border-gray-300 px-6 py-5 text-left text-2xl font-black text-blue-600">
                        Unsupervised
                      </th>
                      <th className="border-2 border-gray-300 px-6 py-5 text-left text-2xl font-black text-red-600">
                        Reinforcement
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="border-2 border-gray-300 px-6 py-4 font-black text-lg text-gray-900">
                        Labels available?
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        ✅ Yes
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        ❌ No
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        ⚙️ Reward feedback
                      </td>
                    </tr>
                    <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
                      <td className="border-2 border-gray-300 px-6 py-4 font-black text-lg text-gray-900">
                        Learning goal
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Predict outputs
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Find hidden structure
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Maximize reward
                      </td>
                    </tr>
                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="border-2 border-gray-300 px-6 py-4 font-black text-lg text-gray-900">
                        Example tasks
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Spam detection, price prediction
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Customer clustering, PCA
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Game playing, robotics
                      </td>
                    </tr>
                    <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
                      <td className="border-2 border-gray-300 px-6 py-4 font-black text-lg text-gray-900">
                        Feedback type
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Correct answers
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        None
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Reward signals
                      </td>
                    </tr>
                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="border-2 border-gray-300 px-6 py-4 font-black text-lg text-gray-900">
                        Evaluation
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Accuracy, MSE
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Silhouette, inertia
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Total reward
                      </td>
                    </tr>
                    <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
                      <td className="border-2 border-gray-300 px-6 py-4 font-black text-lg text-gray-900">
                        Common algorithms
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Linear Regression, SVM, Random Forest
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        K-Means, PCA, Autoencoders
                      </td>
                      <td className="border-2 border-gray-300 px-6 py-4 text-lg font-medium text-gray-700">
                        Q-Learning, DQN
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-10 bg-linear-to-r from-yellow-50 to-orange-50 rounded-2xl p-8 border-2 border-yellow-300">
                <p className="text-xl text-gray-700 leading-relaxed font-medium text-center">
                  <span className="font-black text-2xl">💡 Key Takeaway:</span> Most real-world ML is <span className="font-black text-purple-600">Supervised Learning</span> (~75%), followed by <span className="font-black text-blue-600">Unsupervised</span> (~20%), with <span className="font-black text-red-600">Reinforcement Learning</span> for specialized sequential decision problems (~4%).
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* WHEN NOT TO USE ML */}
      <section className="max-w-7xl mx-auto px-6 py-24 bg-linear-to-br from-red-50 via-orange-50 to-yellow-50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="inline-block mb-8"
            >
              <span className="text-9xl">🚫</span>
            </motion.div>
            <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mb-8 leading-tight">
              When NOT to Use Machine Learning
            </h2>
            <p className="text-3xl text-gray-700 leading-relaxed font-semibold max-w-5xl mx-auto">
              ML is powerful, but it's <span className="font-black text-red-600">not always the answer</span>. Here's when to avoid it and use simpler solutions instead.
            </p>
          </div>

          {/* When Traditional Programming is Better */}
          <div className="mb-16">
            <div className="bg-white rounded-3xl p-10 shadow-2xl border-4 border-red-300">
              <h3 className="text-5xl font-black text-red-600 mb-8">
                1. Rules Are Simple & Known 📝
              </h3>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                If you can write clear <span className="font-black">if-then rules</span>, do it! ML adds unnecessary complexity, cost, and unpredictability.
              </p>

              <div className="bg-red-50 rounded-2xl p-8 mb-6">
                <p className="text-2xl font-black text-red-600 mb-4">Examples Where Traditional Code Wins:</p>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-6">
                    <p className="text-xl font-black text-gray-900 mb-2">❌ Email Validation</p>
                    <p className="text-lg text-gray-700 font-medium">Use regex pattern matching, not ML!</p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <p className="text-xl font-black text-gray-900 mb-2">❌ Tax Calculations</p>
                    <p className="text-lg text-gray-700 font-medium">Fixed formulas from tax code, not predictions</p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <p className="text-xl font-black text-gray-900 mb-2">❌ Business Rules</p>
                    <p className="text-lg text-gray-700 font-medium">"If customer spends &gt; $100, apply 10% discount" - just code it!</p>
                  </div>
                  <div className="bg-white rounded-xl p-6">
                    <p className="text-xl font-black text-gray-900 mb-2">❌ Simple Filtering</p>
                    <p className="text-lg text-gray-700 font-medium">Age &gt; 18, price &lt; $50 - simple conditionals work</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border-l-8 border-green-500 rounded-r-2xl p-8">
                <p className="text-xl font-black text-green-600 mb-3">✅ The Test:</p>
                <p className="text-lg text-gray-700 font-medium">
                  Can you clearly define the logic in &lt;20 lines of code? <span className="font-black">Then skip ML!</span>
                </p>
              </div>
            </div>
          </div>

          {/* Insufficient Data */}
          <div className="mb-16">
            <div className="bg-white rounded-3xl p-10 shadow-2xl border-4 border-orange-300">
              <h3 className="text-5xl font-black text-orange-600 mb-8">
                2. Insufficient Data 📉
              </h3>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                ML is <span className="font-black text-orange-600">data-hungry</span>. Without enough quality data, it will fail spectacularly.
              </p>

              <div className="bg-orange-50 rounded-2xl p-8 mb-6">
                <p className="text-2xl font-black text-orange-600 mb-6">Data Requirements by Task:</p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-white rounded-xl p-6">
                    <div>
                      <p className="text-xl font-black text-gray-900">Simple Classification/Regression</p>
                      <p className="text-lg text-gray-600">Few features, clean data</p>
                    </div>
                    <p className="text-3xl font-black text-orange-600">1,000+ samples</p>
                  </div>
                  <div className="flex items-center justify-between bg-white rounded-xl p-6">
                    <div>
                      <p className="text-xl font-black text-gray-900">Complex ML (Many features)</p>
                      <p className="text-lg text-gray-600">High-dimensional data</p>
                    </div>
                    <p className="text-3xl font-black text-orange-600">10,000+ samples</p>
                  </div>
                  <div className="flex items-center justify-between bg-white rounded-xl p-6">
                    <div>
                      <p className="text-xl font-black text-gray-900">Deep Learning</p>
                      <p className="text-lg text-gray-600">Images, text, audio</p>
                    </div>
                    <p className="text-3xl font-black text-orange-600">100,000+ samples</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-2xl p-8">
                <p className="text-xl font-black text-yellow-700 mb-4">Have &lt;1000 samples?</p>
                <p className="text-lg text-gray-700 font-medium mb-3">
                  <span className="font-black text-2xl text-yellow-600">→</span> Use simple statistical methods (linear regression, logistic regression)
                </p>
                <p className="text-lg text-gray-700 font-medium mb-3">
                  <span className="font-black text-2xl text-yellow-600">→</span> Or collect more data first!
                </p>
                <p className="text-lg text-gray-700 font-medium">
                  <span className="font-black text-2xl text-yellow-600">→</span> Domain expert rules might be better than a poorly-trained model
                </p>
              </div>
            </div>
          </div>

          {/* Interpretability is Critical */}
          <div className="mb-16">
            <div className="bg-white rounded-3xl p-10 shadow-2xl border-4 border-blue-300">
              <h3 className="text-5xl font-black text-blue-600 mb-8">
                3. Interpretability is Critical 🔍
              </h3>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                In high-stakes domains, you <span className="font-black text-blue-600">must explain decisions</span>. Black-box ML models won't cut it.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-300">
                  <p className="text-2xl font-black text-red-600 mb-4">⚠️ High-Stakes Domains:</p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-red-600">•</span> <span className="font-black">Healthcare:</span> Doctors need to understand diagnoses
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-red-600">•</span> <span className="font-black">Legal:</span> Sentencing must be explainable
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-red-600">•</span> <span className="font-black">Finance:</span> Loan rejections need reasons (law requirement)
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-red-600">•</span> <span className="font-black">Hiring:</span> Anti-discrimination laws require transparency
                    </p>
                  </div>
                </div>

                <div className="bg-green-50 rounded-2xl p-8 border-2 border-green-300">
                  <p className="text-2xl font-black text-green-600 mb-4">✅ Better Alternatives:</p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-green-600">→</span> Decision trees (fully interpretable)
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-green-600">→</span> Linear/Logistic regression (coefficient = importance)
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-green-600">→</span> Rule-based systems (explicit if-then logic)
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-green-600">→</span> Or add interpretability tools (SHAP, LIME) but accept limitations
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border-l-8 border-blue-500 rounded-r-2xl p-8">
                <p className="text-xl text-gray-700 font-medium">
                  <span className="font-black text-blue-600">GDPR & Regulations:</span> In EU, users have "right to explanation" for automated decisions. A neural network saying "trust me" won't work!
                </p>
              </div>
            </div>
          </div>

          {/* Other Critical Scenarios */}
          <div className="mb-16">
            <div className="bg-white rounded-3xl p-10 shadow-2xl">
              <h3 className="text-5xl font-black text-purple-600 mb-8 text-center">
                Other Red Flags 🚩
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                {/* High Cost of Errors */}
                <div className="bg-purple-50 rounded-2xl p-8">
                  <h4 className="text-3xl font-black text-purple-600 mb-4">High Cost of Errors</h4>
                  <p className="text-lg text-gray-700 leading-relaxed mb-4 font-medium">
                    Life-critical systems where mistakes are catastrophic
                  </p>
                  <div className="space-y-2">
                    <p className="text-base text-gray-700 font-medium">• Medical devices (pacemakers, ventilators)</p>
                    <p className="text-base text-gray-700 font-medium">• Aviation autopilot systems</p>
                    <p className="text-base text-gray-700 font-medium">• Nuclear power plant controls</p>
                  </div>
                  <p className="text-sm text-purple-600 font-black mt-4">→ Use formal verification, not ML!</p>
                </div>

                {/* Data Too Noisy */}
                <div className="bg-pink-50 rounded-2xl p-8">
                  <h4 className="text-3xl font-black text-pink-600 mb-4">Data Too Noisy</h4>
                  <p className="text-lg text-gray-700 leading-relaxed mb-4 font-medium">
                    Signal-to-noise ratio too low
                  </p>
                  <div className="space-y-2">
                    <p className="text-base text-gray-700 font-medium">• Data has too many random fluctuations</p>
                    <p className="text-base text-gray-700 font-medium">• No clear patterns to learn from</p>
                    <p className="text-base text-gray-700 font-medium">• Model overfits to noise</p>
                  </div>
                  <p className="text-sm text-pink-600 font-black mt-4">→ Fix data collection first!</p>
                </div>

                {/* Problem Changes Frequently */}
                <div className="bg-cyan-50 rounded-2xl p-8">
                  <h4 className="text-3xl font-black text-cyan-600 mb-4">Problem Changes Frequently</h4>
                  <p className="text-lg text-gray-700 leading-relaxed mb-4 font-medium">
                    Rules update weekly or daily
                  </p>
                  <div className="space-y-2">
                    <p className="text-base text-gray-700 font-medium">• ML retraining overhead too high</p>
                    <p className="text-base text-gray-700 font-medium">• Traditional code more maintainable</p>
                    <p className="text-base text-gray-700 font-medium">• Easier to update rules than retrain</p>
                  </div>
                  <p className="text-sm text-cyan-600 font-black mt-4">→ Hard-code it!</p>
                </div>

                {/* ROI Doesn't Make Sense */}
                <div className="bg-amber-50 rounded-2xl p-8">
                  <h4 className="text-3xl font-black text-amber-600 mb-4">ROI Doesn't Make Sense</h4>
                  <p className="text-lg text-gray-700 leading-relaxed mb-4 font-medium">
                    Cost &gt; benefit
                  </p>
                  <div className="space-y-2">
                    <p className="text-base text-gray-700 font-medium">• ML projects: $50K - $500K+ (data, compute, talent)</p>
                    <p className="text-base text-gray-700 font-medium">• Takes months to develop</p>
                    <p className="text-base text-gray-700 font-medium">• Simple baseline "good enough"</p>
                  </div>
                  <p className="text-sm text-amber-600 font-black mt-4">→ Do cost-benefit analysis!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Decision Framework */}
          <div className="mb-16">
            <div className="bg-linear-to-br from-indigo-100 via-purple-100 to-pink-100 rounded-3xl p-12 shadow-2xl border-4 border-indigo-300">
              <h3 className="text-5xl font-black text-gray-900 mb-8 text-center">
                🎯 Decision Framework
              </h3>
              <p className="text-2xl text-gray-700 leading-relaxed mb-10 font-medium text-center">
                Always start with the <span className="font-black text-indigo-600">simplest solution</span> that works!
              </p>

              <div className="bg-white rounded-2xl p-10 mb-8">
                <p className="text-3xl font-black text-gray-900 mb-6">The Hierarchy (Start at 1):</p>
                <div className="space-y-4">
                  <div className="flex items-center bg-gray-50 rounded-xl p-6">
                    <span className="text-4xl font-black text-gray-900 mr-6">1.</span>
                    <div>
                      <p className="text-2xl font-black text-gray-900">Hard-coded rules</p>
                      <p className="text-lg text-gray-600">If logic is simple and clear</p>
                    </div>
                  </div>
                  <div className="flex items-center bg-gray-50 rounded-xl p-6">
                    <span className="text-4xl font-black text-gray-900 mr-6">2.</span>
                    <div>
                      <p className="text-2xl font-black text-gray-900">Statistical heuristics</p>
                      <p className="text-lg text-gray-600">Mean, median, percentiles</p>
                    </div>
                  </div>
                  <div className="flex items-center bg-indigo-50 rounded-xl p-6">
                    <span className="text-4xl font-black text-indigo-600 mr-6">3.</span>
                    <div>
                      <p className="text-2xl font-black text-indigo-600">Simple ML</p>
                      <p className="text-lg text-gray-600">Linear/Logistic Regression</p>
                    </div>
                  </div>
                  <div className="flex items-center bg-purple-50 rounded-xl p-6">
                    <span className="text-4xl font-black text-purple-600 mr-6">4.</span>
                    <div>
                      <p className="text-2xl font-black text-purple-600">Complex ML</p>
                      <p className="text-lg text-gray-600">Random Forest, XGBoost</p>
                    </div>
                  </div>
                  <div className="flex items-center bg-pink-50 rounded-xl p-6">
                    <span className="text-4xl font-black text-pink-600 mr-6">5.</span>
                    <div>
                      <p className="text-2xl font-black text-pink-600">Deep Learning</p>
                      <p className="text-lg text-gray-600">Only if 100K+ samples</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-linear-to-r from-yellow-400 to-orange-400 rounded-2xl p-8">
                <p className="text-2xl font-black text-white text-center leading-relaxed">
                  Only increase complexity when clearly justified by performance gains!
                </p>
              </div>
            </div>
          </div>

          {/* Questions to Ask */}
          <div>
            <div className="bg-white rounded-3xl p-10 shadow-2xl border-4 border-green-300">
              <h3 className="text-5xl font-black text-green-600 mb-8">
                ✅ Questions Before Using ML
              </h3>
              <div className="space-y-6">
                <div className="bg-green-50 rounded-2xl p-6">
                  <p className="text-xl font-black text-gray-900 mb-2">1. Do I have enough quality data?</p>
                  <p className="text-lg text-gray-600">(1000+ samples minimum, representative of real-world)</p>
                </div>
                <div className="bg-green-50 rounded-2xl p-6">
                  <p className="text-xl font-black text-gray-900 mb-2">2. Do I have labels?</p>
                  <p className="text-lg text-gray-600">(If no → unsupervised learning or get labels first)</p>
                </div>
                <div className="bg-green-50 rounded-2xl p-6">
                  <p className="text-xl font-black text-gray-900 mb-2">3. Is the problem actually predictable?</p>
                  <p className="text-lg text-gray-600">(From available features, or is it pure randomness?)</p>
                </div>
                <div className="bg-green-50 rounded-2xl p-6">
                  <p className="text-xl font-black text-gray-900 mb-2">4. Can I deploy and maintain this?</p>
                  <p className="text-lg text-gray-600">(Infrastructure, retraining, monitoring costs)</p>
                </div>
                <div className="bg-green-50 rounded-2xl p-6">
                  <p className="text-xl font-black text-gray-900 mb-2">5. What's the cost of being wrong?</p>
                  <p className="text-lg text-gray-600">(High-stakes? Need interpretability?)</p>
                </div>
                <div className="bg-green-50 rounded-2xl p-6">
                  <p className="text-xl font-black text-gray-900 mb-2">6. What's my baseline to beat?</p>
                  <p className="text-lg text-gray-600">(Simple heuristic, business rule, current system)</p>
                </div>
                <div className="bg-green-50 rounded-2xl p-6">
                  <p className="text-xl font-black text-gray-900 mb-2">7. Does ROI make sense?</p>
                  <p className="text-lg text-gray-600">(Is improvement worth $50K-$500K investment?)</p>
                </div>
              </div>

              <div className="mt-8 bg-linear-to-r from-green-400 to-emerald-400 rounded-2xl p-8">
                <p className="text-2xl font-black text-white text-center">
                  If you answered "no" to any of these → reconsider ML!
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* BIAS & VARIANCE - THE FUNDAMENTAL TRADE-OFF */}
      <section className="max-w-7xl mx-auto px-6 py-24 bg-linear-to-br from-rose-50 via-pink-50 to-purple-50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.div
              className="inline-block p-10 rounded-3xl bg-linear-to-br from-rose-500 via-pink-500 to-purple-500 mb-10 shadow-2xl"
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <span className="text-8xl">⚖️</span>
            </motion.div>
            <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mb-8 leading-tight">
              Bias & Variance
            </h2>
            <p className="text-3xl text-gray-700 leading-relaxed font-semibold max-w-5xl mx-auto">
              The most important trade-off in all of machine learning!
            </p>
          </div>

          {/* What is Bias? */}
          <div className="mb-20">
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              What is Bias? 🎯
            </h3>
            <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
              <span className="font-black text-rose-600">Bias</span> is the
              error from overly simplistic assumptions in the model. A high-bias
              model is <span className="font-black">too simple</span> to capture
              the true patterns in the data.
            </p>

            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-rose-600 mb-6">
                Think of it Like This:
              </h4>
              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                You're trying to draw a portrait, but you only have{" "}
                <span className="font-black">2 colors</span> and{" "}
                <span className="font-black">straight lines</span>. No matter
                how hard you try, your drawing will never look like the real
                person—you're{" "}
                <span className="font-black text-rose-600">
                  too constrained
                </span>
                !
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-rose-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-rose-600 mb-4">
                    High Bias Example:
                  </h5>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium mb-4">
                    Fitting a <span className="font-black">straight line</span>{" "}
                    through clearly curved data
                  </p>
                  <div className="bg-white rounded-xl p-6 font-mono text-lg text-gray-700">
                    <p className="mb-2">Data points: 🔵🔵🔵 (curved pattern)</p>
                    <p>Your model: ─────── (straight line)</p>
                    <p className="mt-4 text-rose-600 font-bold">
                      Result: Misses the curve completely!
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-gray-600 mb-4">
                    Symptoms:
                  </h5>
                  <div className="space-y-3">
                    <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-3xl text-rose-600">
                        ✗
                      </span>{" "}
                      Poor performance on training data
                    </p>
                    <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-3xl text-rose-600">
                        ✗
                      </span>{" "}
                      Poor performance on test data
                    </p>
                    <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-3xl text-rose-600">
                        ✗
                      </span>{" "}
                      Model is <span className="font-black">underfitting</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* What is Variance? */}
          <div className="mb-20">
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              What is Variance? 📊
            </h3>
            <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
              <span className="font-black text-purple-600">Variance</span> is
              the error from being too sensitive to small fluctuations in the
              training data. A high-variance model is{" "}
              <span className="font-black">too complex</span> and memorizes
              noise instead of learning patterns.
            </p>

            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-purple-600 mb-6">
                Think of it Like This:
              </h4>
              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                You're trying to memorize{" "}
                <span className="font-black">every single detail</span> of a
                practice test, including typos and page numbers. You ace the
                practice test but fail the real exam because you memorized
                specifics instead of understanding concepts!
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-purple-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-purple-600 mb-4">
                    High Variance Example:
                  </h5>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium mb-4">
                    Fitting a{" "}
                    <span className="font-black">wiggly polynomial</span>{" "}
                    through every single data point
                  </p>
                  <div className="bg-white rounded-xl p-6 font-mono text-lg text-gray-700">
                    <p className="mb-2">
                      Data points: 🔵🔵🔵 (with some noise)
                    </p>
                    <p>Your model: ∿∿∿∿∿∿ (wiggly line)</p>
                    <p className="mt-4 text-purple-600 font-bold">
                      Result: Fits training perfectly, fails on new data!
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-gray-600 mb-4">
                    Symptoms:
                  </h5>
                  <div className="space-y-3">
                    <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-3xl text-purple-600">
                        ✗
                      </span>{" "}
                      Excellent performance on training data
                    </p>
                    <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-3xl text-purple-600">
                        ✗
                      </span>{" "}
                      Poor performance on test data
                    </p>
                    <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-3xl text-purple-600">
                        ✗
                      </span>{" "}
                      Model is <span className="font-black">overfitting</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The Trade-Off */}
          <div className="mb-20">
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              The Bias-Variance Trade-Off ⚖️
            </h3>
            <p className="text-3xl text-gray-700 leading-relaxed mb-10 font-medium">
              Here's the cruel reality:{" "}
              <span className="font-black text-red-600">
                You can't minimize both at the same time!
              </span>{" "}
              As you decrease one, the other increases.
            </p>

            <div className="bg-linear-to-br from-yellow-50 to-orange-50 rounded-3xl p-12 shadow-2xl mb-10">
              <h4 className="text-4xl font-black text-gray-900 mb-8">
                The Spectrum:
              </h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-8 border-4 border-rose-300">
                  <div className="text-5xl mb-4">📏</div>
                  <h5 className="text-3xl font-black text-rose-600 mb-4">
                    Too Simple
                  </h5>
                  <p className="text-xl text-gray-700 font-medium mb-3">
                    High Bias, Low Variance
                  </p>
                  <p className="text-lg text-gray-600">
                    Underfitting - misses important patterns
                  </p>
                  <p className="text-lg font-black text-rose-600 mt-4">
                    Example: Linear model for complex data
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 border-4 border-green-300">
                  <div className="text-5xl mb-4">🎯</div>
                  <h5 className="text-3xl font-black text-green-600 mb-4">
                    Just Right
                  </h5>
                  <p className="text-xl text-gray-700 font-medium mb-3">
                    Balanced Bias & Variance
                  </p>
                  <p className="text-lg text-gray-600">
                    Captures patterns, generalizes well
                  </p>
                  <p className="text-lg font-black text-green-600 mt-4">
                    Example: Properly tuned Random Forest
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 border-4 border-purple-300">
                  <div className="text-5xl mb-4">🌀</div>
                  <h5 className="text-3xl font-black text-purple-600 mb-4">
                    Too Complex
                  </h5>
                  <p className="text-xl text-gray-700 font-medium mb-3">
                    Low Bias, High Variance
                  </p>
                  <p className="text-lg text-gray-600">
                    Overfitting - memorizes noise
                  </p>
                  <p className="text-lg font-black text-purple-600 mt-4">
                    Example: Deep network on small data
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-xl">
              <h4 className="text-4xl font-black text-indigo-600 mb-6">
                📐 The Mathematical Truth:
              </h4>
              <p className="text-3xl text-gray-700 leading-relaxed mb-6 font-medium">
                <span className="font-black">
                  Total Error = Bias² + Variance + Irreducible Error
                </span>
              </p>
              <div className="ml-10 space-y-4">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-3xl text-indigo-600">•</span>{" "}
                  <span className="font-black">Bias²:</span> Error from wrong
                  assumptions (model too simple)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-3xl text-indigo-600">•</span>{" "}
                  <span className="font-black">Variance:</span> Error from
                  sensitivity to training data (model too complex)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-3xl text-indigo-600">•</span>{" "}
                  <span className="font-black">Irreducible Error:</span> Noise
                  in the data itself (can't be removed)
                </p>
              </div>
            </div>
          </div>

          {/* Systemic Bias */}
          <div className="mb-20">
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              Systemic Bias: The Real-World Problem 🚨
            </h3>
            <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
              <span className="font-black text-red-600">Warning:</span> There's
              another kind of bias—
              <span className="font-black text-red-600">systemic bias</span> in
              your data. This is NOT about model complexity; it's about{" "}
              <span className="font-black">unfair patterns</span> in your
              training data!
            </p>

            <div className="bg-red-50 border-4 border-red-300 rounded-3xl p-10 mb-10">
              <h4 className="text-4xl font-black text-red-600 mb-6">
                What is Systemic Bias?
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-6 font-medium">
                When your training data reflects{" "}
                <span className="font-black">
                  historical discrimination, social inequalities, or collection
                  biases
                </span>
                , your model learns and amplifies these unfair patterns.
              </p>

              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-red-600 mb-4">
                    Example 1: Hiring Algorithm
                  </h5>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium mb-3">
                    <span className="font-black">Training Data:</span>{" "}
                    Historical hiring decisions from a company
                  </p>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium mb-3">
                    <span className="font-black">Problem:</span> Company
                    historically hired mostly men for tech roles
                  </p>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium mb-3">
                    <span className="font-black text-red-600">Result:</span>{" "}
                    Model learns gender bias, unfairly rejects qualified women
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-red-600 mb-4">
                    Example 2: Loan Approval
                  </h5>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium mb-3">
                    <span className="font-black">Training Data:</span> Past loan
                    approvals and defaults
                  </p>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium mb-3">
                    <span className="font-black">Problem:</span> Historical
                    discrimination led to fewer loans in certain neighborhoods
                  </p>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium mb-3">
                    <span className="font-black text-red-600">Result:</span>{" "}
                    Model perpetuates geographic/racial bias in lending
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-red-600 mb-4">
                    Example 3: Face Recognition
                  </h5>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium mb-3">
                    <span className="font-black">Training Data:</span> Mostly
                    photos of light-skinned faces
                  </p>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium mb-3">
                    <span className="font-black">Problem:</span>{" "}
                    Underrepresentation of darker skin tones
                  </p>
                  <p className="text-xl text-gray-700 leading-relaxed font-medium mb-3">
                    <span className="font-black text-red-600">Result:</span>{" "}
                    Model performs poorly on dark-skinned faces, causing real
                    harm
                  </p>
                </div>
              </div>
            </div>

            {/* 5 Types of Systemic Bias */}
            <div className="bg-linear-to-br from-purple-50 via-pink-50 to-red-50 rounded-3xl p-12 mb-10 border-4 border-purple-300">
              <h4 className="text-5xl font-black text-gray-900 mb-8 text-center">
                🔍 The 5 Types of Systemic Bias
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-10 font-medium text-center max-w-5xl mx-auto">
                Bias can creep into ML systems at{" "}
                <span className="font-black text-purple-600">
                  multiple stages
                </span>
                . Understanding these five types helps you identify and address
                them systematically.
              </p>

              {/* Type 1: Data Bias */}
              <div className="bg-white rounded-3xl p-10 mb-8 shadow-xl">
                <div className="flex items-center mb-6">
                  <div className="text-6xl mr-6">📊</div>
                  <h5 className="text-4xl font-black text-purple-600">
                    1. Data Bias
                  </h5>
                </div>

                <p className="text-2xl font-black text-gray-900 mb-4">
                  What it is:
                </p>
                <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                  Your training data{" "}
                  <span className="font-black text-purple-600">
                    doesn't represent real-world diversity
                  </span>
                  . Some groups are overrepresented, others underrepresented or
                  missing entirely.
                </p>

                <div className="bg-purple-50 rounded-2xl p-8 mb-6">
                  <p className="text-2xl font-black text-purple-600 mb-4">
                    💥 Impact:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-purple-600">
                        →
                      </span>{" "}
                      Models fail catastrophically on underrepresented groups
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-purple-600">
                        →
                      </span>{" "}
                      Poor performance for minorities and edge cases
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-purple-600">
                        →
                      </span>{" "}
                      Unequal service quality across demographics
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-purple-600">
                        →
                      </span>{" "}
                      Reinforces existing societal inequalities
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 mb-6">
                  <p className="text-xl font-black text-gray-900 mb-4">
                    Real Examples:
                  </p>
                  <div className="space-y-4">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Face Recognition:</span>{" "}
                      Trained mostly on light-skinned faces → 34% error rate on
                      dark-skinned women vs 0.8% on light-skinned men (MIT
                      study)
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Voice Assistants:</span>{" "}
                      Trained on standard American accents → struggles with
                      regional dialects, non-native speakers
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Medical AI:</span> Trained
                      predominantly on data from Western populations →
                      misdiagnoses in other ethnic groups
                    </p>
                  </div>
                </div>

                <div className="bg-green-50 border-l-8 border-green-500 rounded-r-2xl p-8">
                  <p className="text-2xl font-black text-green-600 mb-4">
                    ✅ How to Address:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Collect diverse, representative datasets
                      </span>{" "}
                      across all demographics
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Audit dataset composition
                      </span>{" "}
                      by age, gender, race, geography, etc.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">Use data augmentation</span>{" "}
                      to artificially increase underrepresented groups
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Measure performance separately
                      </span>{" "}
                      across all subgroups
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Partner with diverse communities
                      </span>{" "}
                      for data collection
                    </p>
                  </div>
                </div>
              </div>

              {/* Type 2: Label Bias */}
              <div className="bg-white rounded-3xl p-10 mb-8 shadow-xl">
                <div className="flex items-center mb-6">
                  <div className="text-6xl mr-6">🏷️</div>
                  <h5 className="text-4xl font-black text-pink-600">
                    2. Label Bias
                  </h5>
                </div>

                <p className="text-2xl font-black text-gray-900 mb-4">
                  What it is:
                </p>
                <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                  Human annotators{" "}
                  <span className="font-black text-pink-600">
                    label data with prejudice
                  </span>
                  . Their subjective biases, stereotypes, and unconscious
                  assumptions get baked into the "ground truth."
                </p>

                <div className="bg-pink-50 rounded-2xl p-8 mb-6">
                  <p className="text-2xl font-black text-pink-600 mb-4">
                    💥 Impact:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-pink-600">
                        →
                      </span>{" "}
                      Subjective human biases become "objective" training labels
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-pink-600">
                        →
                      </span>{" "}
                      Model learns and amplifies human prejudices
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-pink-600">
                        →
                      </span>{" "}
                      Perpetuates stereotypes at scale
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-pink-600">
                        →
                      </span>{" "}
                      Creates self-fulfilling prophecies
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 mb-6">
                  <p className="text-xl font-black text-gray-900 mb-4">
                    Real Examples:
                  </p>
                  <div className="space-y-4">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Resume Screening:</span>{" "}
                      Annotators unconsciously rate identical resumes
                      differently based on names suggesting gender/ethnicity
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Recidivism Prediction:</span>{" "}
                      Judges' biased bail/sentencing decisions become training
                      labels → COMPAS algorithm perpetuates racial bias
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Content Moderation:</span>{" "}
                      Annotators apply different standards to posts from
                      different demographics
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Medical Diagnosis:</span>{" "}
                      Doctors' diagnostic patterns reflect biases (e.g.,
                      underdiagnosing pain in certain groups)
                    </p>
                  </div>
                </div>

                <div className="bg-green-50 border-l-8 border-green-500 rounded-r-2xl p-8">
                  <p className="text-2xl font-black text-green-600 mb-4">
                    ✅ How to Address:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Use multiple diverse annotators
                      </span>{" "}
                      per data point (3-5 minimum)
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Measure inter-annotator agreement
                      </span>{" "}
                      to identify subjective decisions
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Blind sensitive attributes
                      </span>{" "}
                      during annotation (names, photos, demographics)
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">Use structured rubrics</span>{" "}
                      to reduce subjectivity
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">Regularly audit</span>{" "}
                      annotator decisions for systematic patterns
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">Train annotators</span> on
                      bias awareness
                    </p>
                  </div>
                </div>
              </div>

              {/* Type 3: Selection Bias */}
              <div className="bg-white rounded-3xl p-10 mb-8 shadow-xl">
                <div className="flex items-center mb-6">
                  <div className="text-6xl mr-6">🎯</div>
                  <h5 className="text-4xl font-black text-blue-600">
                    3. Selection Bias
                  </h5>
                </div>

                <p className="text-2xl font-black text-gray-900 mb-4">
                  What it is:
                </p>
                <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                  <span className="font-black text-blue-600">
                    How you choose data samples
                  </span>{" "}
                  systematically favors one category over another. Your training
                  set doesn't match the real-world distribution you'll deploy
                  to.
                </p>

                <div className="bg-blue-50 rounded-2xl p-8 mb-6">
                  <p className="text-2xl font-black text-blue-600 mb-4">
                    💥 Impact:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-blue-600">
                        →
                      </span>{" "}
                      Model doesn't generalize to real-world distribution
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-blue-600">
                        →
                      </span>{" "}
                      Overfits to specific, non-representative populations
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-blue-600">
                        →
                      </span>{" "}
                      Fails catastrophically when deployed broadly
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-blue-600">
                        →
                      </span>{" "}
                      Creates false confidence from high training accuracy
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 mb-6">
                  <p className="text-xl font-black text-gray-900 mb-4">
                    Real Examples:
                  </p>
                  <div className="space-y-4">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Medical Studies:</span>{" "}
                      Testing only on volunteer participants (healthier,
                      wealthier, more educated than average) → drug doesn't work
                      on general population
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">E-commerce Churn:</span>{" "}
                      Training only on users who completed purchase → ignores
                      abandoned carts, can't predict actual churn
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">
                        Credit Scoring (Survival Bias):
                      </span>{" "}
                      Only using data from people who got loans → can't learn
                      from rejected applicants who would have succeeded
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Survey Data:</span> Online
                      surveys oversample young, tech-savvy respondents
                    </p>
                  </div>
                </div>

                <div className="bg-green-50 border-l-8 border-green-500 rounded-r-2xl p-8">
                  <p className="text-2xl font-black text-green-600 mb-4">
                    ✅ How to Address:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">Use random sampling</span>{" "}
                      whenever possible
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Document selection criteria
                      </span>{" "}
                      explicitly and transparently
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Compare sample distribution
                      </span>{" "}
                      to target population
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Use stratified sampling
                      </span>{" "}
                      to ensure representation
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">Apply sampling weights</span>{" "}
                      in model training to correct imbalances
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Test on truly held-out populations
                      </span>{" "}
                      that match deployment
                    </p>
                  </div>
                </div>
              </div>

              {/* Type 4: Algorithmic Bias */}
              <div className="bg-white rounded-3xl p-10 mb-8 shadow-xl">
                <div className="flex items-center mb-6">
                  <div className="text-6xl mr-6">⚙️</div>
                  <h5 className="text-4xl font-black text-orange-600">
                    4. Algorithmic Bias
                  </h5>
                </div>

                <p className="text-2xl font-black text-gray-900 mb-4">
                  What it is:
                </p>
                <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                  The{" "}
                  <span className="font-black text-orange-600">
                    algorithm itself amplifies
                  </span>{" "}
                  existing biases. Even with perfect data, the optimization
                  objective, model architecture, or deployment creates feedback
                  loops that worsen bias over time.
                </p>

                <div className="bg-orange-50 rounded-2xl p-8 mb-6">
                  <p className="text-2xl font-black text-orange-600 mb-4">
                    💥 Impact:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-orange-600">
                        →
                      </span>{" "}
                      Creates self-reinforcing feedback loops
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-orange-600">
                        →
                      </span>{" "}
                      Small initial biases become massive disparities
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-orange-600">
                        →
                      </span>{" "}
                      Bias compounds exponentially over time
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-orange-600">
                        →
                      </span>{" "}
                      System becomes increasingly unfair even if it started fair
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 mb-6">
                  <p className="text-xl font-black text-gray-900 mb-4">
                    Real Examples:
                  </p>
                  <div className="space-y-4">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">
                        YouTube Recommendations:
                      </span>{" "}
                      Slightly biased initial recs → user watches → more biased
                      recommendations → cycle intensifies → filter bubble
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Predictive Policing:</span>{" "}
                      More police in area A → more arrests in A → model predicts
                      more crime in A → even more police → cycle continues
                      (actual crime unchanged!)
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Hiring Algorithms:</span>{" "}
                      Optimizes for "success" defined by past hires →
                      perpetuates existing demographics → reduces diversity
                      further
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Search Rankings:</span>{" "}
                      Popular results get more clicks → become more popular →
                      new/diverse content never surfaces
                    </p>
                  </div>
                </div>

                <div className="bg-green-50 border-l-8 border-green-500 rounded-r-2xl p-8">
                  <p className="text-2xl font-black text-green-600 mb-4">
                    ✅ How to Address:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Use fairness-aware algorithms
                      </span>{" "}
                      with explicit fairness constraints
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Apply disparate impact testing
                      </span>{" "}
                      before and after deployment
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Implement fairness regularization
                      </span>{" "}
                      in loss function
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">Monitor feedback loops</span>{" "}
                      continuously in production
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Use adversarial debiasing
                      </span>{" "}
                      techniques
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Add exploration/randomization
                      </span>{" "}
                      to break feedback cycles
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Retrain with intervention
                      </span>{" "}
                      to counteract drift
                    </p>
                  </div>
                </div>
              </div>

              {/* Type 5: Measurement Bias */}
              <div className="bg-white rounded-3xl p-10 shadow-xl">
                <div className="flex items-center mb-6">
                  <div className="text-6xl mr-6">📏</div>
                  <h5 className="text-4xl font-black text-teal-600">
                    5. Measurement Bias
                  </h5>
                </div>

                <p className="text-2xl font-black text-gray-900 mb-4">
                  What it is:
                </p>
                <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                  Your{" "}
                  <span className="font-black text-teal-600">
                    input measurement tools
                  </span>{" "}
                  (sensors, surveys, instruments) capture uneven quality data
                  across different groups. The raw data itself is systematically
                  less accurate for some populations.
                </p>

                <div className="bg-teal-50 rounded-2xl p-8 mb-6">
                  <p className="text-2xl font-black text-teal-600 mb-4">
                    💥 Impact:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-teal-600">
                        →
                      </span>{" "}
                      Systematic measurement errors for certain groups
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-teal-600">
                        →
                      </span>{" "}
                      Model accuracy varies across demographics (through no
                      fault of algorithm)
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-teal-600">
                        →
                      </span>{" "}
                      Hidden disparities that are hard to detect
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-teal-600">
                        →
                      </span>{" "}
                      Real-world harm from unreliable predictions
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 mb-6">
                  <p className="text-xl font-black text-gray-900 mb-4">
                    Real Examples:
                  </p>
                  <div className="space-y-4">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Pulse Oximeters:</span> Less
                      accurate on darker skin → medical AI makes worse
                      predictions for Black patients → delayed COVID treatment
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Smartphone GPS:</span> Lower
                      accuracy in poor neighborhoods (fewer cell towers) →
                      location-based services worse quality
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Survey Questions:</span>{" "}
                      Culturally biased wording → invalid/unreliable responses
                      from some groups → model trained on noise
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Camera Sensors:</span>{" "}
                      Optimized for certain skin tones → photo quality varies →
                      image recognition models less accurate
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="text-2xl mr-2">🎯</span>{" "}
                      <span className="font-black">Voice Recognition:</span>{" "}
                      Microphones optimized for certain frequency ranges → bias
                      against women and children
                    </p>
                  </div>
                </div>

                <div className="bg-green-50 border-l-8 border-green-500 rounded-r-2xl p-8">
                  <p className="text-2xl font-black text-green-600 mb-4">
                    ✅ How to Address:
                  </p>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">Calibrate sensors</span>{" "}
                      across diverse conditions and populations
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Validate measurement tools
                      </span>{" "}
                      on all target demographics
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Use multiple complementary methods
                      </span>{" "}
                      to cross-check measurements
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Document measurement limitations
                      </span>{" "}
                      and known errors
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Adjust for known disparities
                      </span>{" "}
                      in measurement accuracy
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Include measurement confidence
                      </span>{" "}
                      as model input
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-xl text-green-600">
                        •
                      </span>{" "}
                      <span className="font-black">
                        Partner with domain experts
                      </span>{" "}
                      from affected communities
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-linear-to-br from-blue-50 to-cyan-50 rounded-3xl p-10">
              <h4 className="text-4xl font-black text-blue-600 mb-6">
                How to Combat Systemic Bias:
              </h4>
              <div className="space-y-4">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">1.</span>{" "}
                  <span className="font-black">Diverse Training Data:</span>{" "}
                  Ensure representation across demographics
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">2.</span>{" "}
                  <span className="font-black">Audit Your Data:</span> Analyze
                  for historical discrimination patterns
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">3.</span>{" "}
                  <span className="font-black">Fairness Metrics:</span> Measure
                  performance across subgroups
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">4.</span>{" "}
                  <span className="font-black">Remove Sensitive Features:</span>{" "}
                  (Carefully! Proxies can still exist)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">5.</span>{" "}
                  <span className="font-black">Regular Monitoring:</span> Track
                  model decisions for bias over time
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">6.</span>{" "}
                  <span className="font-black">Diverse Teams:</span> People from
                  different backgrounds catch different biases
                </p>
              </div>
            </div>
          </div>

          {/* Why It Matters */}
          <div>
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              Why Does This Matter? 💡
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl p-10 shadow-xl">
                <h4 className="text-4xl font-black text-purple-600 mb-6">
                  For Model Performance:
                </h4>
                <div className="space-y-4">
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      •
                    </span>{" "}
                    Understanding bias-variance helps you diagnose problems
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      •
                    </span>{" "}
                    Guides your choice of model complexity
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      •
                    </span>{" "}
                    Helps you tune hyperparameters effectively
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-purple-600">
                      •
                    </span>{" "}
                    Explains why more data or more complexity doesn't always
                    help
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-3xl p-10 shadow-xl">
                <h4 className="text-4xl font-black text-red-600 mb-6">
                  For Ethics & Fairness:
                </h4>
                <div className="space-y-4">
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-red-600">•</span>{" "}
                    Systemic bias causes real harm to real people
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-red-600">•</span>{" "}
                    ML models can perpetuate and amplify discrimination
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-red-600">•</span>{" "}
                    Legal and regulatory consequences
                  </p>
                  <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                    <span className="font-black text-3xl text-red-600">•</span>{" "}
                    Responsibility to build fair, equitable systems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* PART 3: THE ML PIPELINE */}
      <section className="max-w-7xl mx-auto px-6 py-24 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-20">
            <motion.div
              className={`inline-block p-10 rounded-3xl bg-linear-to-br ${module.color} mb-10 shadow-2xl`}
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <span className="text-8xl">🔄</span>
            </motion.div>
            <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mb-8 leading-tight">
              Part 3: The ML Pipeline
            </h2>
            <p className="text-3xl text-gray-700 leading-relaxed font-semibold max-w-5xl mx-auto">
              From Raw Data to Production: The Complete Journey
            </p>
          </div>

          {/* Introduction */}
          <div className="mb-20">
            <h3 className="text-5xl font-black text-gray-900 mb-10">
              What is the ML Pipeline? 🛠️
            </h3>
            <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
              The ML Pipeline is the{" "}
              <span className="font-black text-purple-600">
                end-to-end process
              </span>{" "}
              of building, deploying, and maintaining a machine learning model
              in production. It's not just about training a model—it's about
              creating a{" "}
              <span className="font-black text-blue-600">complete system</span>{" "}
              that delivers value.
            </p>
            <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
              Think of it like{" "}
              <span className="font-black text-orange-600">
                building a car factory
              </span>
              :
            </p>
            <div className="ml-10 space-y-6 mb-10">
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                <span className="font-black text-4xl text-purple-600">•</span>{" "}
                You don't just design the car (the model)
              </p>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                <span className="font-black text-4xl text-purple-600">•</span>{" "}
                You need to source raw materials (data collection)
              </p>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                <span className="font-black text-4xl text-purple-600">•</span>{" "}
                Quality control the materials (data cleaning)
              </p>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                <span className="font-black text-4xl text-purple-600">•</span>{" "}
                Assembly line process (feature engineering & training)
              </p>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                <span className="font-black text-4xl text-purple-600">•</span>{" "}
                Quality testing (model evaluation)
              </p>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                <span className="font-black text-4xl text-purple-600">•</span>{" "}
                Ship to customers (deployment)
              </p>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                <span className="font-black text-4xl text-purple-600">•</span>{" "}
                Ongoing maintenance (monitoring & updates)
              </p>
            </div>
          </div>

          {/* Step 1: Data Collection */}
          <div className="mb-20">
            <div className="flex items-start mb-10">
              <div
                className={`text-8xl font-black bg-linear-to-r ${module.color} bg-clip-text text-transparent mr-6`}
              >
                1
              </div>
              <div className="flex-1">
                <h3 className="text-5xl font-black text-gray-900 mb-6">
                  Data Collection 📊
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                  Everything starts with{" "}
                  <span className="font-black text-blue-600">data</span>.
                  Without quality data, you can't build a quality model. Garbage
                  in, garbage out!
                </p>
              </div>
            </div>

            <div className="bg-linear-to-br from-blue-50 to-cyan-50 rounded-3xl p-10 mb-10">
              <h4 className="text-4xl font-black text-gray-900 mb-6">
                Where Does Data Come From?
              </h4>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">Databases:</span>{" "}
                  Customer transactions, user profiles, sales records
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">APIs:</span>{" "}
                  Real-time weather data, social media feeds, stock prices
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">
                    Web Scraping:
                  </span>{" "}
                  Public websites, product reviews, news articles
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">IoT Sensors:</span>{" "}
                  Temperature readings, GPS locations, machine metrics
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">Files:</span> CSV
                  exports, Excel spreadsheets, JSON logs
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-3xl p-10 mb-10 shadow-2xl">
              <h4 className="text-3xl font-black text-white mb-6">
                📝 Real Example: E-commerce Churn Prediction
              </h4>
              <div className="bg-gray-800 rounded-2xl p-8 font-mono">
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">import</span> pandas{" "}
                  <span className="text-blue-400">as</span> pd
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">from</span> sqlalchemy{" "}
                  <span className="text-blue-400">import</span> create_engine
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Connect to database
                </div>
                <div className="text-xl text-green-400 mb-2">
                  engine = create_engine(
                  <span className="text-yellow-400">
                    'postgresql://user:pass@localhost/sales'
                  </span>
                  )
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Load customer data
                </div>
                <div className="text-xl text-green-400 mb-2">
                  customers = pd.read_sql(
                  <span className="text-yellow-400">
                    'SELECT * FROM customers'
                  </span>
                  , engine)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  orders = pd.read_sql(
                  <span className="text-yellow-400">
                    'SELECT * FROM orders'
                  </span>
                  , engine)
                </div>
                <div className="text-xl text-green-400 mb-4">
                  support_tickets = pd.read_sql(
                  <span className="text-yellow-400">
                    'SELECT * FROM support'
                  </span>
                  , engine)
                </div>
                <div className="text-xl text-green-400">
                  <span className="text-blue-400">print</span>(
                  <span className="text-yellow-400">
                    f"Collected &#123;len(customers)&#125; customers,
                    &#123;len(orders)&#125; orders"
                  </span>
                  )
                </div>
              </div>
            </div>

            <div className="bg-orange-50 border-l-8 border-orange-500 rounded-r-2xl p-8">
              <h4 className="text-3xl font-black text-orange-600 mb-4">
                ⚠️ Key Consideration
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                Data quality matters more than quantity!{" "}
                <span className="font-black">
                  10,000 clean, relevant records
                </span>{" "}
                beat 1 million messy, irrelevant ones.
              </p>
            </div>
          </div>

          {/* Step 2: Data Cleaning */}
          <div className="mb-20">
            <div className="flex items-start mb-10">
              <div
                className={`text-8xl font-black bg-linear-to-r ${module.color} bg-clip-text text-transparent mr-6`}
              >
                2
              </div>
              <div className="flex-1">
                <h3 className="text-5xl font-black text-gray-900 mb-6">
                  Data Cleaning 🧹
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                  Real-world data is{" "}
                  <span className="font-black text-red-600">messy</span>!
                  Missing values, duplicates, outliers, inconsistencies—data
                  cleaning is often{" "}
                  <span className="font-black text-purple-600">
                    80% of the work
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="bg-linear-to-br from-red-50 to-pink-50 rounded-3xl p-10 mb-10">
              <h4 className="text-4xl font-black text-gray-900 mb-6">
                Common Data Issues
              </h4>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">
                    Missing Values:
                  </span>{" "}
                  NULL, empty strings, "N/A", "Unknown"
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">Duplicates:</span>{" "}
                  Same customer recorded multiple times
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">Outliers:</span> Age
                  = 250 years, negative prices
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">
                    Inconsistent Formats:
                  </span>{" "}
                  "USA", "US", "United States"
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">
                    Wrong Data Types:
                  </span>{" "}
                  Numbers stored as strings
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-3xl p-10 mb-10 shadow-2xl">
              <h4 className="text-3xl font-black text-white mb-6">
                📝 Cleaning Code Example
              </h4>
              <div className="bg-gray-800 rounded-2xl p-8 font-mono">
                <div className="text-xl text-gray-400 mb-4">
                  # Check for missing values
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">print</span>
                  (df.isnull().sum())
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Fill missing ages with median
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[<span className="text-yellow-400">'age'</span>].fillna(df[
                  <span className="text-yellow-400">'age'</span>].median(),
                  inplace=<span className="text-blue-400">True</span>)
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Remove duplicates
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df = df.drop_duplicates(subset=[
                  <span className="text-yellow-400">'customer_id'</span>])
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Remove outliers (age &gt; 100)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df = df[df[<span className="text-yellow-400">'age'</span>]
                  &lt;= <span className="text-purple-400">100</span>]
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Standardize country names
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[<span className="text-yellow-400">'country'</span>] = df[
                  <span className="text-yellow-400">'country'</span>
                  ].replace(&#123;'US': 'USA', 'U.S.': 'USA'&#125;)
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Convert to correct data types
                </div>
                <div className="text-xl text-green-400">
                  df[<span className="text-yellow-400">'price'</span>] =
                  pd.to_numeric(df[
                  <span className="text-yellow-400">'price'</span>], errors=
                  <span className="text-yellow-400">'coerce'</span>)
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: Exploratory Data Analysis */}
          <div className="mb-20">
            <div className="flex items-start mb-10">
              <div
                className={`text-8xl font-black bg-linear-to-r ${module.color} bg-clip-text text-transparent mr-6`}
              >
                3
              </div>
              <div className="flex-1">
                <h3 className="text-5xl font-black text-gray-900 mb-6">
                  Exploratory Data Analysis (EDA) 🔍
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                  Before building models, you need to{" "}
                  <span className="font-black text-green-600">
                    understand your data
                  </span>
                  . What patterns exist? What features are important? What
                  relationships can you discover?
                </p>
              </div>
            </div>

            <div className="bg-linear-to-br from-green-50 to-emerald-50 rounded-3xl p-10 mb-10">
              <h4 className="text-4xl font-black text-gray-900 mb-6">
                What to Look For
              </h4>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">
                    Distributions:
                  </span>{" "}
                  Are features normally distributed? Skewed?
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">
                    Correlations:
                  </span>{" "}
                  Which features are related to each other?
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">
                    Target Variable:
                  </span>{" "}
                  Is it balanced? 50-50 split or 99-1?
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">
                    Feature Relationships:
                  </span>{" "}
                  Does age affect churn? Does price matter?
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">
                    Visualizations:
                  </span>{" "}
                  Histograms, scatter plots, box plots
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-3xl p-10 shadow-2xl">
              <h4 className="text-3xl font-black text-white mb-6">
                📝 EDA Code Example
              </h4>
              <div className="bg-gray-800 rounded-2xl p-8 font-mono">
                <div className="text-xl text-gray-400 mb-4">
                  # Basic statistics
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">print</span>(df.describe())
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Check class balance
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">print</span>(df[
                  <span className="text-yellow-400">'churned'</span>
                  ].value_counts())
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-gray-400">
                    # Output: 0 (not churned): 7500, 1 (churned): 2500
                  </span>
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Correlation analysis
                </div>
                <div className="text-xl text-green-400 mb-2">
                  correlation = df.corr()[
                  <span className="text-yellow-400">'churned'</span>
                  ].sort_values(ascending=
                  <span className="text-blue-400">False</span>)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">print</span>(correlation)
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Visualize distributions
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">import</span>{" "}
                  matplotlib.pyplot <span className="text-blue-400">as</span>{" "}
                  plt
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[<span className="text-yellow-400">'age'</span>].hist(bins=
                  <span className="text-purple-400">50</span>)
                </div>
                <div className="text-xl text-green-400">plt.show()</div>
              </div>
            </div>

            {/* Deep Dive: Distributions */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-green-600 mb-8">
                📊 Understanding Distributions
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                The <span className="font-black">shape</span> of your data's
                distribution tells you how values are spread and what
                transformations might be needed.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-green-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-green-600 mb-4">
                    Normal Distribution
                  </h5>
                  <p className="text-lg text-gray-700 mb-3">
                    Bell-shaped, symmetric
                  </p>
                  <p className="text-base text-gray-600">
                    Most values near mean, few outliers
                  </p>
                  <p className="text-lg font-black text-green-600 mt-3">
                    Example: Heights, test scores
                  </p>
                </div>
                <div className="bg-yellow-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-yellow-600 mb-4">
                    Skewed Distribution
                  </h5>
                  <p className="text-lg text-gray-700 mb-3">
                    Lopsided, tail on one side
                  </p>
                  <p className="text-base text-gray-600">
                    Mean pulled toward tail
                  </p>
                  <p className="text-lg font-black text-yellow-600 mt-3">
                    Example: Income, house prices
                  </p>
                </div>
                <div className="bg-purple-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-purple-600 mb-4">
                    Bimodal Distribution
                  </h5>
                  <p className="text-lg text-gray-700 mb-3">
                    Two peaks, two groups
                  </p>
                  <p className="text-base text-gray-600">
                    Suggests two populations
                  </p>
                  <p className="text-lg font-black text-purple-600 mt-3">
                    Example: Customer ages (young & old)
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 font-mono">
                <div className="text-xl text-gray-400 mb-4">
                  # Analyze distribution shape
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">import</span> seaborn{" "}
                  <span className="text-blue-400">as</span> sns
                </div>
                <div className="text-xl text-green-400 mb-4">
                  <span className="text-blue-400">import</span> scipy.stats{" "}
                  <span className="text-blue-400">as</span> stats
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Check skewness
                </div>
                <div className="text-xl text-green-400 mb-2">
                  skewness = df[
                  <span className="text-yellow-400">'income'</span>].skew()
                </div>
                <div className="text-xl text-green-400 mb-4">
                  <span className="text-blue-400">print</span>(
                  <span className="text-yellow-400">
                    f"Skewness: &#123;skewness:.2f&#125;"
                  </span>
                  )
                </div>
                <div className="text-xl text-gray-400 mb-4"># Visualize</div>
                <div className="text-xl text-green-400 mb-2">
                  sns.histplot(df[
                  <span className="text-yellow-400">'income'</span>], kde=
                  <span className="text-blue-400">True</span>)
                </div>
                <div className="text-xl text-green-400">
                  plt.title(
                  <span className="text-yellow-400">'Income Distribution'</span>
                  )
                </div>
              </div>
            </div>

            {/* Deep Dive: Outliers */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-orange-600 mb-8">
                🔍 Detecting Outliers
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                <span className="font-black text-orange-600">Outliers</span> are
                extreme values that differ significantly from other
                observations. They can be{" "}
                <span className="font-black">errors</span> or{" "}
                <span className="font-black">genuine rare events</span>!
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-red-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-red-600 mb-4">
                    Bad Outliers (Remove Them)
                  </h5>
                  <div className="space-y-3">
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-red-600">
                        ✗
                      </span>{" "}
                      Data entry errors (age = 250)
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-red-600">
                        ✗
                      </span>{" "}
                      Measurement errors
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-red-600">
                        ✗
                      </span>{" "}
                      System glitches
                    </p>
                  </div>
                </div>
                <div className="bg-green-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-green-600 mb-4">
                    Good Outliers (Keep Them)
                  </h5>
                  <div className="space-y-3">
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-green-600">
                        ✓
                      </span>{" "}
                      Rare but real events
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-green-600">
                        ✓
                      </span>{" "}
                      VIP customers (high spending)
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-green-600">
                        ✓
                      </span>{" "}
                      Edge cases you want to predict
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 font-mono">
                <div className="text-xl text-gray-400 mb-4">
                  # Method 1: IQR (Interquartile Range)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  Q1 = df[<span className="text-yellow-400">'age'</span>
                  ].quantile(<span className="text-purple-400">0.25</span>)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  Q3 = df[<span className="text-yellow-400">'age'</span>
                  ].quantile(<span className="text-purple-400">0.75</span>)
                </div>
                <div className="text-xl text-green-400 mb-2">IQR = Q3 - Q1</div>
                <div className="text-xl text-green-400 mb-4">
                  outliers = df[(df[
                  <span className="text-yellow-400">'age'</span>] &lt; Q1 -{" "}
                  <span className="text-purple-400">1.5</span>*IQR) | (df[
                  <span className="text-yellow-400">'age'</span>] &gt; Q3 +{" "}
                  <span className="text-purple-400">1.5</span>*IQR)]
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Method 2: Z-Score
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">from</span> scipy{" "}
                  <span className="text-blue-400">import</span> stats
                </div>
                <div className="text-xl text-green-400 mb-2">
                  z_scores = np.abs(stats.zscore(df[
                  <span className="text-yellow-400">'age'</span>]))
                </div>
                <div className="text-xl text-green-400">
                  outliers = df[z_scores &gt;{" "}
                  <span className="text-purple-400">3</span>]{" "}
                  <span className="text-gray-400">
                    # More than 3 standard deviations
                  </span>
                </div>
              </div>
            </div>

            {/* Deep Dive: Correlation */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-blue-600 mb-8">
                🔗 Correlation Analysis
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                Which features are{" "}
                <span className="font-black text-blue-600">related</span> to
                each other and to your target? Correlation reveals these
                relationships!
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-green-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-green-600 mb-3">
                    Positive Correlation
                  </h5>
                  <p className="text-lg text-gray-700 mb-2">+0.7 to +1.0</p>
                  <p className="text-base text-gray-600">
                    As X increases, Y increases
                  </p>
                  <p className="text-lg font-black text-green-600 mt-3">
                    Example: Study hours ↔ test scores
                  </p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-gray-600 mb-3">
                    No Correlation
                  </h5>
                  <p className="text-lg text-gray-700 mb-2">-0.3 to +0.3</p>
                  <p className="text-base text-gray-600">
                    X and Y are independent
                  </p>
                  <p className="text-lg font-black text-gray-600 mt-3">
                    Example: Shoe size ↔ IQ
                  </p>
                </div>
                <div className="bg-red-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-red-600 mb-3">
                    Negative Correlation
                  </h5>
                  <p className="text-lg text-gray-700 mb-2">-1.0 to -0.7</p>
                  <p className="text-base text-gray-600">
                    As X increases, Y decreases
                  </p>
                  <p className="text-lg font-black text-red-600 mt-3">
                    Example: Price ↔ demand
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 font-mono">
                <div className="text-xl text-gray-400 mb-4">
                  # Calculate correlation matrix
                </div>
                <div className="text-xl text-green-400 mb-4">
                  corr_matrix = df.corr()
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Find features most correlated with target
                </div>
                <div className="text-xl text-green-400 mb-2">
                  target_corr = corr_matrix[
                  <span className="text-yellow-400">'churned'</span>
                  ].sort_values(ascending=
                  <span className="text-blue-400">False</span>)
                </div>
                <div className="text-xl text-green-400 mb-4">
                  <span className="text-blue-400">print</span>(target_corr.head(
                  <span className="text-purple-400">10</span>))
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Visualize with heatmap
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">import</span> seaborn{" "}
                  <span className="text-blue-400">as</span> sns
                </div>
                <div className="text-xl text-green-400 mb-2">
                  sns.heatmap(corr_matrix, annot=
                  <span className="text-blue-400">True</span>, cmap=
                  <span className="text-yellow-400">'coolwarm'</span>, center=
                  <span className="text-purple-400">0</span>)
                </div>
                <div className="text-xl text-green-400">
                  plt.title(
                  <span className="text-yellow-400">
                    'Feature Correlation Matrix'
                  </span>
                  )
                </div>
              </div>

              <div className="bg-yellow-50 border-l-8 border-yellow-500 rounded-r-2xl p-6 mt-6">
                <h5 className="text-2xl font-black text-yellow-600 mb-3">
                  ⚠️ Warning!
                </h5>
                <p className="text-xl text-gray-700 font-medium">
                  <span className="font-black">Correlation ≠ Causation!</span>{" "}
                  Just because two things are correlated doesn't mean one causes
                  the other. Ice cream sales and drowning deaths are correlated
                  (both happen in summer), but ice cream doesn't cause drowning!
                </p>
              </div>
            </div>

            {/* Class Imbalance */}
            <div className="bg-red-50 border-4 border-red-300 rounded-3xl p-10">
              <h4 className="text-4xl font-black text-red-600 mb-6">
                ⚖️ Class Imbalance Problem
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-6 font-medium">
                If your target variable is heavily imbalanced (e.g., 99% class
                0, 1% class 1), your model might just predict the majority class
                and still get 99% accuracy!
              </p>
              <div className="space-y-4 mb-6">
                <p className="text-xl text-gray-700 font-medium">
                  <span className="font-black text-2xl text-red-600">✗</span>{" "}
                  <span className="font-black">Fraud detection:</span> 99.9%
                  legitimate, 0.1% fraud
                </p>
                <p className="text-xl text-gray-700 font-medium">
                  <span className="font-black text-2xl text-red-600">✗</span>{" "}
                  <span className="font-black">Disease diagnosis:</span> 95%
                  healthy, 5% sick
                </p>
                <p className="text-xl text-gray-700 font-medium">
                  <span className="font-black text-2xl text-red-600">✗</span>{" "}
                  <span className="font-black">Click prediction:</span> 98%
                  no-click, 2% click
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6">
                <h5 className="text-2xl font-black text-red-600 mb-4">
                  Solutions:
                </h5>
                <div className="space-y-3">
                  <p className="text-lg text-gray-700 font-medium">
                    <span className="font-black text-xl text-red-600">1.</span>{" "}
                    Collect more data for minority class
                  </p>
                  <p className="text-lg text-gray-700 font-medium">
                    <span className="font-black text-xl text-red-600">2.</span>{" "}
                    Oversample minority class (SMOTE)
                  </p>
                  <p className="text-lg text-gray-700 font-medium">
                    <span className="font-black text-xl text-red-600">3.</span>{" "}
                    Undersample majority class
                  </p>
                  <p className="text-lg text-gray-700 font-medium">
                    <span className="font-black text-xl text-red-600">4.</span>{" "}
                    Use class weights in model
                  </p>
                  <p className="text-lg text-gray-700 font-medium">
                    <span className="font-black text-xl text-red-600">5.</span>{" "}
                    Use precision/recall instead of accuracy
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4: Feature Engineering */}
          <div className="mb-20">
            <div className="flex items-start mb-10">
              <div
                className={`text-8xl font-black bg-linear-to-r ${module.color} bg-clip-text text-transparent mr-6`}
              >
                4
              </div>
              <div className="flex-1">
                <h3 className="text-5xl font-black text-gray-900 mb-6">
                  Feature Engineering ⚙️
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                  This is where{" "}
                  <span className="font-black text-purple-600">
                    data science becomes art
                  </span>
                  ! Create new features that help the model learn better. Often{" "}
                  <span className="font-black text-orange-600">
                    makes or breaks
                  </span>{" "}
                  your model's performance.
                </p>
              </div>
            </div>

            <div className="bg-linear-to-br from-purple-50 to-pink-50 rounded-3xl p-10 mb-10">
              <h4 className="text-4xl font-black text-gray-900 mb-6">
                Types of Feature Engineering
              </h4>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black text-purple-600">
                    Interaction Features:
                  </span>{" "}
                  age × income, clicks × time_spent
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black text-purple-600">
                    Aggregations:
                  </span>{" "}
                  total_purchases, avg_order_value, days_since_last_purchase
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black text-purple-600">Binning:</span>{" "}
                  Age groups (18-25, 26-35, etc.), price tiers
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black text-purple-600">Encoding:</span>{" "}
                  Convert categories to numbers (Male→1, Female→0)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-purple-600">•</span>{" "}
                  <span className="font-black text-purple-600">
                    Time Features:
                  </span>{" "}
                  day_of_week, month, season, is_weekend
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-3xl p-10 shadow-2xl">
              <h4 className="text-3xl font-black text-white mb-6">
                📝 Feature Engineering Example
              </h4>
              <div className="bg-gray-800 rounded-2xl p-8 font-mono">
                <div className="text-xl text-gray-400 mb-4">
                  # Create interaction features
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[<span className="text-yellow-400">'price_per_month'</span>]
                  = df[<span className="text-yellow-400">'total_price'</span>] /
                  (df[<span className="text-yellow-400">'tenure_months'</span>]
                  + <span className="text-purple-400">1</span>)
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Aggregate features
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[<span className="text-yellow-400">'avg_order_value'</span>]
                  = df[<span className="text-yellow-400">'total_spent'</span>] /
                  df[<span className="text-yellow-400">'num_orders'</span>]
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Behavioral flags
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[<span className="text-yellow-400">'is_high_value'</span>] =
                  (df[<span className="text-yellow-400">'total_spent'</span>]
                  &gt; <span className="text-purple-400">1000</span>).astype(
                  <span className="text-blue-400">int</span>)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[<span className="text-yellow-400">'is_new_customer'</span>]
                  = (df[<span className="text-yellow-400">'tenure_months'</span>
                  ] &lt; <span className="text-purple-400">6</span>).astype(
                  <span className="text-blue-400">int</span>)
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Time-based features
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[
                  <span className="text-yellow-400">
                    'days_since_last_purchase'
                  </span>
                  ] = (pd.Timestamp.now() - df[
                  <span className="text-yellow-400">'last_purchase_date'</span>
                  ]).dt.days
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Encoding categories
                </div>
                <div className="text-xl text-green-400">
                  df = pd.get_dummies(df, columns=[
                  <span className="text-yellow-400">'plan_type'</span>,{" "}
                  <span className="text-yellow-400">'region'</span>])
                </div>
              </div>
            </div>

            {/* Feature Scaling */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-indigo-600 mb-8">
                📏 Feature Scaling: Why It Matters
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                Many ML algorithms are{" "}
                <span className="font-black text-indigo-600">
                  sensitive to scale
                </span>
                . If one feature ranges from 0-1 and another from 0-100,000, the
                algorithm might think the larger-scale feature is more
                important!
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-blue-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-blue-600 mb-4">
                    Normalization (Min-Max)
                  </h5>
                  <p className="text-xl text-gray-700 mb-4 font-medium">
                    Scales values to [0, 1] range
                  </p>
                  <p className="text-lg text-gray-600 mb-4">
                    Formula: (x - min) / (max - min)
                  </p>
                  <p className="text-lg font-black text-blue-600">
                    Use when: Feature has known bounds, data has no outliers
                  </p>
                  <p className="text-base text-gray-600 mt-3">
                    Example: Image pixels (0-255), percentages
                  </p>
                </div>
                <div className="bg-purple-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-purple-600 mb-4">
                    Standardization (Z-Score)
                  </h5>
                  <p className="text-xl text-gray-700 mb-4 font-medium">
                    Centers data: mean=0, std=1
                  </p>
                  <p className="text-lg text-gray-600 mb-4">
                    Formula: (x - mean) / std
                  </p>
                  <p className="text-lg font-black text-purple-600">
                    Use when: Data has outliers, Gaussian distribution
                  </p>
                  <p className="text-base text-gray-600 mt-3">
                    Example: Heights, income, temperatures
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 font-mono mb-6">
                <div className="text-xl text-gray-400 mb-4">
                  # Normalization (0-1 scaling)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">from</span>{" "}
                  sklearn.preprocessing{" "}
                  <span className="text-blue-400">import</span> MinMaxScaler
                </div>
                <div className="text-xl text-green-400 mb-2">
                  scaler = MinMaxScaler()
                </div>
                <div className="text-xl text-green-400 mb-6">
                  df[[<span className="text-yellow-400">'age'</span>,{" "}
                  <span className="text-yellow-400">'income'</span>]] =
                  scaler.fit_transform(df[[
                  <span className="text-yellow-400">'age'</span>,{" "}
                  <span className="text-yellow-400">'income'</span>]])
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Standardization (mean=0, std=1)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">from</span>{" "}
                  sklearn.preprocessing{" "}
                  <span className="text-blue-400">import</span> StandardScaler
                </div>
                <div className="text-xl text-green-400 mb-2">
                  scaler = StandardScaler()
                </div>
                <div className="text-xl text-green-400">
                  df[[<span className="text-yellow-400">'age'</span>,{" "}
                  <span className="text-yellow-400">'income'</span>]] =
                  scaler.fit_transform(df[[
                  <span className="text-yellow-400">'age'</span>,{" "}
                  <span className="text-yellow-400">'income'</span>]])
                </div>
              </div>

              <div className="bg-yellow-50 border-l-8 border-yellow-500 rounded-r-2xl p-6">
                <h5 className="text-2xl font-black text-yellow-600 mb-3">
                  ⚠️ Critical Rule!
                </h5>
                <p className="text-xl text-gray-700 font-medium">
                  <span className="font-black">
                    Always fit the scaler on training data ONLY
                  </span>
                  , then transform both train and test. Never fit on test
                  data—that's data leakage!
                </p>
              </div>
            </div>

            {/* Encoding Categorical Variables */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-orange-600 mb-8">
                🏷️ Encoding Categorical Variables
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                ML algorithms work with{" "}
                <span className="font-black text-orange-600">numbers</span>, not
                text! You need to convert categories like "Red", "Blue", "Green"
                into numerical format.
              </p>

              <div className="space-y-8">
                {/* Label Encoding */}
                <div className="bg-red-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-red-600 mb-4">
                    1. Label Encoding (Ordinal)
                  </h5>
                  <p className="text-xl text-gray-700 mb-4 font-medium">
                    Assign numbers: Small=0, Medium=1, Large=2
                  </p>
                  <p className="text-lg text-gray-600 mb-4">
                    <span className="font-black text-green-600">
                      ✓ Use when:
                    </span>{" "}
                    Categories have natural order (Small &lt; Medium &lt; Large)
                  </p>
                  <p className="text-lg text-gray-600 mb-4">
                    <span className="font-black text-red-600">
                      ✗ Don't use when:
                    </span>{" "}
                    No order (Red, Blue, Green) - model thinks Blue &gt; Red!
                  </p>
                  <div className="bg-white rounded-xl p-6 font-mono text-lg">
                    <div className="text-green-600 mb-2">
                      <span className="text-blue-600">from</span>{" "}
                      sklearn.preprocessing{" "}
                      <span className="text-blue-600">import</span> LabelEncoder
                    </div>
                    <div className="text-green-600 mb-2">
                      le = LabelEncoder()
                    </div>
                    <div className="text-green-600">
                      df[<span className="text-orange-600">'size_encoded'</span>
                      ] = le.fit_transform(df[
                      <span className="text-orange-600">'size'</span>])
                    </div>
                  </div>
                </div>

                {/* One-Hot Encoding */}
                <div className="bg-blue-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-blue-600 mb-4">
                    2. One-Hot Encoding (Nominal)
                  </h5>
                  <p className="text-xl text-gray-700 mb-4 font-medium">
                    Create binary columns: color_red, color_blue, color_green
                  </p>
                  <p className="text-lg text-gray-600 mb-4">
                    <span className="font-black text-green-600">
                      ✓ Use when:
                    </span>{" "}
                    Categories have NO order (colors, countries, product types)
                  </p>
                  <p className="text-lg text-gray-600 mb-4">
                    <span className="font-black text-yellow-600">
                      ⚠ Warning:
                    </span>{" "}
                    Creates many columns if category has many values (100
                    countries = 100 columns!)
                  </p>
                  <div className="bg-white rounded-xl p-6 font-mono text-lg">
                    <div className="text-green-600 mb-2">
                      df_encoded = pd.get_dummies(df, columns=[
                      <span className="text-orange-600">'color'</span>,{" "}
                      <span className="text-orange-600">'region'</span>],
                      drop_first=<span className="text-blue-600">True</span>)
                    </div>
                    <div className="text-gray-500 mt-4">
                      # Before: color = "Red"
                    </div>
                    <div className="text-gray-500">
                      # After: color_Blue=0, color_Green=0, color_Red=1
                    </div>
                  </div>
                </div>

                {/* Target Encoding */}
                <div className="bg-purple-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-purple-600 mb-4">
                    3. Target Encoding (Advanced)
                  </h5>
                  <p className="text-xl text-gray-700 mb-4 font-medium">
                    Encode based on target variable: Replace category with mean
                    target value
                  </p>
                  <p className="text-lg text-gray-600 mb-4">
                    <span className="font-black text-green-600">
                      ✓ Use when:
                    </span>{" "}
                    High cardinality (many unique values), tree-based models
                  </p>
                  <p className="text-lg text-gray-600 mb-4">
                    <span className="font-black text-red-600">✗ Risk:</span> Can
                    cause overfitting if not done carefully (use
                    cross-validation)
                  </p>
                  <div className="bg-white rounded-xl p-6 font-mono text-lg">
                    <div className="text-green-600 mb-2">
                      <span className="text-gray-500">
                        # Example: City encoding
                      </span>
                    </div>
                    <div className="text-green-600 mb-2">
                      city_means = df.groupby(
                      <span className="text-orange-600">'city'</span>)[
                      <span className="text-orange-600">'churned'</span>].mean()
                    </div>
                    <div className="text-green-600">
                      df[<span className="text-orange-600">'city_encoded'</span>
                      ] = df[<span className="text-orange-600">'city'</span>
                      ].map(city_means)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Handling Missing Data */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-red-600 mb-8">
                ❓ Handling Missing Data
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                Real data is{" "}
                <span className="font-black text-red-600">messy</span>! Missing
                values are everywhere. How you handle them can significantly
                impact model performance.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-red-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-red-600 mb-3">
                    1. Delete Rows/Columns
                  </h5>
                  <p className="text-base text-gray-600 mb-3">
                    Remove rows with missing values
                  </p>
                  <p className="text-lg font-black text-green-600 mb-2">
                    ✓ When:
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    Few missing values (&lt;5%)
                  </p>
                  <p className="text-lg font-black text-red-600 mb-2">
                    ✗ When:
                  </p>
                  <p className="text-sm text-gray-600">
                    Lots of missing data (lose too much info)
                  </p>
                </div>
                <div className="bg-blue-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-blue-600 mb-3">
                    2. Imputation
                  </h5>
                  <p className="text-base text-gray-600 mb-3">
                    Fill with mean, median, mode
                  </p>
                  <p className="text-lg font-black text-green-600 mb-2">
                    ✓ When:
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    Moderate missing (&lt;20%)
                  </p>
                  <p className="text-lg font-black text-red-600 mb-2">
                    ✗ When:
                  </p>
                  <p className="text-sm text-gray-600">
                    Missingness is meaningful
                  </p>
                </div>
                <div className="bg-green-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-green-600 mb-3">
                    3. Create Flag
                  </h5>
                  <p className="text-base text-gray-600 mb-3">
                    Add "was_missing" column
                  </p>
                  <p className="text-lg font-black text-green-600 mb-2">
                    ✓ When:
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    Missing itself is informative
                  </p>
                  <p className="text-lg font-black text-red-600 mb-2">
                    ✗ When:
                  </p>
                  <p className="text-sm text-gray-600">Random missingness</p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 font-mono mb-6">
                <div className="text-xl text-gray-400 mb-4">
                  # Method 1: Drop rows with any missing values
                </div>
                <div className="text-xl text-green-400 mb-6">
                  df_clean = df.dropna()
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Method 2: Fill numerical with mean/median
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[<span className="text-yellow-400">'age'</span>].fillna(df[
                  <span className="text-yellow-400">'age'</span>].median(),
                  inplace=<span className="text-blue-400">True</span>)
                </div>
                <div className="text-xl text-green-400 mb-6">
                  df[<span className="text-yellow-400">'income'</span>
                  ].fillna(df[<span className="text-yellow-400">'income'</span>
                  ].mean(), inplace=<span className="text-blue-400">True</span>)
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Method 3: Fill categorical with mode (most common)
                </div>
                <div className="text-xl text-green-400 mb-6">
                  df[<span className="text-yellow-400">'gender'</span>
                  ].fillna(df[<span className="text-yellow-400">'gender'</span>
                  ].mode()[<span className="text-purple-400">0</span>], inplace=
                  <span className="text-blue-400">True</span>)
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Method 4: Create missing indicator
                </div>
                <div className="text-xl text-green-400 mb-2">
                  df[
                  <span className="text-yellow-400">'income_was_missing'</span>]
                  = df[<span className="text-yellow-400">'income'</span>
                  ].isnull().astype(<span className="text-blue-400">int</span>)
                </div>
                <div className="text-xl text-green-400">
                  df[<span className="text-yellow-400">'income'</span>
                  ].fillna(df[<span className="text-yellow-400">'income'</span>
                  ].median(), inplace=
                  <span className="text-blue-400">True</span>)
                </div>
              </div>

              <div className="bg-orange-50 border-l-8 border-orange-500 rounded-r-2xl p-6">
                <h5 className="text-2xl font-black text-orange-600 mb-3">
                  🤔 Advanced: Why is Data Missing?
                </h5>
                <div className="space-y-3">
                  <p className="text-lg text-gray-700 font-medium">
                    <span className="font-black">
                      MCAR (Missing Completely At Random):
                    </span>{" "}
                    Truly random - safe to impute
                  </p>
                  <p className="text-lg text-gray-700 font-medium">
                    <span className="font-black">MAR (Missing At Random):</span>{" "}
                    Missing depends on other variables
                  </p>
                  <p className="text-lg text-gray-700 font-medium">
                    <span className="font-black">
                      MNAR (Missing Not At Random):
                    </span>{" "}
                    Missing IS the signal! (e.g., high earners don't report
                    income)
                  </p>
                </div>
              </div>
            </div>

            {/* Feature Selection */}
            <div className="bg-linear-to-br from-cyan-50 to-blue-50 rounded-3xl p-10">
              <h4 className="text-4xl font-black text-cyan-600 mb-6">
                ✂️ Feature Selection: Less is More
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                Having{" "}
                <span className="font-black text-cyan-600">
                  too many features
                </span>{" "}
                can hurt your model! It causes overfitting, slows training, and
                makes interpretation harder.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-cyan-600 mb-4">
                    Remove Low-Variance Features
                  </h5>
                  <p className="text-lg text-gray-700 mb-3">
                    If a feature is almost constant, it's useless
                  </p>
                  <div className="bg-gray-100 rounded-xl p-4 font-mono text-sm">
                    <div className="text-green-600">
                      <span className="text-blue-600">from</span>{" "}
                      sklearn.feature_selection{" "}
                      <span className="text-blue-600">import</span>{" "}
                      VarianceThreshold
                    </div>
                    <div className="text-green-600">
                      selector = VarianceThreshold(threshold=
                      <span className="text-purple-600">0.01</span>)
                    </div>
                    <div className="text-green-600">
                      X_reduced = selector.fit_transform(X)
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-cyan-600 mb-4">
                    Use Feature Importance
                  </h5>
                  <p className="text-lg text-gray-700 mb-3">
                    Train a model, keep top N features
                  </p>
                  <div className="bg-gray-100 rounded-xl p-4 font-mono text-sm">
                    <div className="text-green-600">model.fit(X, y)</div>
                    <div className="text-green-600">
                      importance = model.feature_importances_
                    </div>
                    <div className="text-green-600">
                      top_features = importance.argsort()[-
                      <span className="text-purple-600">20</span>:]
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 5: Model Selection & Training */}
          <div className="mb-20">
            <div className="flex items-start mb-10">
              <div
                className={`text-8xl font-black bg-linear-to-r ${module.color} bg-clip-text text-transparent mr-6`}
              >
                5
              </div>
              <div className="flex-1">
                <h3 className="text-5xl font-black text-gray-900 mb-6">
                  Model Selection & Training 🎓
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                  Time to{" "}
                  <span className="font-black text-indigo-600">
                    choose and train
                  </span>{" "}
                  your ML model! Different problems require different
                  algorithms.
                </p>
              </div>
            </div>

            <div className="bg-linear-to-br from-indigo-50 to-blue-50 rounded-3xl p-10 mb-10">
              <h4 className="text-4xl font-black text-gray-900 mb-6">
                Popular Algorithms by Task
              </h4>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-indigo-600">•</span>{" "}
                  <span className="font-black text-indigo-600">
                    Regression (Predict Numbers):
                  </span>{" "}
                  Linear Regression, Random Forest, XGBoost
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-indigo-600">•</span>{" "}
                  <span className="font-black text-indigo-600">
                    Classification (Predict Categories):
                  </span>{" "}
                  Logistic Regression, SVM, Neural Networks
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-indigo-600">•</span>{" "}
                  <span className="font-black text-indigo-600">
                    Clustering (Group Similar Items):
                  </span>{" "}
                  K-Means, DBSCAN, Hierarchical
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-indigo-600">•</span>{" "}
                  <span className="font-black text-indigo-600">
                    Complex Tasks:
                  </span>{" "}
                  Deep Learning (CNNs, RNNs, Transformers)
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-3xl p-10 mb-10 shadow-2xl">
              <h4 className="text-3xl font-black text-white mb-6">
                📝 Training Multiple Models
              </h4>
              <div className="bg-gray-800 rounded-2xl p-8 font-mono">
                <div className="text-xl text-blue-400 mb-2">
                  from sklearn.ensemble{" "}
                  <span className="text-blue-400">import</span>{" "}
                  RandomForestClassifier, GradientBoostingClassifier
                </div>
                <div className="text-xl text-blue-400 mb-2">
                  from sklearn.linear_model{" "}
                  <span className="text-blue-400">import</span>{" "}
                  LogisticRegression
                </div>
                <div className="text-xl text-blue-400 mb-4">
                  from sklearn.model_selection{" "}
                  <span className="text-blue-400">import</span> train_test_split
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Split into train and test sets
                </div>
                <div className="text-xl text-green-400 mb-4">
                  X_train, X_test, y_train, y_test = train_test_split(X, y,
                  test_size=<span className="text-purple-400">0.2</span>,
                  random_state=<span className="text-purple-400">42</span>)
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Train multiple models
                </div>
                <div className="text-xl text-green-400 mb-2">
                  models = &#123;
                </div>
                <div className="text-xl text-green-400 mb-2 ml-8">
                  <span className="text-yellow-400">'logistic'</span>:
                  LogisticRegression(),
                </div>
                <div className="text-xl text-green-400 mb-2 ml-8">
                  <span className="text-yellow-400">'random_forest'</span>:
                  RandomForestClassifier(n_estimators=
                  <span className="text-purple-400">100</span>),
                </div>
                <div className="text-xl text-green-400 mb-2 ml-8">
                  <span className="text-yellow-400">'gradient_boost'</span>:
                  GradientBoostingClassifier()
                </div>
                <div className="text-xl text-green-400 mb-4">&#125;</div>
                <div className="text-xl text-gray-400 mb-4">
                  # Train each model
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">for</span> name, model{" "}
                  <span className="text-blue-400">in</span> models.items():
                </div>
                <div className="text-xl text-green-400 mb-2 ml-8">
                  model.fit(X_train, y_train)
                </div>
                <div className="text-xl text-green-400 ml-8">
                  <span className="text-blue-400">print</span>(
                  <span className="text-yellow-400">
                    f"Trained &#123;name&#125;"
                  </span>
                  )
                </div>
              </div>
            </div>

            <div className="bg-cyan-50 border-l-8 border-cyan-500 rounded-r-2xl p-8">
              <h4 className="text-3xl font-black text-cyan-600 mb-4">
                💡 Pro Tip
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                Start simple! Try Logistic Regression or Random Forest first.
                Don't jump to Deep Learning unless you have{" "}
                <span className="font-black">100,000+ samples</span> and complex
                patterns.
              </p>
            </div>

            {/* No Free Lunch Theorem */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-purple-600 mb-8">
                🎭 No Free Lunch Theorem
              </h4>
              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                There is{" "}
                <span className="font-black text-red-600">
                  NO single best algorithm
                </span>{" "}
                for all problems! Every algorithm makes assumptions, and what
                works for one dataset may fail on another.
              </p>
              <div className="bg-purple-50 rounded-2xl p-8 mb-6">
                <h5 className="text-3xl font-black text-purple-600 mb-6">
                  The Big Idea:
                </h5>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium mb-4">
                  If algorithm A performs better than B on some datasets, there
                  exist other datasets where B outperforms A.{" "}
                  <span className="font-black">
                    Averaged over ALL possible datasets, all algorithms perform
                    equally!
                  </span>
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-purple-600">
                    Translation:
                  </span>{" "}
                  You must try multiple algorithms and pick what works best for
                  YOUR specific data.
                </p>
              </div>
            </div>

            {/* Algorithm Selection Guide */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-blue-600 mb-8">
                🗺️ Algorithm Selection Guide
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                Here's a practical flowchart for{" "}
                <span className="font-black text-blue-600">
                  choosing your starting algorithm
                </span>
                :
              </p>

              <div className="space-y-6">
                <div className="bg-green-50 border-l-8 border-green-500 rounded-r-2xl p-8">
                  <h5 className="text-3xl font-black text-green-600 mb-4">
                    Small Dataset (&lt; 10,000 samples)
                  </h5>
                  <div className="space-y-3">
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-green-600">
                        →
                      </span>{" "}
                      Linear/Logistic Regression (fast, interpretable)
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-green-600">
                        →
                      </span>{" "}
                      Decision Trees (handles non-linear patterns)
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-green-600">
                        →
                      </span>{" "}
                      SVM with kernel (powerful for small data)
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 border-l-8 border-blue-500 rounded-r-2xl p-8">
                  <h5 className="text-3xl font-black text-blue-600 mb-4">
                    Medium Dataset (10K - 100K samples)
                  </h5>
                  <div className="space-y-3">
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-blue-600">
                        →
                      </span>{" "}
                      Random Forest (great all-rounder)
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-blue-600">
                        →
                      </span>{" "}
                      Gradient Boosting (XGBoost, LightGBM)
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-blue-600">
                        →
                      </span>{" "}
                      Neural Networks (if patterns are complex)
                    </p>
                  </div>
                </div>

                <div className="bg-purple-50 border-l-8 border-purple-500 rounded-r-2xl p-8">
                  <h5 className="text-3xl font-black text-purple-600 mb-4">
                    Large Dataset (&gt; 100K samples)
                  </h5>
                  <div className="space-y-3">
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-purple-600">
                        →
                      </span>{" "}
                      Gradient Boosting (XGBoost, CatBoost)
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-purple-600">
                        →
                      </span>{" "}
                      Deep Learning (if unstructured: images, text, audio)
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-purple-600">
                        →
                      </span>{" "}
                      Linear models with SGD (for massive scale)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Ensemble Methods */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-orange-600 mb-8">
                🎼 Ensemble Methods: Wisdom of the Crowd
              </h4>
              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                Instead of using ONE model, use{" "}
                <span className="font-black text-orange-600">
                  MULTIPLE models
                </span>{" "}
                and combine their predictions! Often beats any single model.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-green-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-green-600 mb-4">
                    Bagging (Bootstrap Aggregating)
                  </h5>
                  <p className="text-xl text-gray-700 mb-4 font-medium">
                    Train multiple models on{" "}
                    <span className="font-black">random subsets</span> of data,
                    then average predictions
                  </p>
                  <p className="text-lg font-black text-green-600 mb-3">
                    Reduces Variance ↓
                  </p>
                  <p className="text-base text-gray-600">
                    Example: Random Forest = 100s of decision trees trained on
                    random samples
                  </p>
                </div>
                <div className="bg-blue-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-blue-600 mb-4">
                    Boosting (Sequential Learning)
                  </h5>
                  <p className="text-xl text-gray-700 mb-4 font-medium">
                    Train models{" "}
                    <span className="font-black">sequentially</span>, each
                    focusing on previous mistakes
                  </p>
                  <p className="text-lg font-black text-blue-600 mb-3">
                    Reduces Bias ↓
                  </p>
                  <p className="text-base text-gray-600">
                    Example: XGBoost, AdaBoost - each model corrects errors of
                    previous ones
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 font-mono">
                <div className="text-xl text-gray-400 mb-4">
                  # Random Forest (Bagging)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">from</span> sklearn.ensemble{" "}
                  <span className="text-blue-400">import</span>{" "}
                  RandomForestClassifier
                </div>
                <div className="text-xl text-green-400 mb-6">
                  rf = RandomForestClassifier(n_estimators=
                  <span className="text-purple-400">500</span>, max_depth=
                  <span className="text-purple-400">10</span>)
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # XGBoost (Boosting)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">import</span> xgboost{" "}
                  <span className="text-blue-400">as</span> xgb
                </div>
                <div className="text-xl text-green-400">
                  xgb_model = xgb.XGBClassifier(n_estimators=
                  <span className="text-purple-400">1000</span>, learning_rate=
                  <span className="text-purple-400">0.01</span>)
                </div>
              </div>
            </div>

            {/* Hyperparameter Tuning */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-red-600 mb-8">
                🎛️ Hyperparameter Tuning
              </h4>
              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                Models have{" "}
                <span className="font-black text-red-600">knobs to turn</span>
                —hyperparameters! Finding the right settings can dramatically
                improve performance.
              </p>

              <div className="bg-yellow-50 rounded-2xl p-8 mb-8">
                <h5 className="text-3xl font-black text-yellow-600 mb-4">
                  Common Hyperparameters:
                </h5>
                <div className="space-y-3">
                  <p className="text-xl text-gray-700 font-medium">
                    <span className="font-black text-2xl text-yellow-600">
                      •
                    </span>{" "}
                    <span className="font-black">Learning Rate:</span> How fast
                    the model learns (0.001 - 0.1)
                  </p>
                  <p className="text-xl text-gray-700 font-medium">
                    <span className="font-black text-2xl text-yellow-600">
                      •
                    </span>{" "}
                    <span className="font-black">Max Depth:</span> How complex
                    trees can grow (3 - 20)
                  </p>
                  <p className="text-xl text-gray-700 font-medium">
                    <span className="font-black text-2xl text-yellow-600">
                      •
                    </span>{" "}
                    <span className="font-black">
                      Regularization (C, alpha):
                    </span>{" "}
                    Penalty for complexity
                  </p>
                  <p className="text-xl text-gray-700 font-medium">
                    <span className="font-black text-2xl text-yellow-600">
                      •
                    </span>{" "}
                    <span className="font-black">Number of Estimators:</span>{" "}
                    How many trees/models (100 - 1000)
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 font-mono">
                <div className="text-xl text-gray-400 mb-4">
                  # Grid Search: Try all combinations
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">from</span>{" "}
                  sklearn.model_selection{" "}
                  <span className="text-blue-400">import</span> GridSearchCV
                </div>
                <div className="text-xl text-green-400 mb-4">
                  param_grid = &#123;'n_estimators': [
                  <span className="text-purple-400">100</span>,{" "}
                  <span className="text-purple-400">500</span>], 'max_depth': [
                  <span className="text-purple-400">5</span>,{" "}
                  <span className="text-purple-400">10</span>,{" "}
                  <span className="text-purple-400">20</span>]&#125;
                </div>
                <div className="text-xl text-green-400 mb-2">
                  grid_search = GridSearchCV(RandomForestClassifier(),
                  param_grid, cv=<span className="text-purple-400">5</span>)
                </div>
                <div className="text-xl text-green-400 mb-6">
                  grid_search.fit(X_train, y_train)
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Random Search: Try random combinations (faster!)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">from</span>{" "}
                  sklearn.model_selection{" "}
                  <span className="text-blue-400">import</span>{" "}
                  RandomizedSearchCV
                </div>
                <div className="text-xl text-green-400 mb-2">
                  random_search = RandomizedSearchCV(model, param_distributions,
                  n_iter=<span className="text-purple-400">20</span>, cv=
                  <span className="text-purple-400">5</span>)
                </div>
                <div className="text-xl text-green-400">
                  random_search.fit(X_train, y_train)
                </div>
              </div>
            </div>

            {/* Cross-Validation */}
            <div className="bg-linear-to-br from-pink-50 to-purple-50 rounded-3xl p-10">
              <h4 className="text-4xl font-black text-pink-600 mb-6">
                🔄 Cross-Validation: The Gold Standard
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                Don't just split once!{" "}
                <span className="font-black text-pink-600">
                  K-Fold Cross-Validation
                </span>{" "}
                splits data into K parts, trains K times, and averages results
                for robust evaluation.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h5 className="text-2xl font-black text-pink-600 mb-4">
                    Why Cross-Validation?
                  </h5>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-pink-600">
                        ✓
                      </span>{" "}
                      More reliable than single train/test split
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-pink-600">
                        ✓
                      </span>{" "}
                      Uses all data for both training and validation
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-pink-600">
                        ✓
                      </span>{" "}
                      Reduces variance in performance estimates
                    </p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 font-mono text-base">
                  <div className="text-green-600 mb-2">
                    <span className="text-blue-600">from</span>{" "}
                    sklearn.model_selection{" "}
                    <span className="text-blue-600">import</span>{" "}
                    cross_val_score
                  </div>
                  <div className="text-green-600 mb-4">
                    scores = cross_val_score(model, X, y, cv=
                    <span className="text-purple-600">5</span>)
                  </div>
                  <div className="text-green-600 mb-2">
                    <span className="text-blue-600">print</span>(
                    <span className="text-orange-600">
                      f"Avg: &#123;scores.mean():.3f&#125;"
                    </span>
                    )
                  </div>
                  <div className="text-green-600">
                    <span className="text-blue-600">print</span>(
                    <span className="text-orange-600">
                      f"Std: &#123;scores.std():.3f&#125;"
                    </span>
                    )
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 6: Model Evaluation */}
          <div className="mb-20">
            <div className="flex items-start mb-10">
              <div
                className={`text-8xl font-black bg-linear-to-r ${module.color} bg-clip-text text-transparent mr-6`}
              >
                6
              </div>
              <div className="flex-1">
                <h3 className="text-5xl font-black text-gray-900 mb-6">
                  Model Evaluation 📈
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                  How good is your model?{" "}
                  <span className="font-black text-green-600">
                    Accuracy alone isn't enough
                  </span>
                  —you need multiple metrics to understand performance!
                </p>
              </div>
            </div>

            <div className="bg-linear-to-br from-green-50 to-teal-50 rounded-3xl p-10 mb-10">
              <h4 className="text-4xl font-black text-gray-900 mb-6">
                Key Evaluation Metrics
              </h4>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">Accuracy:</span>{" "}
                  Overall correctness (80% accurate = 80 correct out of 100)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">Precision:</span>{" "}
                  Of predicted positives, how many were actually positive?
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">Recall:</span> Of
                  actual positives, how many did we catch?
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">F1-Score:</span>{" "}
                  Harmonic mean of precision and recall
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black text-green-600">ROC-AUC:</span>{" "}
                  Overall model discrimination ability (0.5 = random, 1.0 =
                  perfect)
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-3xl p-10 mb-10 shadow-2xl">
              <h4 className="text-3xl font-black text-white mb-6">
                📝 Evaluation Code
              </h4>
              <div className="bg-gray-800 rounded-2xl p-8 font-mono">
                <div className="text-xl text-blue-400 mb-4">
                  from sklearn.metrics{" "}
                  <span className="text-blue-400">import</span> accuracy_score,
                  precision_score, recall_score, f1_score, roc_auc_score
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Make predictions
                </div>
                <div className="text-xl text-green-400 mb-4">
                  y_pred = model.predict(X_test)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  y_pred_proba = model.predict_proba(X_test)[:,{" "}
                  <span className="text-purple-400">1</span>]
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Calculate metrics
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">print</span>(
                  <span className="text-yellow-400">
                    f"Accuracy: &#123;accuracy_score(y_test, y_pred):.3f&#125;"
                  </span>
                  )
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">print</span>(
                  <span className="text-yellow-400">
                    f"Precision: &#123;precision_score(y_test,
                    y_pred):.3f&#125;"
                  </span>
                  )
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">print</span>(
                  <span className="text-yellow-400">
                    f"Recall: &#123;recall_score(y_test, y_pred):.3f&#125;"
                  </span>
                  )
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">print</span>(
                  <span className="text-yellow-400">
                    f"F1-Score: &#123;f1_score(y_test, y_pred):.3f&#125;"
                  </span>
                  )
                </div>
                <div className="text-xl text-green-400 mb-6">
                  <span className="text-blue-400">print</span>(
                  <span className="text-yellow-400">
                    f"ROC-AUC: &#123;roc_auc_score(y_test,
                    y_pred_proba):.3f&#125;"
                  </span>
                  )
                </div>
                <div className="text-xl text-gray-400 mb-4"># Output:</div>
                <div className="text-xl text-cyan-400 mb-2">
                  # Accuracy: 0.847
                </div>
                <div className="text-xl text-cyan-400 mb-2">
                  # Precision: 0.783
                </div>
                <div className="text-xl text-cyan-400 mb-2">
                  # Recall: 0.692
                </div>
                <div className="text-xl text-cyan-400 mb-2">
                  # F1-Score: 0.735
                </div>
                <div className="text-xl text-cyan-400"># ROC-AUC: 0.891</div>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-8 border-yellow-500 rounded-r-2xl p-8">
              <h4 className="text-3xl font-black text-yellow-600 mb-4">
                ⚠️ Common Pitfall
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium mb-4">
                <span className="font-black">Imbalanced datasets</span> can be
                misleading!
              </p>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                Example: If 99% of customers don't churn, a model that{" "}
                <span className="font-black">always predicts "no churn"</span>{" "}
                gets 99% accuracy but is useless! Look at precision, recall, and
                F1-score instead.
              </p>
            </div>

            {/* Confusion Matrix */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-indigo-600 mb-8">
                🎯 Confusion Matrix: The Full Picture
              </h4>
              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                See{" "}
                <span className="font-black text-indigo-600">
                  exactly where
                </span>{" "}
                your model is making mistakes! The confusion matrix shows all
                combinations of predicted vs actual.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-indigo-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-indigo-600 mb-6">
                    What It Shows:
                  </h5>
                  <div className="bg-white rounded-xl p-6 mb-4">
                    <table className="w-full text-lg">
                      <thead>
                        <tr className="border-b-2 border-gray-300">
                          <th className="p-3"></th>
                          <th className="p-3 font-black text-indigo-600">
                            Predicted: No
                          </th>
                          <th className="p-3 font-black text-indigo-600">
                            Predicted: Yes
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="p-3 font-black text-indigo-600">
                            Actual: No
                          </td>
                          <td className="p-3 text-center bg-green-100 font-bold">
                            TN (True Neg)
                          </td>
                          <td className="p-3 text-center bg-red-100 font-bold">
                            FP (False Pos)
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3 font-black text-indigo-600">
                            Actual: Yes
                          </td>
                          <td className="p-3 text-center bg-red-100 font-bold">
                            FN (False Neg)
                          </td>
                          <td className="p-3 text-center bg-green-100 font-bold">
                            TP (True Pos)
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="space-y-2 text-lg">
                    <p className="font-medium">
                      <span className="font-black text-green-600">TP:</span>{" "}
                      Correctly predicted positive
                    </p>
                    <p className="font-medium">
                      <span className="font-black text-green-600">TN:</span>{" "}
                      Correctly predicted negative
                    </p>
                    <p className="font-medium">
                      <span className="font-black text-red-600">FP:</span>{" "}
                      Wrongly predicted positive (Type I error)
                    </p>
                    <p className="font-medium">
                      <span className="font-black text-red-600">FN:</span>{" "}
                      Wrongly predicted negative (Type II error)
                    </p>
                  </div>
                </div>
                <div className="bg-gray-900 rounded-2xl p-8 font-mono">
                  <div className="text-xl text-blue-400 mb-4">
                    from sklearn.metrics{" "}
                    <span className="text-blue-400">import</span>{" "}
                    confusion_matrix
                  </div>
                  <div className="text-xl text-blue-400 mb-4">
                    import seaborn <span className="text-blue-400">as</span> sns
                  </div>
                  <div className="text-xl text-green-400 mb-4">
                    cm = confusion_matrix(y_test, y_pred)
                  </div>
                  <div className="text-xl text-green-400 mb-2">
                    sns.heatmap(cm, annot=
                    <span className="text-blue-400">True</span>, fmt=
                    <span className="text-yellow-400">'d'</span>)
                  </div>
                  <div className="text-xl text-green-400 mb-6">
                    plt.title(
                    <span className="text-yellow-400">'Confusion Matrix'</span>)
                  </div>
                  <div className="text-xl text-cyan-400">
                    # Output: [[7200 300]
                  </div>
                  <div className="text-xl text-cyan-400"># [ 450 2050]]</div>
                </div>
              </div>

              <div className="bg-orange-50 border-l-8 border-orange-500 rounded-r-2xl p-6">
                <h5 className="text-2xl font-black text-orange-600 mb-3">
                  💡 Interpretation:
                </h5>
                <p className="text-xl text-gray-700 font-medium">
                  <span className="font-black">High FP?</span> Model cries wolf
                  too often (spam filter flags real emails)
                  <br />
                  <span className="font-black">High FN?</span> Model misses
                  important cases (cancer detector misses sick patients)
                </p>
              </div>
            </div>

            {/* Overfitting vs Underfitting */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-red-600 mb-8">
                🎢 Overfitting vs Underfitting: Detecting the Problems
              </h4>
              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                These are the{" "}
                <span className="font-black text-red-600">
                  TWO BIGGEST problems
                </span>{" "}
                in machine learning! Here's how to spot and fix them.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div className="bg-red-50 border-4 border-red-300 rounded-2xl p-8">
                  <div className="text-6xl mb-4">📏</div>
                  <h5 className="text-4xl font-black text-red-600 mb-6">
                    Underfitting
                  </h5>
                  <p className="text-2xl text-gray-700 font-medium mb-4">
                    Model is <span className="font-black">TOO SIMPLE</span>
                  </p>
                  <div className="space-y-3 mb-6">
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-red-600">✗</span>{" "}
                      Poor training accuracy (~60%)
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-red-600">✗</span>{" "}
                      Poor test accuracy (~58%)
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-red-600">✗</span>{" "}
                      Model can't capture patterns
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <p className="text-lg font-black text-red-600 mb-2">
                      Solutions:
                    </p>
                    <div className="text-base text-gray-700 space-y-1">
                      <p>• Use more complex model</p>
                      <p>• Add more features</p>
                      <p>• Train longer</p>
                      <p>• Reduce regularization</p>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 border-4 border-purple-300 rounded-2xl p-8">
                  <div className="text-6xl mb-4">🌀</div>
                  <h5 className="text-4xl font-black text-purple-600 mb-6">
                    Overfitting
                  </h5>
                  <p className="text-2xl text-gray-700 font-medium mb-4">
                    Model is <span className="font-black">TOO COMPLEX</span>
                  </p>
                  <div className="space-y-3 mb-6">
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-purple-600">
                        ✗
                      </span>{" "}
                      Excellent training accuracy (~99%)
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-purple-600">
                        ✗
                      </span>{" "}
                      Poor test accuracy (~65%)
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      <span className="font-black text-xl text-purple-600">
                        ✗
                      </span>{" "}
                      Model memorizes noise
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <p className="text-lg font-black text-purple-600 mb-2">
                      Solutions:
                    </p>
                    <div className="text-base text-gray-700 space-y-1">
                      <p>• Get more training data</p>
                      <p>• Use simpler model</p>
                      <p>• Add regularization (L1/L2)</p>
                      <p>• Remove features</p>
                      <p>• Early stopping</p>
                      <p>• Dropout (for neural nets)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border-4 border-green-300 rounded-2xl p-8">
                <div className="text-6xl mb-4">🎯</div>
                <h5 className="text-4xl font-black text-green-600 mb-6">
                  Just Right (Good Fit)
                </h5>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xl text-gray-700 font-medium mb-4">
                      Training accuracy:{" "}
                      <span className="font-black text-green-600">85%</span>
                      <br />
                      Test accuracy:{" "}
                      <span className="font-black text-green-600">83%</span>
                    </p>
                    <p className="text-lg text-gray-700 font-medium">
                      Small gap between train and test = model{" "}
                      <span className="font-black">generalizes well</span>!
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <p className="text-lg font-black text-green-600 mb-2">
                      This is the goal!
                    </p>
                    <p className="text-base text-gray-700">
                      Model captures real patterns without memorizing noise
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Learning Curves */}
            <div className="bg-white rounded-3xl p-10 shadow-xl mb-10">
              <h4 className="text-4xl font-black text-blue-600 mb-8">
                📊 Learning Curves: Visualizing Training Progress
              </h4>
              <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                Plot training and validation performance over time to{" "}
                <span className="font-black text-blue-600">diagnose</span>{" "}
                underfitting, overfitting, and data needs!
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-red-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-red-600 mb-4">
                    Underfitting Pattern
                  </h5>
                  <div className="bg-white rounded-xl p-4 mb-3 font-mono text-sm text-gray-600">
                    <div>Train: ─────── (flat, low)</div>
                    <div>Valid: ─────── (flat, low)</div>
                    <div className="text-red-600 mt-2">Both poor, parallel</div>
                  </div>
                  <p className="text-base text-gray-700">
                    Both curves plateau at poor performance
                  </p>
                </div>
                <div className="bg-purple-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-purple-600 mb-4">
                    Overfitting Pattern
                  </h5>
                  <div className="bg-white rounded-xl p-4 mb-3 font-mono text-sm text-gray-600">
                    <div>Train: ──────▲ (high)</div>
                    <div>Valid: ──▼ (low)</div>
                    <div className="text-purple-600 mt-2">Big gap!</div>
                  </div>
                  <p className="text-base text-gray-700">
                    Training keeps improving, validation worsens
                  </p>
                </div>
                <div className="bg-green-50 rounded-2xl p-6">
                  <h5 className="text-2xl font-black text-green-600 mb-4">
                    Good Fit Pattern
                  </h5>
                  <div className="bg-white rounded-xl p-4 mb-3 font-mono text-sm text-gray-600">
                    <div>Train: ────── (high)</div>
                    <div>Valid: ────── (high)</div>
                    <div className="text-green-600 mt-2">Small gap!</div>
                  </div>
                  <p className="text-base text-gray-700">
                    Both curves converge at good performance
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 rounded-2xl p-8 font-mono">
                <div className="text-xl text-blue-400 mb-4">
                  from sklearn.model_selection{" "}
                  <span className="text-blue-400">import</span> learning_curve
                </div>
                <div className="text-xl text-green-400 mb-4">
                  train_sizes, train_scores, val_scores = learning_curve(model,
                  X, y, cv=<span className="text-purple-400">5</span>)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  plt.plot(train_sizes, train_scores.mean(axis=
                  <span className="text-purple-400">1</span>), label=
                  <span className="text-yellow-400">'Training'</span>)
                </div>
                <div className="text-xl text-green-400 mb-2">
                  plt.plot(train_sizes, val_scores.mean(axis=
                  <span className="text-purple-400">1</span>), label=
                  <span className="text-yellow-400">'Validation'</span>)
                </div>
                <div className="text-xl text-green-400">plt.legend()</div>
              </div>
            </div>

            {/* ROC Curve */}
            <div className="bg-linear-to-br from-purple-50 to-pink-50 rounded-3xl p-10">
              <h4 className="text-4xl font-black text-purple-600 mb-6">
                📈 ROC Curve & AUC: Model Discrimination
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                The{" "}
                <span className="font-black text-purple-600">
                  ROC (Receiver Operating Characteristic) curve
                </span>{" "}
                shows trade-off between true positive rate and false positive
                rate at different thresholds.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h5 className="text-3xl font-black text-purple-600 mb-4">
                    AUC Score Meaning:
                  </h5>
                  <div className="space-y-3">
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-red-600">
                        0.5:
                      </span>{" "}
                      Random guessing (useless)
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-yellow-600">
                        0.7-0.8:
                      </span>{" "}
                      Fair model
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-blue-600">
                        0.8-0.9:
                      </span>{" "}
                      Good model
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-green-600">
                        0.9+:
                      </span>{" "}
                      Excellent model
                    </p>
                    <p className="text-xl text-gray-700 font-medium">
                      <span className="font-black text-2xl text-purple-600">
                        1.0:
                      </span>{" "}
                      Perfect (suspicious!)
                    </p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 font-mono text-base">
                  <div className="text-green-600 mb-2">
                    <span className="text-blue-600">from</span> sklearn.metrics{" "}
                    <span className="text-blue-600">import</span> roc_curve, auc
                  </div>
                  <div className="text-green-600 mb-4">
                    fpr, tpr, _ = roc_curve(y_test, y_pred_proba)
                  </div>
                  <div className="text-green-600 mb-2">
                    roc_auc = auc(fpr, tpr)
                  </div>
                  <div className="text-green-600 mb-4">
                    plt.plot(fpr, tpr, label=
                    <span className="text-orange-600">
                      f'ROC (AUC = &#123;roc_auc:.2f&#125;)'
                    </span>
                    )
                  </div>
                  <div className="text-green-600 mb-2">
                    plt.plot([<span className="text-purple-600">0</span>,{" "}
                    <span className="text-purple-600">1</span>], [
                    <span className="text-purple-600">0</span>,{" "}
                    <span className="text-purple-600">1</span>],{" "}
                    <span className="text-orange-600">'--'</span>)
                  </div>
                  <div className="text-green-600">plt.legend()</div>
                </div>
              </div>
            </div>
          </div>

          {/* MODEL INTERPRETABILITY & EXPLAINABILITY */}
          <div className="mb-20">
            <div className="bg-linear-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-3xl p-12 border-4 border-indigo-300">
              <div className="text-center mb-12">
                <h3 className="text-6xl font-black text-gray-900 mb-6">
                  🔍 Model Interpretability & Explainability
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed font-semibold max-w-5xl mx-auto">
                  Understanding <span className="font-black text-indigo-600">why your model makes decisions</span> is critical for trust, debugging, and compliance!
                </p>
              </div>

              {/* Why It Matters */}
              <div className="bg-white rounded-3xl p-10 mb-10 shadow-2xl">
                <h4 className="text-5xl font-black text-indigo-600 mb-8">Why Interpretability Matters</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-indigo-50 rounded-2xl p-8">
                    <p className="text-2xl font-black text-indigo-600 mb-4">✓ Build Trust</p>
                    <p className="text-lg text-gray-700 font-medium">
                      Stakeholders need to understand model logic to trust predictions
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-2xl p-8">
                    <p className="text-2xl font-black text-purple-600 mb-4">✓ Debug Failures</p>
                    <p className="text-lg text-gray-700 font-medium">
                      Identify why model fails on certain cases
                    </p>
                  </div>
                  <div className="bg-pink-50 rounded-2xl p-8">
                    <p className="text-2xl font-black text-pink-600 mb-4">✓ Regulatory Compliance</p>
                    <p className="text-lg text-gray-700 font-medium">
                      GDPR, fair lending laws require explainable decisions
                    </p>
                  </div>
                  <div className="bg-blue-50 rounded-2xl p-8">
                    <p className="text-2xl font-black text-blue-600 mb-4">✓ Scientific Discovery</p>
                    <p className="text-lg text-gray-700 font-medium">
                      Learn which features actually matter for predictions
                    </p>
                  </div>
                </div>
              </div>

              {/* Levels of Interpretability */}
              <div className="bg-white rounded-3xl p-10 mb-10 shadow-2xl">
                <h4 className="text-5xl font-black text-purple-600 mb-8">Levels of Interpretability</h4>

                <div className="mb-8">
                  <div className="bg-green-50 border-l-8 border-green-500 rounded-r-2xl p-8 mb-6">
                    <h5 className="text-3xl font-black text-green-600 mb-4">1. Intrinsically Interpretable Models</h5>
                    <p className="text-xl text-gray-700 mb-6 font-medium">
                      These models are <span className="font-black">transparent by design</span> - you can directly see how they work!
                    </p>

                    <div className="space-y-4">
                      <div className="bg-white rounded-xl p-6">
                        <p className="text-xl font-black text-gray-900 mb-2">Linear/Logistic Regression</p>
                        <p className="text-lg text-gray-700 font-medium mb-3">
                          Coefficient = feature importance. If age coefficient is 0.5, increasing age by 1 year increases prediction by 0.5.
                        </p>
                        <p className="text-base text-green-600 font-black">✓ Fully transparent, easy to explain</p>
                      </div>

                      <div className="bg-white rounded-xl p-6">
                        <p className="text-xl font-black text-gray-900 mb-2">Decision Trees</p>
                        <p className="text-lg text-gray-700 font-medium mb-3">
                          Visualize the entire tree! Each branch shows exactly what decision was made and why.
                        </p>
                        <p className="text-base text-green-600 font-black">✓ Can literally draw the logic</p>
                      </div>

                      <div className="bg-white rounded-xl p-6">
                        <p className="text-xl font-black text-gray-900 mb-2">Rule-Based Systems</p>
                        <p className="text-lg text-gray-700 font-medium mb-3">
                          Explicit if-then rules: "IF age &gt; 65 AND income &lt; $30K THEN high risk"
                        </p>
                        <p className="text-base text-green-600 font-black">✓ Perfect interpretability</p>
                      </div>
                    </div>

                    <div className="mt-6 bg-yellow-50 rounded-xl p-6">
                      <p className="text-lg text-gray-700 font-medium">
                        <span className="font-black text-yellow-700">Trade-off:</span> Usually lower accuracy than complex models
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border-l-8 border-blue-500 rounded-r-2xl p-8">
                  <h5 className="text-3xl font-black text-blue-600 mb-4">2. Model-Agnostic Methods</h5>
                  <p className="text-xl text-gray-700 mb-4 font-medium">
                    Treat the model as a <span className="font-black">black box</span> and explain predictions from the outside. Works on ANY model!
                  </p>
                  <p className="text-lg text-blue-600 font-black">→ Best of both worlds: Use complex models + add interpretability</p>
                </div>
              </div>

              {/* Key Techniques */}
              <div className="bg-white rounded-3xl p-10 mb-10 shadow-2xl">
                <h4 className="text-5xl font-black text-pink-600 mb-8">Key Interpretability Techniques</h4>

                {/* SHAP */}
                <div className="bg-linear-to-r from-purple-50 to-pink-50 rounded-2xl p-8 mb-8 border-2 border-purple-300">
                  <div className="flex items-center mb-4">
                    <span className="text-5xl mr-4">🎯</span>
                    <h5 className="text-4xl font-black text-purple-600">SHAP (SHapley Additive exPlanations)</h5>
                  </div>
                  <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                    Based on <span className="font-black">game theory</span>, SHAP shows the contribution of each feature to every prediction.
                  </p>

                  <div className="bg-white rounded-xl p-6 mb-6">
                    <p className="text-lg font-black text-gray-900 mb-3">How it works:</p>
                    <p className="text-base text-gray-700 font-medium mb-2">
                      • Treats each feature as a "player" in a cooperative game
                    </p>
                    <p className="text-base text-gray-700 font-medium mb-2">
                      • Calculates how much each feature contributed to moving prediction from baseline
                    </p>
                    <p className="text-base text-gray-700 font-medium">
                      • Positive SHAP value = pushed prediction higher, negative = pushed lower
                    </p>
                  </div>

                  <div className="bg-gray-900 rounded-2xl p-6 font-mono">
                    <div className="text-green-400 text-base mb-2">
                      <span className="text-blue-400">import</span> shap
                    </div>
                    <div className="text-green-400 text-base mb-4">
                      explainer = shap.TreeExplainer(model)
                    </div>
                    <div className="text-green-400 text-base mb-2">
                      shap_values = explainer.shap_values(X_test)
                    </div>
                    <div className="text-green-400 text-base mb-4">
                      shap.summary_plot(shap_values, X_test)
                    </div>
                    <div className="text-gray-400 text-sm"># Shows feature importance for all predictions</div>
                  </div>

                  <div className="mt-6 bg-purple-100 rounded-xl p-6">
                    <p className="text-lg font-black text-purple-700 mb-2">✓ Best for:</p>
                    <p className="text-base text-gray-700 font-medium">Both global (overall) and local (individual) explanations</p>
                  </div>
                </div>

                {/* LIME */}
                <div className="bg-linear-to-r from-green-50 to-emerald-50 rounded-2xl p-8 mb-8 border-2 border-green-300">
                  <div className="flex items-center mb-4">
                    <span className="text-5xl mr-4">🍋</span>
                    <h5 className="text-4xl font-black text-green-600">LIME (Local Interpretable Model-agnostic Explanations)</h5>
                  </div>
                  <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                    Explains <span className="font-black">individual predictions</span> by fitting a simple interpretable model locally around that one instance.
                  </p>

                  <div className="bg-white rounded-xl p-6 mb-6">
                    <p className="text-lg font-black text-gray-900 mb-3">How it works:</p>
                    <p className="text-base text-gray-700 font-medium mb-2">
                      • Takes ONE specific prediction you want to explain
                    </p>
                    <p className="text-base text-gray-700 font-medium mb-2">
                      • Creates fake data points nearby by perturbing features
                    </p>
                    <p className="text-base text-gray-700 font-medium">
                      • Fits a simple linear model to these nearby points
                    </p>
                  </div>

                  <div className="bg-gray-900 rounded-2xl p-6 font-mono">
                    <div className="text-green-400 text-base mb-2">
                      <span className="text-blue-400">from</span> lime.lime_tabular <span className="text-blue-400">import</span> LimeTabularExplainer
                    </div>
                    <div className="text-green-400 text-base mb-4">
                      explainer = LimeTabularExplainer(X_train, mode=<span className="text-orange-400">'classification'</span>)
                    </div>
                    <div className="text-green-400 text-base mb-2">
                      explanation = explainer.explain_instance(X_test[<span className="text-purple-400">0</span>], model.predict_proba)
                    </div>
                    <div className="text-green-400 text-base">
                      explanation.show_in_notebook()
                    </div>
                  </div>

                  <div className="mt-6 bg-green-100 rounded-xl p-6">
                    <p className="text-lg font-black text-green-700 mb-2">✓ Best for:</p>
                    <p className="text-base text-gray-700 font-medium">Understanding why THIS specific customer was denied a loan</p>
                  </div>
                </div>

                {/* Feature Importance */}
                <div className="bg-linear-to-r from-orange-50 to-yellow-50 rounded-2xl p-8 mb-8 border-2 border-orange-300">
                  <div className="flex items-center mb-4">
                    <span className="text-5xl mr-4">📊</span>
                    <h5 className="text-4xl font-black text-orange-600">Feature Importance</h5>
                  </div>
                  <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                    Which features matter most for predictions overall?
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-6">
                      <p className="text-lg font-black text-gray-900 mb-3">Permutation Importance</p>
                      <p className="text-base text-gray-700 font-medium">
                        Shuffle one feature → how much does accuracy drop? If it drops a lot, feature is important!
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-6">
                      <p className="text-lg font-black text-gray-900 mb-3">Drop-Column Importance</p>
                      <p className="text-base text-gray-700 font-medium">
                        Remove feature entirely → retrain → measure performance drop
                      </p>
                    </div>
                  </div>
                </div>

                {/* Partial Dependence Plots */}
                <div className="bg-linear-to-r from-cyan-50 to-blue-50 rounded-2xl p-8 border-2 border-cyan-300">
                  <div className="flex items-center mb-4">
                    <span className="text-5xl mr-4">📈</span>
                    <h5 className="text-4xl font-black text-cyan-600">Partial Dependence Plots (PDP)</h5>
                  </div>
                  <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
                    Shows the <span className="font-black">relationship between a feature and prediction</span>, marginalizing out all other features.
                  </p>

                  <div className="bg-white rounded-xl p-6">
                    <p className="text-lg font-black text-gray-900 mb-3">Example insight:</p>
                    <p className="text-base text-gray-700 font-medium">
                      "As age increases from 20 to 60, predicted salary increases linearly. After 60, it plateaus."
                    </p>
                  </div>
                </div>
              </div>

              {/* When to Prioritize */}
              <div className="bg-white rounded-3xl p-10 shadow-2xl">
                <h4 className="text-5xl font-black text-red-600 mb-8 text-center">When to Prioritize Interpretability</h4>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-400">
                    <p className="text-2xl font-black text-red-600 mb-4 text-center">🚨 MUST HAVE</p>
                    <div className="space-y-2">
                      <p className="text-base text-gray-700 font-medium">• Healthcare (diagnoses, treatment)</p>
                      <p className="text-base text-gray-700 font-medium">• Legal (sentencing, parole)</p>
                      <p className="text-base text-gray-700 font-medium">• Finance (loans, credit)</p>
                      <p className="text-base text-gray-700 font-medium">• Hiring (anti-discrimination)</p>
                    </div>
                  </div>

                  <div className="bg-yellow-50 rounded-2xl p-8 border-2 border-yellow-400">
                    <p className="text-2xl font-black text-yellow-600 mb-4 text-center">⚠️ NICE TO HAVE</p>
                    <div className="space-y-2">
                      <p className="text-base text-gray-700 font-medium">• Marketing campaigns</p>
                      <p className="text-base text-gray-700 font-medium">• Recommendation systems</p>
                      <p className="text-base text-gray-700 font-medium">• Demand forecasting</p>
                      <p className="text-base text-gray-700 font-medium">• Customer segmentation</p>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-2xl p-8 border-2 border-green-400">
                    <p className="text-2xl font-black text-green-600 mb-4 text-center">✓ LESS CRITICAL</p>
                    <div className="space-y-2">
                      <p className="text-base text-gray-700 font-medium">• Image recognition</p>
                      <p className="text-base text-gray-700 font-medium">• Speech recognition</p>
                      <p className="text-base text-gray-700 font-medium">• Game AI</p>
                      <p className="text-base text-gray-700 font-medium">• Industrial automation</p>
                    </div>
                  </div>
                </div>

                <div className="bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 rounded-2xl p-8">
                  <p className="text-2xl font-black text-white text-center leading-relaxed">
                    High-stakes decisions = High interpretability requirements!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* DATA LEAKAGE & COMMON PITFALLS */}
          <div className="mb-20">
            <div className="bg-linear-to-br from-red-100 via-orange-100 to-yellow-100 rounded-3xl p-12 border-4 border-red-400">
              <div className="text-center mb-10">
                <h3 className="text-6xl font-black text-gray-900 mb-6">
                  ⚠️ Data Leakage & Common Pitfalls
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed font-semibold max-w-5xl mx-auto">
                  The <span className="font-black text-red-600">#1 reason</span> ML models fail in production: <span className="font-black text-red-600">Data Leakage</span>. Learn to avoid the most dangerous and common mistakes!
                </p>
              </div>

              {/* What is Data Leakage */}
              <div className="bg-white rounded-3xl p-10 mb-8 shadow-2xl">
                <h4 className="text-5xl font-black text-red-600 mb-8">🚨 What is Data Leakage?</h4>
                <p className="text-2xl text-gray-700 leading-relaxed mb-6 font-medium">
                  Data leakage occurs when <span className="font-black text-red-600">information from the test set "leaks" into the training process</span>. Your model sees the answers during training, creating falsely optimistic performance metrics.
                </p>

                <div className="bg-red-50 border-l-8 border-red-500 rounded-r-2xl p-8 mb-8">
                  <p className="text-2xl font-black text-red-600 mb-4">Why It's Dangerous:</p>
                  <div className="space-y-3">
                    <p className="text-xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-red-600">→</span> Training accuracy looks amazing (95%+)
                    </p>
                    <p className="text-xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-red-600">→</span> You deploy to production feeling confident
                    </p>
                    <p className="text-xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-red-600">→</span> Model performs terribly on real data (50% accuracy!)
                    </p>
                    <p className="text-xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-red-600">→</span> Business loses money, users lose trust
                    </p>
                    <p className="text-xl text-gray-700 leading-relaxed font-medium">
                      <span className="font-black text-2xl text-red-600">→</span> Often subtle and hard to detect!
                    </p>
                  </div>
                </div>

                <p className="text-2xl font-black text-gray-900 mb-6">The 4 Types of Data Leakage:</p>

                {/* Type 1: Target Leakage */}
                <div className="bg-linear-to-r from-red-50 to-orange-50 rounded-2xl p-8 mb-6">
                  <h5 className="text-3xl font-black text-red-600 mb-4">1. Target Leakage 🎯</h5>
                  <p className="text-xl text-gray-700 leading-relaxed mb-4 font-medium">
                    Including features that <span className="font-black">won't be available at prediction time</span> or that contain information about the target.
                  </p>

                  <div className="bg-white rounded-xl p-6 mb-4">
                    <p className="text-lg font-black text-red-600 mb-3">❌ BAD Example: Hospital Readmission</p>
                    <p className="text-base text-gray-700 mb-2 font-medium">
                      <span className="font-black">Goal:</span> Predict if patient will be readmitted within 30 days
                    </p>
                    <p className="text-base text-gray-700 mb-2 font-medium">
                      <span className="font-black">Mistake:</span> Including "discharge_notes" as a feature
                    </p>
                    <p className="text-base text-gray-700 font-medium">
                      <span className="font-black">Problem:</span> Discharge notes are written AFTER readmission! They contain information about what happened later.
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-6 mb-4">
                    <p className="text-lg font-black text-red-600 mb-3">❌ BAD Example: Customer Churn</p>
                    <p className="text-base text-gray-700 mb-2 font-medium">
                      <span className="font-black">Goal:</span> Predict if customer will cancel subscription
                    </p>
                    <p className="text-base text-gray-700 mb-2 font-medium">
                      <span className="font-black">Mistake:</span> Including "cancellation_date" or "days_until_cancellation"
                    </p>
                    <p className="text-base text-gray-700 font-medium">
                      <span className="font-black">Problem:</span> This IS the target! Model gets 100% accuracy in training, 0% in production.
                    </p>
                  </div>

                  <div className="bg-green-50 rounded-xl p-6">
                    <p className="text-lg font-black text-green-600 mb-2">✅ Solution:</p>
                    <p className="text-base text-gray-700 font-medium">
                      Ask yourself: <span className="font-black">"Will this feature be available BEFORE I need to make a prediction?"</span> If no, exclude it!
                    </p>
                  </div>
                </div>

                {/* Type 2: Train-Test Contamination */}
                <div className="bg-linear-to-r from-orange-50 to-yellow-50 rounded-2xl p-8 mb-6">
                  <h5 className="text-3xl font-black text-orange-600 mb-4">2. Train-Test Contamination 🧪</h5>
                  <p className="text-xl text-gray-700 leading-relaxed mb-4 font-medium">
                    <span className="font-black">Preprocessing on combined train+test data</span> before splitting. Test set statistics leak into training.
                  </p>

                  <div className="bg-gray-900 rounded-2xl p-6 mb-4 font-mono">
                    <div className="text-red-400 mb-2 text-sm">❌ WRONG: Leakage!</div>
                    <div className="text-green-400 text-base mb-2">
                      <span className="text-blue-400">from</span> sklearn.preprocessing <span className="text-blue-400">import</span> StandardScaler
                    </div>
                    <div className="text-green-400 text-base mb-2">
                      scaler = StandardScaler()
                    </div>
                    <div className="text-green-400 text-base mb-4">
                      X_scaled = scaler.fit_transform(X)  <span className="text-gray-400"># Leakage! Test statistics leak</span>
                    </div>
                    <div className="text-green-400 text-base">
                      X_train, X_test = train_test_split(X_scaled)
                    </div>
                  </div>

                  <div className="bg-gray-900 rounded-2xl p-6 mb-4 font-mono">
                    <div className="text-green-400 mb-2 text-sm">✅ CORRECT: No leakage</div>
                    <div className="text-green-400 text-base mb-2">
                      X_train, X_test = train_test_split(X)  <span className="text-gray-400"># Split FIRST</span>
                    </div>
                    <div className="text-green-400 text-base mb-2">
                      scaler = StandardScaler()
                    </div>
                    <div className="text-green-400 text-base mb-2">
                      X_train_scaled = scaler.fit_transform(X_train)  <span className="text-gray-400"># Fit on train only</span>
                    </div>
                    <div className="text-green-400 text-base">
                      X_test_scaled = scaler.transform(X_test)  <span className="text-gray-400"># Transform test (no fit!)</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-6">
                    <p className="text-lg font-black text-orange-600 mb-3">Common Preprocessing Mistakes:</p>
                    <div className="space-y-2">
                      <p className="text-base text-gray-700 font-medium">
                        <span className="font-black text-xl text-orange-600">•</span> Scaling/normalizing before split
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        <span className="font-black text-xl text-orange-600">•</span> Feature selection on full dataset
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        <span className="font-black text-xl text-orange-600">•</span> Imputing missing values using global statistics
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        <span className="font-black text-xl text-orange-600">•</span> PCA/dimensionality reduction on combined data
                      </p>
                    </div>
                  </div>
                </div>

                {/* Type 3: Temporal Leakage */}
                <div className="bg-linear-to-r from-yellow-50 to-green-50 rounded-2xl p-8 mb-6">
                  <h5 className="text-3xl font-black text-yellow-600 mb-4">3. Temporal Leakage ⏰</h5>
                  <p className="text-xl text-gray-700 leading-relaxed mb-4 font-medium">
                    Training on <span className="font-black">future data to predict the past</span>. Not respecting time ordering in time series problems.
                  </p>

                  <div className="bg-white rounded-xl p-6 mb-4">
                    <p className="text-lg font-black text-yellow-600 mb-3">❌ BAD Example: Stock Price Prediction</p>
                    <p className="text-base text-gray-700 mb-2 font-medium">
                      <span className="font-black">Mistake:</span> Random train/test split on time series data
                    </p>
                    <p className="text-base text-gray-700 mb-2 font-medium">
                      Result: Model trains on 2023 data to predict 2022 prices → Unrealistic performance
                    </p>
                    <p className="text-base text-gray-700 font-medium">
                      <span className="font-black">Correct:</span> Train on 2020-2022, test on 2023 (chronological split)
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-6">
                    <p className="text-lg font-black text-yellow-600 mb-3">❌ BAD Example: Sales Forecasting</p>
                    <p className="text-base text-gray-700 mb-2 font-medium">
                      Creating features using <span className="font-black">rolling windows that include future data</span>
                    </p>
                    <p className="text-base text-gray-700 font-medium">
                      Example: "average_sales_next_7_days" as a feature → this is the future!
                    </p>
                  </div>
                </div>

                {/* Type 4: Duplication Leakage */}
                <div className="bg-linear-to-r from-green-50 to-blue-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-green-600 mb-4">4. Duplication Leakage 👥</h5>
                  <p className="text-xl text-gray-700 leading-relaxed mb-4 font-medium">
                    The <span className="font-black">same data point appears in both train and test</span> sets, or near-duplicates across sets.
                  </p>

                  <div className="bg-white rounded-xl p-6 mb-4">
                    <p className="text-lg font-black text-green-600 mb-3">❌ BAD Example: Customer Transactions</p>
                    <p className="text-base text-gray-700 mb-2 font-medium">
                      Same customer has transactions in both train and test
                    </p>
                    <p className="text-base text-gray-700 mb-2 font-medium">
                      Model memorizes customer patterns → inflated accuracy
                    </p>
                    <p className="text-base text-gray-700 font-medium">
                      <span className="font-black">Correct:</span> Split by customer_id, not by transactions
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-6">
                    <p className="text-lg font-black text-green-600 mb-3">How to Detect:</p>
                    <div className="bg-gray-100 rounded-lg p-4 font-mono text-sm">
                      <div className="text-green-600 mb-2">
                        <span className="text-gray-400"># Check for duplicate IDs</span>
                      </div>
                      <div className="text-green-600 mb-2">
                        train_ids = <span className="text-blue-600">set</span>(train_df[<span className="text-orange-600">'id'</span>])
                      </div>
                      <div className="text-green-600 mb-2">
                        test_ids = <span className="text-blue-600">set</span>(test_df[<span className="text-orange-600">'id'</span>])
                      </div>
                      <div className="text-green-600">
                        overlap = train_ids & test_ids  <span className="text-gray-400"># Should be empty!</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* OTHER COMMON PITFALLS */}
              <div className="bg-white rounded-3xl p-10 shadow-2xl">
                <h4 className="text-5xl font-black text-purple-600 mb-8">🔥 Other Critical Pitfalls</h4>

                {/* Class Imbalance */}
                <div className="bg-purple-50 rounded-2xl p-8 mb-6">
                  <h5 className="text-3xl font-black text-purple-600 mb-4">Ignoring Class Imbalance</h5>
                  <p className="text-xl text-gray-700 leading-relaxed mb-4 font-medium">
                    <span className="font-black">Problem:</span> 99% accuracy on a 99:1 imbalanced dataset is meaningless!
                  </p>
                  <div className="bg-white rounded-xl p-6 mb-4">
                    <p className="text-lg text-gray-700 mb-2 font-medium">
                      Dataset: 9,900 non-fraud, 100 fraud transactions
                    </p>
                    <p className="text-lg text-gray-700 mb-2 font-medium">
                      Dumb model: Always predict "not fraud" → 99% accuracy!
                    </p>
                    <p className="text-lg text-red-600 font-black">
                      But catches ZERO fraud cases!
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6">
                    <p className="text-lg font-black text-green-600 mb-2">✅ Solutions:</p>
                    <div className="space-y-2">
                      <p className="text-base text-gray-700 font-medium">
                        • Use stratified splitting (train_test_split with stratify=y)
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        • Apply SMOTE or class weights
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        • Use appropriate metrics (Precision, Recall, F1, not Accuracy!)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Overfitting to Validation Set */}
                <div className="bg-blue-50 rounded-2xl p-8 mb-6">
                  <h5 className="text-3xl font-black text-blue-600 mb-4">Overfitting to Validation Set</h5>
                  <p className="text-xl text-gray-700 leading-relaxed mb-4 font-medium">
                    <span className="font-black">Problem:</span> Tuning hyperparameters by repeatedly checking test set performance.
                  </p>
                  <div className="bg-white rounded-xl p-6 mb-4">
                    <p className="text-lg text-gray-700 mb-2 font-medium">
                      You try 100 different hyperparameter combinations
                    </p>
                    <p className="text-lg text-gray-700 mb-2 font-medium">
                      Each time you check test set accuracy and pick the best
                    </p>
                    <p className="text-lg text-red-600 font-black">
                      You've now overfit to the test set through trial and error!
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6">
                    <p className="text-lg font-black text-green-600 mb-2">✅ Solution:</p>
                    <p className="text-base text-gray-700 font-medium">
                      Use proper <span className="font-black">train/validation/test</span> split or <span className="font-black">cross-validation</span>. Test set should only be used ONCE at the very end!
                    </p>
                  </div>
                </div>

                {/* Feature Engineering Gone Wrong */}
                <div className="bg-orange-50 rounded-2xl p-8 mb-6">
                  <h5 className="text-3xl font-black text-orange-600 mb-4">Feature Engineering Gone Wrong</h5>
                  <p className="text-xl text-gray-700 leading-relaxed mb-4 font-medium">
                    Creating features that are just <span className="font-black">transformations of the target</span> or use future information.
                  </p>
                  <div className="bg-white rounded-xl p-6">
                    <p className="text-lg font-black text-orange-600 mb-3">❌ Examples:</p>
                    <div className="space-y-2">
                      <p className="text-base text-gray-700 font-medium">
                        • "is_high_value_customer" derived from "lifetime_value" (which is the target)
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        • "average_future_purchases" using data from after the prediction date
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        • "customer_churn_risk_score" from a lookup table built on the full dataset
                      </p>
                    </div>
                  </div>
                </div>

                {/* Ignoring Production Reality */}
                <div className="bg-red-50 rounded-2xl p-8">
                  <h5 className="text-3xl font-black text-red-600 mb-4">Ignoring Production Reality</h5>
                  <p className="text-xl text-gray-700 leading-relaxed mb-4 font-medium">
                    Training on <span className="font-black">clean, perfect data</span> but deploying to messy real-world conditions.
                  </p>
                  <div className="bg-white rounded-xl p-6">
                    <div className="space-y-3">
                      <p className="text-base text-gray-700 font-medium">
                        <span className="font-black text-xl text-red-600">•</span> Training: Carefully curated dataset with no missing values
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        <span className="font-black text-xl text-red-600">•</span> Production: Real users enter garbage data, skip fields, use special characters
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        <span className="font-black text-xl text-red-600">•</span> Training: Unlimited compute time
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        <span className="font-black text-xl text-red-600">•</span> Production: Need predictions in &lt;100ms
                      </p>
                      <p className="text-base text-gray-700 font-medium">
                        <span className="font-black text-xl text-red-600">•</span> Model crashes or performs terribly!
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Golden Rule */}
              <div className="bg-linear-to-r from-yellow-400 via-orange-400 to-red-400 rounded-3xl p-10 shadow-2xl">
                <div className="text-center">
                  <h4 className="text-5xl font-black text-white mb-6">
                    🏆 The Golden Rule of ML
                  </h4>
                  <p className="text-3xl text-white font-black leading-relaxed">
                    "Your test set must represent the EXACT conditions your model will face in production. If training is easier than production, you have leakage."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 7: Model Deployment */}
          <div className="mb-20">
            <div className="flex items-start mb-10">
              <div
                className={`text-8xl font-black bg-linear-to-r ${module.color} bg-clip-text text-transparent mr-6`}
              >
                7
              </div>
              <div className="flex-1">
                <h3 className="text-5xl font-black text-gray-900 mb-6">
                  Model Deployment 🚀
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                  Your model is trained and evaluated—now make it{" "}
                  <span className="font-black text-blue-600">
                    available to users
                  </span>
                  ! Deployment turns your notebook into a real product.
                </p>
              </div>
            </div>

            <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-3xl p-10 mb-10">
              <h4 className="text-4xl font-black text-gray-900 mb-6">
                Deployment Options
              </h4>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">REST API:</span>{" "}
                  Flask/FastAPI web service that accepts requests
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">
                    Cloud Platforms:
                  </span>{" "}
                  AWS SageMaker, Google AI Platform, Azure ML
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">
                    Batch Predictions:
                  </span>{" "}
                  Run on schedule for millions of records
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">
                    Edge Deployment:
                  </span>{" "}
                  On mobile devices or IoT sensors
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-blue-600">•</span>{" "}
                  <span className="font-black text-blue-600">Real-time:</span>{" "}
                  Sub-second predictions for live traffic
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-3xl p-10 mb-10 shadow-2xl">
              <h4 className="text-3xl font-black text-white mb-6">
                📝 Simple Flask API Deployment
              </h4>
              <div className="bg-gray-800 rounded-2xl p-8 font-mono">
                <div className="text-xl text-blue-400 mb-2">
                  from flask <span className="text-blue-400">import</span>{" "}
                  Flask, request, jsonify
                </div>
                <div className="text-xl text-blue-400 mb-2">import joblib</div>
                <div className="text-xl text-blue-400 mb-4">
                  import pandas <span className="text-blue-400">as</span> pd
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Load trained model
                </div>
                <div className="text-xl text-green-400 mb-2">
                  model = joblib.load(
                  <span className="text-yellow-400">'churn_model.pkl'</span>)
                </div>
                <div className="text-xl text-green-400 mb-4">
                  app = Flask(__name__)
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Create prediction endpoint
                </div>
                <div className="text-xl text-green-400 mb-2">
                  @app.route(<span className="text-yellow-400">'/predict'</span>
                  , methods=[<span className="text-yellow-400">'POST'</span>])
                </div>
                <div className="text-xl text-green-400 mb-2">
                  <span className="text-blue-400">def</span> predict():
                </div>
                <div className="text-xl text-green-400 mb-2 ml-8">
                  data = request.get_json()
                </div>
                <div className="text-xl text-green-400 mb-2 ml-8">
                  df = pd.DataFrame([data])
                </div>
                <div className="text-xl text-green-400 mb-2 ml-8">
                  prediction = model.predict(df)[
                  <span className="text-purple-400">0</span>]
                </div>
                <div className="text-xl text-green-400 mb-2 ml-8">
                  probability = model.predict_proba(df)[
                  <span className="text-purple-400">0</span>][
                  <span className="text-purple-400">1</span>]
                </div>
                <div className="text-xl text-green-400 mb-4 ml-8">
                  <span className="text-blue-400">return</span>{" "}
                  jsonify(&#123;'churn': bool(prediction), 'probability':
                  float(probability)&#125;)
                </div>
                <div className="text-xl text-green-400">
                  app.run(host=
                  <span className="text-yellow-400">'0.0.0.0'</span>, port=
                  <span className="text-purple-400">5000</span>)
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-linear-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200">
                <h4 className="text-3xl font-black text-purple-600 mb-4">
                  💾 Save Your Model
                </h4>
                <div className="bg-white rounded-xl p-6 font-mono text-lg">
                  <div className="text-green-600 mb-2">
                    <span className="text-blue-600">import</span> joblib
                  </div>
                  <div className="text-green-600">
                    joblib.dump(model,{" "}
                    <span className="text-orange-600">'model.pkl'</span>)
                  </div>
                </div>
              </div>
              <div className="bg-linear-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 border-2 border-cyan-200">
                <h4 className="text-3xl font-black text-cyan-600 mb-4">
                  📦 Load Later
                </h4>
                <div className="bg-white rounded-xl p-6 font-mono text-lg">
                  <div className="text-green-600 mb-2">
                    <span className="text-blue-600">import</span> joblib
                  </div>
                  <div className="text-green-600">
                    model = joblib.load(
                    <span className="text-orange-600">'model.pkl'</span>)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 8: Monitoring & Maintenance */}
          <div className="mb-20">
            <div className="flex items-start mb-10">
              <div
                className={`text-8xl font-black bg-linear-to-r ${module.color} bg-clip-text text-transparent mr-6`}
              >
                8
              </div>
              <div className="flex-1">
                <h3 className="text-5xl font-black text-gray-900 mb-6">
                  Monitoring & Maintenance 📡
                </h3>
                <p className="text-3xl text-gray-700 leading-relaxed mb-8 font-medium">
                  Deployment isn't the end—it's the{" "}
                  <span className="font-black text-red-600">beginning</span>!
                  Models degrade over time as the world changes. You need{" "}
                  <span className="font-black text-purple-600">
                    continuous monitoring
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="bg-linear-to-br from-red-50 to-orange-50 rounded-3xl p-10 mb-10">
              <h4 className="text-4xl font-black text-gray-900 mb-6">
                What to Monitor
              </h4>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">
                    Model Performance:
                  </span>{" "}
                  Are accuracy/precision/recall dropping?
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">Data Drift:</span>{" "}
                  Is incoming data different from training data?
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">
                    Prediction Distribution:
                  </span>{" "}
                  Sudden spike in churn predictions?
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">
                    System Health:
                  </span>{" "}
                  Latency, throughput, error rates
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-red-600">•</span>{" "}
                  <span className="font-black text-red-600">
                    Business Impact:
                  </span>{" "}
                  Is the model actually saving money/making money?
                </p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-3xl p-10 mb-10 shadow-2xl">
              <h4 className="text-3xl font-black text-white mb-6">
                📝 Simple Monitoring Code
              </h4>
              <div className="bg-gray-800 rounded-2xl p-8 font-mono">
                <div className="text-xl text-gray-400 mb-4">
                  # Track predictions and actuals
                </div>
                <div className="text-xl text-green-400 mb-2">
                  predictions_log = []
                </div>
                <div className="text-xl text-green-400 mb-4">
                  actuals_log = []
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # After each prediction
                </div>
                <div className="text-xl text-green-400 mb-2">
                  predictions_log.append(&#123;'timestamp': datetime.now(),
                  'prediction': pred&#125;)
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # When ground truth arrives
                </div>
                <div className="text-xl text-green-400 mb-4">
                  actuals_log.append(&#123;'timestamp': datetime.now(),
                  'actual': actual&#125;)
                </div>
                <div className="text-xl text-gray-400 mb-4">
                  # Weekly performance check
                </div>
                <div className="text-xl text-green-400 mb-2">
                  recent_accuracy = accuracy_score(actuals_log[-
                  <span className="text-purple-400">1000</span>:],
                  predictions_log[-<span className="text-purple-400">1000</span>
                  :])
                </div>
                <div className="text-xl text-green-400 mb-4">
                  <span className="text-blue-400">if</span> recent_accuracy &lt;{" "}
                  <span className="text-purple-400">0.75</span>:
                </div>
                <div className="text-xl text-green-400 ml-8 mb-2">
                  send_alert(
                  <span className="text-yellow-400">
                    "Model performance degraded! Retrain needed."
                  </span>
                  )
                </div>
                <div className="text-xl text-gray-400 mb-4 mt-6">
                  # Check for data drift
                </div>
                <div className="text-xl text-green-400 mb-2">
                  current_data_mean = recent_data[
                  <span className="text-yellow-400">'feature'</span>].mean()
                </div>
                <div className="text-xl text-green-400 mb-2">
                  training_data_mean = training_data[
                  <span className="text-yellow-400">'feature'</span>].mean()
                </div>
                <div className="text-xl text-green-400 mb-2">
                  drift = abs(current_data_mean - training_data_mean) /
                  training_data_mean
                </div>
                <div className="text-xl text-green-400">
                  <span className="text-blue-400">if</span> drift &gt;{" "}
                  <span className="text-purple-400">0.2</span>:{" "}
                  <span className="text-gray-400"># 20% drift</span>
                </div>
                <div className="text-xl text-green-400 ml-8">
                  send_alert(
                  <span className="text-yellow-400">
                    "Data drift detected!"
                  </span>
                  )
                </div>
              </div>
            </div>

            <div className="bg-red-50 border-l-8 border-red-500 rounded-r-2xl p-8 mb-10">
              <h4 className="text-3xl font-black text-red-600 mb-4">
                🔥 Model Decay is Real!
              </h4>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium mb-4">
                Models trained on 2023 data won't work well in 2025 because:
              </p>
              <div className="ml-8 space-y-4">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-3xl text-red-600">•</span>{" "}
                  User behavior changes (new trends, new competitors)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-3xl text-red-600">•</span>{" "}
                  Economic conditions shift (inflation, recession)
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-3xl text-red-600">•</span>{" "}
                  Product features evolve (new pricing, new services)
                </p>
              </div>
              <p className="text-2xl text-gray-700 leading-relaxed font-medium mt-6">
                <span className="font-black">Solution:</span> Retrain regularly
                (monthly/quarterly) with fresh data!
              </p>
            </div>

            <div className="bg-linear-to-br from-green-50 to-emerald-50 rounded-3xl p-10">
              <h4 className="text-4xl font-black text-green-600 mb-6">
                ✅ MLOps Best Practices
              </h4>
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black">Version everything:</span> Code,
                  data, models, configs
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black">Automate retraining:</span>{" "}
                  Scheduled pipelines for fresh models
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black">A/B testing:</span> Compare new
                  model vs old before full rollout
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black">Rollback capability:</span> Quick
                  revert if new model fails
                </p>
                <p className="text-2xl text-gray-700 leading-relaxed font-medium">
                  <span className="font-black text-4xl text-green-600">•</span>{" "}
                  <span className="font-black">Document everything:</span> Model
                  cards, data cards, decision logs
                </p>
              </div>
            </div>
          </div>

          {/* Pipeline Summary */}
          <div className="mb-20">
            <div className="bg-linear-to-br from-purple-100 via-pink-100 to-orange-100 rounded-3xl p-12 shadow-2xl">
              <h3 className="text-5xl font-black text-gray-900 mb-8 text-center">
                🎯 The Complete ML Pipeline
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                  <div className="text-5xl mb-4">📊</div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">
                    Collect
                  </h4>
                  <p className="text-lg text-gray-600">Gather quality data</p>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                  <div className="text-5xl mb-4">🧹</div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">
                    Clean
                  </h4>
                  <p className="text-lg text-gray-600">
                    Handle missing/bad data
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                  <div className="text-5xl mb-4">🔍</div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">
                    Explore
                  </h4>
                  <p className="text-lg text-gray-600">Understand patterns</p>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                  <div className="text-5xl mb-4">⚙️</div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">
                    Engineer
                  </h4>
                  <p className="text-lg text-gray-600">Create features</p>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                  <div className="text-5xl mb-4">🎓</div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">
                    Train
                  </h4>
                  <p className="text-lg text-gray-600">Build models</p>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                  <div className="text-5xl mb-4">📈</div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">
                    Evaluate
                  </h4>
                  <p className="text-lg text-gray-600">Measure performance</p>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                  <div className="text-5xl mb-4">🚀</div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">
                    Deploy
                  </h4>
                  <p className="text-lg text-gray-600">Ship to production</p>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
                  <div className="text-5xl mb-4">📡</div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">
                    Monitor
                  </h4>
                  <p className="text-lg text-gray-600">Track & maintain</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`bg-linear-to-br ${module.color} rounded-3xl p-16 text-center shadow-2xl`}
        >
          <h2 className="text-6xl font-black text-white mb-8">
            🎉 You've Completed Introduction to ML!
          </h2>
          <p className="text-3xl text-white/90 mb-6 font-semibold max-w-4xl mx-auto leading-relaxed">
            You now understand what ML is, the types of ML, and the complete
            pipeline from data to deployment!
          </p>
          <p className="text-2xl text-white/80 mb-10 max-w-3xl mx-auto">
            Ready to dive deeper? Explore specific algorithms in the Machine
            Learning module, or learn about Neural Networks in Deep Learning.
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <motion.a
              href="/modules/machine-learning"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-gray-900 text-2xl font-bold px-10 py-5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Machine Learning →
            </motion.a>
            <motion.a
              href="/"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/20 backdrop-blur-sm border-2 border-white text-white text-2xl font-bold px-10 py-5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              ← Back to Home
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-gray-200 mt-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">
          <p className="text-2xl text-gray-600 font-bold">
            ML Learning Hub - Introduction to ML Complete ✅
          </p>
          <p className="text-xl text-gray-500 mt-2">
            3 Parts • 8-Step Pipeline • Ready for Deep Dive
          </p>
        </div>
      </footer>
    </div>
  );
}
