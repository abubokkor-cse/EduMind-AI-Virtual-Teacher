# EduMind — AI Virtual Teacher 🎓

> **World's First Emotionally Intelligent AI Teaching Companion**  
> Powered by Gemini 3 Flash • Gemini 3 Pro Image • Gemini Live API

<div align="center">

[![Gemini 3](https://img.shields.io/badge/Powered%20by-Gemini%203-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

</div>

<table width="100%">
  <tr>
    <td width="50%" align="center"><img src="assets/images/sirAbubokkor.png" alt="Sir Abubokkor" width="100%"/></td>
    <td width="50%" align="center"><img src="assets/images/mam.png" alt="Ma'am Queen" width="100%"/></td>
  </tr>
  <tr>
    <td align="center"><b>Sir Abubokkor</b><br/>Male Teacher</td>
    <td align="center"><b>Ma'am Queen</b><br/>Female Teacher</td>
  </tr>
</table>

---

## 📖 Description

**260 million children lack quality education.** In Bangladesh, 18 million students face a ৳60,000-180,000/year tutoring crisis — families spend 20-30% of income just on tutors. Current AI tools are smart but feel cold. Students need a teacher they can *see, hear, and feel*.

**EduMind is a 3D AI teacher with real emotions — powered by Gemini 3.** Not a chatbot — a virtual teacher in a classroom with facial expressions, gestures, and human-like voice using Gemini's Live API for real-time adaptive learning.

### 🎯 Advanced AI Architecture

EduMind leverages the **complete Gemini 3 model family** for multimodal teaching:

| Model | Use Case | Features |
|-------|----------|----------|
| **Gemini 3 Flash Preview** | Chat, Quiz, Research modes | 1M token context for entire curricula |
| **Gemini 3 Pro Image** | Visual diagram generation | Accurate Bengali text rendering |
| **Gemini 2.5 Flash Native Audio** | Real-time voice | Live API with <1200ms latency |

**Beyond Simple Chatbots:** An autonomous teaching agent that orchestrates multiple AI models with Bayesian Knowledge Tracing for personalized adaptive learning.

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🎭 **Dual 3D Avatars** | Choose Sir or Ma'am — 8 emotions + 8 gestures |
| 🗣️ **Voice-First (Gemini Live API)** | Real-time voice with <1200ms latency |
| 📚 **5 Learning Modes** | Chat, Quiz, Image, Research, Curriculum |
| 🧠 **Adaptive Learning** | BKT algorithm tracks mastery (85% accuracy) |
| 🌍 **50+ Languages** | Google Cloud TTS for natural voice |
| 🖼️ **AI Images** | Bengali diagrams via Gemini 3 Pro Image |
| 💰 **Affordable** | ৳0.33/session (30× cheaper than tutors) |

---

## � Mobile Friendly

<table width="100%">
  <tr>
    <td width="33%" align="center"><img src="assets/images/sir_mobile.jpg" alt="Sir Mobile" width="100%"/></td>
    <td width="33%" align="center"><img src="assets/images/mam_mobile.jpg" alt="Ma'am Mobile" width="100%"/></td>
    <td width="33%" align="center"><img src="assets/images/madam_mobile.jpg" alt="Madam Mobile" width="100%"/></td>
  </tr>
</table>

---

## �📝 Smart Quiz System

<table>
  <tr>
    <td width="50%"><img src="assets/images/first_quize.png" alt="Quiz Conversation" /></td>
    <td width="50%"><img src="assets/images/second_quize.png" alt="Quiz Questions" /></td>
  </tr>
  <tr>
    <td align="center"><b>Natural AI Conversation</b></td>
    <td align="center"><b>Professional Quiz Overlay</b></td>
  </tr>
</table>

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend - Student Interface"]
        A[3D Avatar Teacher<br/>Three.js]
        B[Chat Interface<br/>Text Input]
        B1[Continuous Voice<br/>Recognition 🎤]
        C[Settings<br/>Teacher Personalization]
        D[Login/Signup<br/>User Profile]
    end

    subgraph Core["Core Application"]
        E[Message Handler]
        F[Intent Detector<br/>Auto-Detects Mode]
        G[Chat History<br/>Context Manager]
        H[Credit System<br/>Usage Tracking]
    end

    subgraph Modes["5 Learning Modes"]
        I1[Chat Mode<br/>General Q&A]
        I2[Quiz Mode<br/>MCQ Generation]
        I3[Image Mode<br/>Diagram Drawing]
        I4[Research Mode<br/>Deep Search]
        I5[Curriculum Mode<br/>NCTB/CBSE/Cambridge]
    end

    subgraph AI["AI Features"]
        J[Progress Tracker<br/>BKT Algorithm]
        K[RAG System<br/>Curriculum Search]
    end

    subgraph API["Gemini 3 API Services"]
        M[Gemini 3 Flash Preview<br/>Chat + Quiz + Research]
        N[Gemini 3 Pro Image<br/>Bengali Diagram Generation]
        O[Google Cloud TTS<br/>50+ Languages]
        P1[Gemini 2.5 Flash Audio<br/>Live API Voice]
    end

    subgraph Backend["Backend"]
        P[(Firebase<br/>Auth + Data)]
        Q[(IndexedDB<br/>Offline Cache)]
        R[Stripe<br/>Payments]
    end

    B --> E
    B1 --> E
    A --> E
    C --> A
    C --> O
    D --> P
    
    E --> F
    E --> G
    E --> H
    
    F --> I1
    F --> I2
    F --> I3
    F --> I4
    F --> I5
    
    I1 --> M
    I2 --> M
    I3 --> N
    I4 --> M
    I5 --> K
    
    G --> K
    G --> P
    
    I2 --> J
    J --> Q
    K --> P
    
    M --> A
    N --> A
    O --> A
    
    H --> R
    H --> P

    style A fill:#38bdf8
    style E fill:#10b981
    style F fill:#f97316
    style M fill:#ef4444
    style P fill:#8b5cf6
```

**Gemini 3 Powers:**
- 🎤 **Real-Time Voice (Gemini Live API)** - Continuous speech with instant interrupt (<500ms)
- 🤖 **Multi-Model Orchestration** - Smart routing between Flash, Pro Image, and Audio models
- 🎯 **Autonomous Teaching Agent** - Not just Q&A - full lesson planning with BKT feedback loops
- 📊 **1M Token Context** - Processes entire textbooks (NCTB Class 6-12) without chunking
- 🌍 **Multimodal Output** - Text → Speech (Google Cloud TTS 50+ languages) + Avatar emotion mapping
- 💰 **Production-Ready** - Firebase auth, Stripe payments, real user analytics

---

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/abubokkor-cse/EduMind-AI-Virtual-Teacher.git

# Navigate to project directory
cd EduMind-AI-Virtual-Teacher

# Install dependencies
npm install
```

### Environment Setup

Create a `.env` file with your API keys:

```env
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_TTS_API_KEY=your_google_tts_key
FIREBASE_CONFIG=your_firebase_config
STRIPE_SECRET_KEY=your_stripe_key
```

---

## 🚀 Usage

```bash
# Start development server
npm start
```

### Quick Start (2 Minutes)

1. Run `npm start` to start the server
2. Click **"Guest Mode"** (no signup needed)
3. Try voice: Click 🎤 and say *"Teach me Physics"*
4. Try quiz: Type *"Give me 5 MCQs on Newton's Laws"*
5. Try image: Type *"Draw a diagram of photosynthesis in Bengali"*

### API Usage Example

```javascript
// Multi-Model Orchestration
const GEMINI_MODELS = {
  chat: "gemini-3-flash-preview",       // 1M context window
  quiz: "gemini-3-flash-preview",       // Adaptive difficulty
  image: "gemini-3-pro-image-preview",  // Bengali text support
  voice: "gemini-2.5-flash-native-audio", // Live API <1200ms
  research: "gemini-3-flash-preview"    // Web search integration
};

// Smart Intent Detection → Model Routing
if (intent === 'quiz') model = GEMINI_MODELS.quiz
if (intent === 'image') model = GEMINI_MODELS.image

// BKT Algorithm Integration
updateMastery(topic, correctness) {
  P_know = bayesianUpdate(P_know, P_learn, P_slip)
  if (P_know < 0.6) generateEasierQuiz() // Adaptive!
}
```

---

## 📊 Tech Stack

```
AI Engine   🏆 Gemini 3 Flash Preview (Chat/Quiz/Research)
            🏆 Gemini 3 Pro Image (Bengali Diagrams)
            🏆 Gemini 2.5 Flash Native Audio (Live Voice API)
Frontend    Three.js (3D Avatars) • Vanilla JS • CSS3 Liquid Glass
Voice       Google Cloud TTS (50+ Languages) • Web Speech API
Algorithm   Bayesian Knowledge Tracing (BKT) - 85% accuracy
Backend     Firebase Auth • Firestore • IndexedDB (offline)
Payments    Stripe Integration • Credits System
Deployment  Vercel (Edge Functions) • CDN
```

---

## � Why Choose EduMind?

### Comparison with Existing Solutions

| Feature | EduMind | Generic AI Chatbot | Khan Academy | Private Tutors |
|---------|:-------:|:------------------:|:------------:|:--------------:|
| **Real-Time Voice** | ✅ Gemini Live API | ❌ Text only | ❌ Pre-recorded | ✅ Human |
| **Multi-Model AI** | ✅ 3 Gemini models | ❌ Single API | ❌ N/A | ❌ N/A |
| **Adaptive Learning** | ✅ BKT algorithm | ❌ No tracking | ⚠️ Basic | ✅ Expert |
| **Emotional AI** | ✅ 8 expressions | ❌ Text only | ❌ Video only | ✅ Human |
| **Bengali Support** | ✅ Native | ⚠️ Translation | ❌ English only | ✅ Native |
| **Cost/Session** | ৳0.33 | $0.50+ | Free (ads) | ৳500+ |
| **24/7 Availability** | ✅ Always on | ✅ Always on | ✅ Always on | ❌ Limited |

### Key Advantages

1. 🎯 **Autonomous Teaching System** - Not just Q&A, full lesson planning with memory
2. 🧠 **Adaptive Learning** - BKT algorithm personalizes difficulty in real-time
3. 🌍 **Social Impact** - Makes quality education accessible to 260M underserved students
4. 💰 **Affordable** - 30× cheaper than traditional tutoring
5. 🚀 **Production Ready** - Live platform serving real users

---

## 🎯 Roadmap

| Timeline | Milestone |
|----------|-----------|
| **Q1 2026** | Mobile apps, Parent dashboard |
| **Q2 2026** | 50,000 students, School pilots |
| **Q4 2026** | On-device AI (100% offline) |
| **2027+** | 1M students, Global expansion |

---

## 💰 Pricing

| Plan | Bangladesh | International |
|------|------------|---------------|
| Free | 30 min/day | 30 min/day |
| Starter | ৳299/mo | $9/mo |
| Premium | ৳599/mo | $19/mo |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines

- Follow existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

Free to use, modify, and distribute with attribution.

---

## 📧 Contact

**Maintainer:** Abu Bokkor  
**Email:** abubokkor.cse@gmail.com  
**GitHub:** [@abubokkor-cse](https://github.com/abubokkor-cse)

### Project Links

| Resource | Link |
|----------|------|
| 💻 **Source Code** | [GitHub Repository](https://github.com/abubokkor-cse/EduMind-AI-Virtual-Teacher) |
| 📱 **Documentation** | [Technical Docs](./TECHNICAL-DOCUMENTATION.md) |

---

<p align="center">
  <b>Built with ❤️ in Bangladesh</b><br/>
  <i>"Every child deserves a teacher who never gives up on them."</i>
</p>
