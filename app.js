/* ==========================================================================
   AI-901 Prep Hub — Interactive Application Logic
   Works 100% offline/locally via file:// with zero build tools required!
   ========================================================================== */

(function () {
  "use strict";

  const LS_KEY = "ai901_prep_state_v1";

  const defaultState = {
    lang: "en",
    theme: "light",
    completedModules: [],
    activeModule: 0,
    missedIds: [],
    bestScore: null
  };

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
      return { ...defaultState, ...saved };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function t(key) {
    const dict = window.AI901_I18N[state.lang] || window.AI901_I18N.en;
    return dict[key] !== undefined ? dict[key] : (window.AI901_I18N.en[key] || key);
  }

  function L(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.en || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmt(str) {
    return escapeHtml(str)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  /* ========================================================================
     Theme & Language Switching
     ======================================================================== */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === state.lang);
    });
  }

  function renderAll() {
    applyStaticI18n();
    renderProgressPill();
    renderSyllabus();
    renderTutorialSidebar();
    renderActiveTutorial();
    renderVideoChapters();
    renderCheatSheet();
    updateQuizConfigStats();
    if (!document.getElementById("quizWorkspace").classList.contains("hidden")) {
      renderCurrentQuestion();
      renderQuestionNavigator();
    } else if (!document.getElementById("quizResult").classList.contains("hidden") && lastScoreReport) {
      renderScoreReport(lastScoreReport);
    }
  }

  function renderProgressPill() {
    const total = window.AI901_TUTORIALS.length;
    const done = state.completedModules.length;
    const pct = Math.round((done / total) * 100);
    const pill = document.getElementById("overallProgressPill");
    if (pill) {
      pill.textContent = `${pct}% (${done}/${total})`;
    }
  }

  /* ========================================================================
     Syllabus Section
     ======================================================================== */
  function renderSyllabus() {
    const container = document.getElementById("syllabusContainer");
    if (!container) return;

    container.innerHTML = window.AI901_SYLLABUS.map((dom) => {
      const itemsHtml = dom.items.map((item) => {
        const isDone = state.completedModules.includes(item.id);
        const bullets = (item.bullets[state.lang] || item.bullets.en)
          .map((b) => `<li>${fmt(b)}</li>`).join("");
        return `
          <div class="syllabus-item ${isDone ? "done" : ""}">
            <div class="syllabus-item-top">
              <input type="checkbox" class="syllabus-check" data-mod-id="${item.id}" ${isDone ? "checked" : ""} aria-label="${escapeHtml(L(item.title))}" />
              <div class="syllabus-item-body">
                <div class="syllabus-item-title">${escapeHtml(L(item.title))}</div>
                <ul class="syllabus-bullets">${bullets}</ul>
                <button type="button" class="syllabus-jump" data-jump-mod="${item.modIndex}">${escapeHtml(t("jumpTutorial"))}</button>
              </div>
            </div>
          </div>
        `;
      }).join("");

      return `
        <div class="domain-card ${dom.cls}">
          <div class="domain-card-head">
            <div>
              <h3>${escapeHtml(L(dom.title))}</h3>
              <p>${escapeHtml(L(dom.sub))}</p>
            </div>
            <span class="weight-badge">${dom.weight}</span>
          </div>
          <div class="syllabus-list">${itemsHtml}</div>
        </div>
      `;
    }).join("");

    container.querySelectorAll(".syllabus-check").forEach((cb) => {
      cb.addEventListener("change", () => {
        toggleModuleComplete(cb.getAttribute("data-mod-id"), cb.checked);
      });
    });

    container.querySelectorAll(".syllabus-jump").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeModule = Number(btn.getAttribute("data-jump-mod"));
        saveState();
        renderTutorialSidebar();
        renderActiveTutorial();
        document.getElementById("tutorials").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function toggleModuleComplete(modId, forceState) {
    const idx = state.completedModules.indexOf(modId);
    const shouldAdd = forceState !== undefined ? forceState : idx === -1;
    if (shouldAdd && idx === -1) state.completedModules.push(modId);
    if (!shouldAdd && idx !== -1) state.completedModules.splice(idx, 1);
    saveState();
    renderProgressPill();
    renderSyllabus();
    renderTutorialSidebar();
    renderActiveTutorial();
  }

  /* ========================================================================
     Tutorial Sidebar & Interactive Screenshot Mockups
     ======================================================================== */
  function renderTutorialSidebar() {
    const sb = document.getElementById("tutorialSidebar");
    if (!sb) return;

    const d1 = window.AI901_TUTORIALS.filter((m) => m.domain === 1);
    const d2 = window.AI901_TUTORIALS.filter((m) => m.domain === 2);

    const makeTab = (mod, idx) => {
      const done = state.completedModules.includes(mod.id);
      const active = state.activeModule === idx;
      return `
        <button type="button" class="mod-tab ${active ? "active" : ""} ${done ? "completed" : ""}" data-mod-idx="${idx}">
          <span class="mod-num">${done ? "✓" : idx + 1}</span>
          <span>${escapeHtml(L(mod.shortTitle))}</span>
        </button>
      `;
    };

    sb.innerHTML = `
      <div class="sidebar-group-title">${escapeHtml(t("sidebarDom1"))}</div>
      <div class="mod-tabs-list">
        ${d1.map((m, i) => makeTab(m, i)).join("")}
      </div>
      <div class="sidebar-group-title" style="margin-top:8px;">${escapeHtml(t("sidebarDom2"))}</div>
      <div class="mod-tabs-list">
        ${d2.map((m, i) => makeTab(m, i + d1.length)).join("")}
      </div>
    `;

    sb.querySelectorAll(".mod-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeModule = Number(btn.getAttribute("data-mod-idx"));
        saveState();
        renderTutorialSidebar();
        renderActiveTutorial();
      });
    });
  }

  function renderMockup(type) {
    const lang = state.lang;
    if (type === "ml-flow") {
      const labels = {
        en: ["Training Phase (Offline)", "Historical Data", "ML Algorithm", "Trained Model (Frozen)", "Inference Phase (Live)", "New User Input", "Instant Prediction"],
        hi: ["Training चरण (ऑफ़लाइन)", "पुराना डेटा", "ML एल्गोरिथ्म", "तैयार मॉडल (फ़्रीज़)", "Inference चरण (लाइव)", "नया यूज़र इनपुट", "तुरंत उत्तर"],
        gu: ["Training તબક્કો (ઓફલાઇન)", "જૂનો ડેટા", "ML અલ્ગોરિધમ", "તૈયાર મોડલ (ફ્રીઝ)", "Inference તબક્કો (લાઈવ)", "નવું યુઝર ઇનપુટ", "તરત જવાબ"]
      }[lang];
      return `
        <div class="mockup-window">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <div class="mockup-url">diagram://ai-901/training-vs-inference</div>
            <span class="mockup-tag">DIAGRAM</span>
          </div>
          <div class="mockup-body">
            <div style="font-size:0.78rem; font-weight:800; color:var(--text-muted); margin-bottom:4px;">① ${labels[0]}</div>
            <div class="flow-diagram">
              <div class="flow-node"><strong>📊 ${labels[1]}</strong><span>Features + Labels</span></div>
              <div class="flow-arrow">→</div>
              <div class="flow-node"><strong>⚙️ ${labels[2]}</strong><span>Adjusts weights</span></div>
              <div class="flow-arrow">→</div>
              <div class="flow-node highlight"><strong>🧊 ${labels[3]}</strong><span>Saved artifact</span></div>
            </div>
            <div style="border-top:1px dashed var(--border-strong); margin:10px 0;"></div>
            <div style="font-size:0.78rem; font-weight:800; color:var(--emerald); margin-bottom:4px;">② ${labels[4]}</div>
            <div class="flow-diagram">
              <div class="flow-node"><strong>👤 ${labels[5]}</strong><span>Prompt / photo</span></div>
              <div class="flow-arrow">→</div>
              <div class="flow-node highlight"><strong>🧊 ${labels[3]}</strong><span>NO retraining!</span></div>
              <div class="flow-arrow">→</div>
              <div class="flow-node" style="border-color:var(--emerald);"><strong>✅ ${labels[6]}</strong><span>Output / token</span></div>
            </div>
          </div>
        </div>
      `;
    }

    if (type === "playground-sim") {
      const cap = {
        en: "Interactive Playground Simulator — Drag the sliders to see how parameters change AI output!",
        hi: "इंटरैक्टिव Playground सिम्युलेटर — स्लाइडर हिलाकर देखें कि पैरामीटर कैसे उत्तर बदलते हैं!",
        gu: "ઇન્ટરેક્ટિવ Playground સિમ્યુલેટર — સ્લાઇડર ફેરવીને જુઓ કે પેરામીટર જવાબ કેવી રીતે બદલે છે!"
      }[lang];
      return `
        <div class="mockup-window">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <div class="mockup-url">https://ai.azure.com/playground/chat?deployment=my-mini-gpt</div>
            <span class="mockup-tag">INTERACTIVE MOCKUP</span>
          </div>
          <div class="mockup-body">
            <div style="font-size:0.82rem; font-weight:700; color:var(--azure); margin-bottom:12px;">🧪 ${cap}</div>
            <div class="sim-grid">
              <div>
                <div class="sim-control" style="margin-bottom:14px;">
                  <label><span>Temperature</span> <span id="simTempVal">0.2</span></label>
                  <input type="range" id="simTemp" min="0" max="1" step="0.1" value="0.2" />
                </div>
                <div class="sim-control">
                  <label><span>Max Completion Tokens</span> <span id="simTokVal">40</span></label>
                  <input type="range" id="simTok" min="15" max="100" step="5" value="40" />
                </div>
              </div>
              <div class="sim-output" id="simPlaygroundOut"></div>
            </div>
          </div>
        </div>
      `;
    }

    if (type === "rai-pillars") {
      const data = [
        { icon: "⚖️", name: "Fairness", kw: { en: "No demographic bias", hi: "पक्षपात रहित परिणाम", gu: "પક્ષપાત વગરના પરિણામ" }, desc: { en: "Treat all groups equitably; test errors across age, gender & race.", hi: "सभी वर्गों के लिए समान और निष्पक्ष व्यवहार।", gu: "બધા જૂથો માટે સમાન અને નિષ્પક્ષ વ્યવહાર." } },
        { icon: "🛡️", name: "Reliability & Safety", kw: { en: "Stress-test & monitor", hi: "टेस्टिंग और निगरानी", gu: "ટેસ્ટિંગ અને મોનિટરિંગ" }, desc: { en: "Test under edge cases and keep monitoring in production.", hi: "विभिन्न स्थितियों में टेस्टिंग और लगातार मॉनिटरिंग।", gu: "વિવિધ પરિસ્થિતિઓમાં ટેસ્ટિંગ અને સતત મોનિટરિંગ." } },
        { icon: "🔒", name: "Privacy & Security", kw: { en: "Encryption + RBAC", hi: "एन्क्रिप्शन + RBAC", gu: "એન્ક્રિપ્શન + RBAC" }, desc: { en: "Protect personal data and restrict access to authorized roles.", hi: "निजी डेटा सुरक्षित रखें और पहुँच सीमित करें।", gu: "અંગત ડેટા સુરક્ષિત રાખો અને એક્સેસ મર્યાદિત કરો." } },
        { icon: "🌍", name: "Inclusiveness", kw: { en: "Languages + Accessibility", hi: "भाषाएँ + सुलभता", gu: "ભાષાઓ + સુલભતા" }, desc: { en: "Support multiple languages, screen readers & diverse abilities.", hi: "कई भाषाएँ और स्क्रीन रीडर सपोर्ट।", gu: "અનેક ભાષાઓ અને સ્ક્રીન રીડર સપોર્ટ." } },
        { icon: "🔍", name: "Transparency", kw: { en: "Explainable & disclose AI", hi: "स्पष्टीकरण और जानकारी", gu: "સ્પષ્ટતા અને માહિતી" }, desc: { en: "Tell users they are interacting with AI and document limits.", hi: "बताएँ कि यह AI है और इसकी सीमाएँ स्पष्ट करें।", gu: "જણાવો કે આ AI છે અને તેની મર્યાદાઓ સ્પષ્ટ કરો." } },
        { icon: "👤", name: "Accountability", kw: { en: "Human-in-the-loop", hi: "मानव जिम्मेदारी", gu: "માનવ જવાબદારી" }, desc: { en: "Humans stay responsible for reviewing and governing AI outcomes.", hi: "अंतिम निर्णय और समीक्षा की जिम्मेदारी इंसान की होती है।", gu: "અંતિમ નિર્ણય અને સમીક્ષાની જવાબદારી માણસની રહે છે." } }
      ];
      return `
        <div class="pillars-grid">
          ${data.map((p) => `
            <div class="pillar-card">
              <div style="font-size:1.3rem; margin-bottom:4px;">${p.icon}</div>
              <h5>${p.name}</h5>
              <p>${escapeHtml(p.desc[lang])}</p>
              <div class="pillar-kw">★ ${escapeHtml(p.kw[lang])}</div>
            </div>
          `).join("")}
        </div>
      `;
    }

    if (type === "foundry-portal") {
      const note = {
        en: "Portal Screenshot Mockup — Notice how Resource Name goes in Endpoint URL, while Deployment Name goes in model=",
        hi: "पोर्टल स्क्रीनशॉट — देखें कि Endpoint URL में Resource Name आता है और model= में Deployment Name!",
        gu: "પોર્ટલ સ્ક્રીનશૉટ — જુઓ કે Endpoint URL માં Resource Name આવે છે અને model= માં Deployment Name!"
      }[lang];
      return `
        <div class="mockup-window">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <div class="mockup-url">https://ai.azure.com/build/models/deployments/my-mini-gpt</div>
            <span class="mockup-tag">PORTAL SCREENSHOT</span>
          </div>
          <div class="mockup-body">
            <div style="font-size:0.8rem; color:var(--azure); font-weight:700; margin-bottom:10px;">🖥️ ${note}</div>
            <div class="foundry-mock-grid">
              <div class="foundry-mock-nav">
                <div style="font-weight:800; color:var(--text); margin-bottom:6px;">Microsoft Foundry</div>
                <div>📦 Model catalog</div>
                <div class="active">🚀 Models + endpoints</div>
                <div>🤖 Agents</div>
                <div>🧪 Playgrounds</div>
                <div>📄 Content Understanding</div>
              </div>
              <div class="foundry-mock-panel">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                  <strong>Deployment: <code>my-mini-gpt</code></strong>
                  <span class="chip chip-emerald">● Succeeded</span>
                </div>
                <div class="deploy-kv"><span class="k">Project</span><span><code>project1</code></span></div>
                <div class="deploy-kv"><span class="k">Resource (base_url)</span><span><code>resource1</code></span></div>
                <div class="deploy-kv"><span class="k">Base model</span><span><code>gpt-4.1-mini</code> <em style="color:var(--text-muted);">(not used in API call)</em></span></div>
                <div class="deploy-kv"><span class="k">Target URI</span><span style="word-break:break-all;"><code>https://resource1.openai.azure.com/openai/v1/</code></span></div>
                <div class="deploy-kv"><span class="k">Authentication</span><span>API Key / Microsoft Entra ID</span></div>
                <div class="deploy-kv"><span class="k">Fine-tuning needed?</span><span style="color:var(--emerald); font-weight:700;">No — Ready to deploy!</span></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (type === "tool-choice-sim") {
      const cap = {
        en: "Interactive Simulator — Click each `tool_choice` value to see how Agent1 behaves:",
        hi: "इंटरैक्टिव सिम्युलेटर — हर `tool_choice` पर क्लिक करके Agent1 का व्यवहार देखें:",
        gu: "ઇન્ટરેક્ટિવ સિમ્યુલેટર — દરેક `tool_choice` પર ક્લિક કરીને Agent1 નું વર્તન જુઓ:"
      }[lang];
      return `
        <div class="mockup-window">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <div class="mockup-url">foundry://agents/Agent1/config/tool_choice</div>
            <span class="mockup-tag">INTERACTIVE MOCKUP</span>
          </div>
          <div class="mockup-body">
            <div style="font-size:0.82rem; font-weight:700; color:var(--azure); margin-bottom:10px;">⚙️ ${cap}</div>
            <div class="pill-toggle-row">
              <button type="button" class="pill-toggle active" data-tc="auto">tool_choice = "auto"</button>
              <button type="button" class="pill-toggle" data-tc="none">tool_choice = "none"</button>
              <button type="button" class="pill-toggle" data-tc="required">tool_choice = "required"</button>
            </div>
            <div class="sim-output" id="tcSimOutput"></div>
          </div>
        </div>
      `;
    }

    if (type === "speech-flow") {
      return `
        <div class="mockup-window">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <div class="mockup-url">diagram://azure-speech-sdk-vs-voice-live</div>
            <span class="mockup-tag">ARCHITECTURE</span>
          </div>
          <div class="mockup-body">
            <div style="font-size:0.78rem; font-weight:800; color:var(--text-muted); margin-bottom:6px;">Classic Azure Speech SDK Pipeline</div>
            <div class="flow-diagram">
              <div class="flow-node highlight"><strong>🔌 SpeechConfig</strong><span>Key + Region</span></div>
              <div class="flow-arrow">→</div>
              <div class="flow-node"><strong>🎤 AudioConfig</strong><span>Mic / Input file</span></div>
              <div class="flow-arrow">→</div>
              <div class="flow-node"><strong>📝 SpeechRecognizer</strong><span>recognize_once()</span></div>
              <div class="flow-arrow">→</div>
              <div class="flow-node"><strong>🔊 SpeechSynthesizer</strong><span>AudioOutputConfig</span></div>
            </div>
            <div style="border-top:1px dashed var(--border-strong); margin:10px 0;"></div>
            <div style="font-size:0.78rem; font-weight:800; color:var(--emerald); margin-bottom:6px;">✨ Voice Live API (All-in-One Managed Experience)</div>
            <div class="flow-diagram">
              <div class="flow-node highlight" style="min-width:290px; border-color:var(--emerald); background:var(--emerald-light); color:var(--text);">
                <strong>🎙️ STT  +  🧠 LLM Reasoning  +  🔊 TTS</strong>
                <span>One unified low-latency endpoint!</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (type === "content-studio") {
      return `
        <div class="mockup-window">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <div class="mockup-url">https://ai.azure.com/tools/content-understanding/analyzers/invoice</div>
            <span class="mockup-tag">STUDIO SCREENSHOT</span>
          </div>
          <div class="mockup-body">
            <div class="sim-grid">
              <div class="foundry-mock-panel">
                <strong style="display:block; margin-bottom:6px;">📥 Input (4 Modalities)</strong>
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
                  <span class="chip">📄 PDF / Doc</span>
                  <span class="chip chip-indigo">🖼️ Image</span>
                  <span class="chip chip-teal">🎙️ Audio</span>
                  <span class="chip chip-amber">🎬 Video</span>
                </div>
                <div style="background:var(--bg); border:1px dashed var(--border-strong); border-radius:8px; padding:10px; font-size:0.8rem;">
                  <strong>Schema:</strong><br/>
                  • <code>vendor_name</code> (string)<br/>
                  • <code>invoice_total</code> (number)<br/>
                  • <code>line_items[]</code> (nested array)
                </div>
              </div>
              <div class="foundry-mock-panel" style="background:var(--surface-code); color:#e2e8f0; border-color:#1e293b;">
                <strong style="color:#7dd3fc; display:block; margin-bottom:6px;">📤 Output JSON (poller.result())</strong>
                <pre style="margin:0; font-family:var(--font-mono); font-size:0.78rem; line-height:1.5;">{
  <span style="color:#7dd3fc;">"status"</span>: <span style="color:#86efac;">"Succeeded"</span>,
  <span style="color:#7dd3fc;">"vendor_name"</span>: <span style="color:#86efac;">"Contoso Ltd"</span>,
  <span style="color:#7dd3fc;">"invoice_total"</span>: <span style="color:#fcd34d;">1450.00</span>,
  <span style="color:#7dd3fc;">"line_items"</span>: [
    { <span style="color:#7dd3fc;">"desc"</span>: <span style="color:#86efac;">"Cloud AI"</span>, <span style="color:#7dd3fc;">"qty"</span>: 2 }
  ]
}</pre>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return "";
  }

  function wireInteractiveMockups() {
    // Playground slider simulator
    const tempEl = document.getElementById("simTemp");
    const tokEl = document.getElementById("simTok");
    const outEl = document.getElementById("simPlaygroundOut");
    if (tempEl && tokEl && outEl) {
      const updateSim = () => {
        const temp = parseFloat(tempEl.value);
        const tok = parseInt(tokEl.value, 10);
        document.getElementById("simTempVal").textContent = temp.toFixed(1);
        document.getElementById("simTokVal").textContent = String(tok);

        let text = "";
        if (temp <= 0.3) {
          text = "Azure AI Fundamentals (AI-901) verifies core knowledge of AI workloads, Responsible AI principles, and deploying solutions using Microsoft Foundry.";
        } else if (temp <= 0.7) {
          text = "AI-901 is your launchpad into Azure AI! You'll explore machine learning basics, generative AI, and hands-on agent building with Microsoft Foundry.";
        } else {
          text = "Picture AI-901 as your passport to the cloud cosmos—where neural sparks meet Microsoft Foundry magic to craft vision, voice, and smart agents!";
        }
        const words = text.split(" ");
        const maxWords = Math.max(6, Math.round(tok * 0.45));
        const clipped = words.length > maxWords ? words.slice(0, maxWords).join(" ") + " …" : text;
        const costTag = tok <= 35 ? "💰 Low Cost" : tok <= 70 ? "💰 Moderate Cost" : "💰 Higher Cost";
        outEl.innerHTML = `<div style="font-size:0.74rem; color:var(--text-muted); margin-bottom:5px;"><strong>Mode:</strong> ${temp <= 0.3 ? "Predictable / Factual" : temp <= 0.7 ? "Balanced" : "Creative"} &nbsp;|&nbsp; ${costTag}</div><div>${escapeHtml(clipped)}</div>`;
      };
      tempEl.addEventListener("input", updateSim);
      tokEl.addEventListener("input", updateSim);
      updateSim();
    }

    // tool_choice simulator
    const tcOut = document.getElementById("tcSimOutput");
    if (tcOut) {
      const tcMsgs = {
        auto: {
          en: "<strong>Behavior (Default):</strong> Agent1 reads the prompt and <em>decides for itself</em> whether to answer directly with text or invoke a tool (e.g., Azure Function).",
          hi: "<strong>व्यवहार (डिफ़ॉल्ट):</strong> Agent1 प्रॉम्प्ट पढ़कर <em>खुद तय करता है</em> कि सीधे टेक्स्ट उत्तर देना है या टूल कॉल करना है।",
          gu: "<strong>વર્તન (ડિફોલ્ટ):</strong> Agent1 પ્રોમ્પ્ટ વાંચીને <em>પોતે નક્કી કરે છે</em> કે સીધો જવાબ આપવો કે ટૂલ કોલ કરવું."
        },
        none: {
          en: "<strong>Behavior (Disabled):</strong> ALL tools are <em>blocked</em>. Agent1 is forced to reply with text only — it does NOT get to decide.",
          hi: "<strong>व्यवहार (बंद):</strong> सभी टूल <em>पूरी तरह बंद</em> हैं। Agent1 केवल टेक्स्ट में उत्तर देगा।",
          gu: "<strong>વર્તન (બંધ):</strong> બધા ટૂલ <em>સંપૂર્ણ બંધ</em> છે. Agent1 ફક્ત ટેક્સ્ટમાં જવાબ આપશે."
        },
        required: {
          en: "<strong>Behavior (Mandatory):</strong> Agent1 <em>MUST call at least one tool</em> during every run before returning a final reply. Exam answer for 'always call Azure Function'!",
          hi: "<strong>व्यवहार (अनिवार्य):</strong> Agent1 को हर बार <em>कम से कम एक टूल कॉल करना ज़रूरी</em> है। परीक्षा में 'always call Azure Function' का सही उत्तर!",
          gu: "<strong>વર્તન (ફરજિયાત):</strong> Agent1 એ દરેક વખતે <em>ઓછામાં ઓછું એક ટૂલ કોલ કરવું જ પડશે</em>. પરીક્ષામાં 'always call Azure Function' નો સાચો જવાબ!"
        }
      };
      const setTc = (mode) => {
        document.querySelectorAll(".pill-toggle[data-tc]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-tc") === mode);
        });
        tcOut.innerHTML = tcMsgs[mode][state.lang] || tcMsgs[mode].en;
      };
      document.querySelectorAll(".pill-toggle[data-tc]").forEach((b) => {
        b.addEventListener("click", () => setTc(b.getAttribute("data-tc")));
      });
      setTc("auto");
    }
  }

  function renderActiveTutorial() {
    const container = document.getElementById("tutorialContent");
    if (!container) return;
    const mod = window.AI901_TUTORIALS[state.activeModule] || window.AI901_TUTORIALS[0];
    const isDone = state.completedModules.includes(mod.id);
    const total = window.AI901_TUTORIALS.length;

    const imageHtml = mod.image ? `
      <figure class="tut-visual-img">
        <img src="${mod.image.src}" alt="${escapeHtml(L(mod.title))}" loading="lazy" />
        <figcaption class="tut-visual-caption">${escapeHtml(L(mod.image.caption))}</figcaption>
      </figure>
    ` : "";

    const mockupHtml = mod.mockupType ? renderMockup(mod.mockupType) : "";

    const sectionsHtml = (mod.sections || []).map((sec) => {
      let body = "";
      if (sec.cards) {
        body += `<div class="concept-grid">${sec.cards.map((c) => `
          <div class="concept-card">
            <div class="c-icon">${c.icon}</div>
            <h5>${escapeHtml(L(c.title))}</h5>
            <p>${escapeHtml(L(c.text))}</p>
          </div>
        `).join("")}</div>`;
      }
      if (sec.table) {
        const headers = sec.table.headers[state.lang] || sec.table.headers.en;
        const rows = sec.table.rows.map((r) => {
          const cols = r[state.lang] || r.en;
          return `<tr>${cols.map((col, ci) => `<td>${ci === 0 ? `<strong>${escapeHtml(col)}</strong>` : escapeHtml(col)}</td>`).join("")}</tr>`;
        }).join("");
        body += `<div class="table-wrap"><table><thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;
      }
      if (sec.code) {
        body += `
          <div class="code-block-wrap">
            <div class="code-header">
              <span>${escapeHtml(sec.code.title)}</span>
              <button type="button" class="copy-btn">${escapeHtml(t("copyCode"))}</button>
            </div>
            <pre><code>${sec.code.text}</code></pre>
          </div>
        `;
      }
      return `<div class="tut-section-block"><h4>${escapeHtml(L(sec.heading))}</h4>${body}</div>`;
    }).join("");

    const traps = (mod.traps[state.lang] || mod.traps.en)
      .map((tr) => `<li>${fmt(tr)}</li>`).join("");

    container.innerHTML = `
      <div class="tut-top-meta">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <span class="chip ${mod.domain === 1 ? "" : "chip-indigo"}">Domain ${mod.domain} • ${mod.domain === 1 ? "40–45%" : "55–60%"}</span>
          <span class="chip chip-teal">⏱ ${mod.duration}</span>
        </div>
        <button type="button" class="btn btn-sm ${isDone ? "btn-success" : "btn-secondary"}" id="markModBtn">
          ${escapeHtml(isDone ? t("completedBadge") : t("markComplete"))}
        </button>
      </div>
      <h3 class="tut-title">${escapeHtml(L(mod.title))}</h3>
      <p class="tut-summary">${escapeHtml(L(mod.summary))}</p>
      <div class="analogy-box"><strong>💡 ${escapeHtml(t("analogyLbl"))}:</strong> ${fmt(L(mod.analogy))}</div>
      ${imageHtml}
      ${mockupHtml}
      ${sectionsHtml}
      <div class="exam-trap-box">
        <h5>⚠️ ${escapeHtml(t("examTrapLbl"))}</h5>
        <ul>${traps}</ul>
      </div>
      <div class="tut-footer-nav">
        <button type="button" class="btn btn-ghost btn-sm" id="prevModBtn" ${state.activeModule === 0 ? "disabled" : ""}>${escapeHtml(t("prevModule"))}</button>
        <span style="font-size:0.82rem; color:var(--text-muted); font-weight:700;">${state.activeModule + 1} / ${total}</span>
        <button type="button" class="btn btn-primary btn-sm" id="nextModBtn" ${state.activeModule >= total - 1 ? "disabled" : ""}>${escapeHtml(t("nextModule"))}</button>
      </div>
    `;

    wireInteractiveMockups();

    container.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const pre = btn.closest(".code-block-wrap").querySelector("pre");
        try {
          await navigator.clipboard.writeText(pre.innerText);
          btn.textContent = t("copied");
          setTimeout(() => { btn.textContent = t("copyCode"); }, 1400);
        } catch {
          btn.textContent = t("copied");
        }
      });
    });

    document.getElementById("markModBtn").addEventListener("click", () => {
      toggleModuleComplete(mod.id);
    });
    document.getElementById("prevModBtn").addEventListener("click", () => {
      if (state.activeModule > 0) {
        state.activeModule--;
        saveState();
        renderTutorialSidebar();
        renderActiveTutorial();
        document.getElementById("tutorials").scrollIntoView({ behavior: "smooth" });
      }
    });
    document.getElementById("nextModBtn").addEventListener("click", () => {
      if (state.activeModule < total - 1) {
        state.activeModule++;
        saveState();
        renderTutorialSidebar();
        renderActiveTutorial();
        document.getElementById("tutorials").scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  /* ========================================================================
     Video Chapters & Cheat Sheet
     ======================================================================== */
  function renderVideoChapters() {
    const el = document.getElementById("videoChaptersList");
    if (!el) return;
    el.innerHTML = window.AI901_VIDEO_CHAPTERS.map((c) => `
      <div class="chapter-item">
        <span class="chapter-badge">${escapeHtml(c.badge)}</span>
        <span>${escapeHtml(L(c))}</span>
      </div>
    `).join("");
  }

  function renderCheatSheet() {
    const el = document.getElementById("cheatGrid");
    if (!el) return;
    el.innerHTML = window.AI901_CHEATSHEET.map((card) => `
      <div class="cheat-card">
        <h4><span>${card.icon}</span> ${escapeHtml(L(card.title))}</h4>
        <ul>${(card.bullets[state.lang] || card.bullets.en).map((b) => `<li>${b}</li>`).join("")}</ul>
      </div>
    `).join("");
  }

  /* ========================================================================
     Practice Exam & Exam Simulator Engine
     ======================================================================== */
  let quizSession = null;
  let timerHandle = null;
  let lastScoreReport = null;

  function getFilteredQuestions() {
    const dom = document.getElementById("quizDomain").value;
    const type = document.getElementById("quizType").value;
    return window.AI901_QUESTIONS.filter((q) => {
      const domOk = dom === "all" || String(q.domain) === dom;
      const typeOk = type === "all" || q.type === type;
      return domOk && typeOk;
    });
  }

  function updateQuizConfigStats() {
    const filtered = getFilteredQuestions();
    const countEl = document.getElementById("availableQCount");
    if (countEl) countEl.textContent = String(filtered.length);
    const bestEl = document.getElementById("bestScoreDisplay");
    if (bestEl) bestEl.textContent = state.bestScore !== null ? `${state.bestScore} / 1000` : "—";
    const missBtn = document.getElementById("reviewWrongBtn");
    if (missBtn) {
      const n = state.missedIds.length;
      missBtn.textContent = `${t("btnReviewMissed")} (${n})`;
      missBtn.disabled = n === 0;
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuiz(overrideQuestions = null) {
    const mode = document.getElementById("quizMode").value;
    const countVal = document.getElementById("quizCount").value;
    let pool = overrideQuestions ? overrideQuestions.slice() : getFilteredQuestions();
    if (!pool.length) {
      alert(t("noQuestionsMatch"));
      return;
    }
    if (!overrideQuestions && countVal !== "all") {
      pool = shuffle(pool).slice(0, Number(countVal));
    }

    stopTimer();
    lastScoreReport = null;

    quizSession = {
      mode,
      questions: pool,
      index: 0,
      answers: {},     // qId -> value
      checked: {},     // qId -> bool (in practice mode or review)
      flagged: {},     // qId -> bool
      reviewMode: false,
      secondsLeft: mode === "exam" ? 45 * 60 : null
    };

    document.getElementById("quizConfig").classList.add("hidden");
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizWorkspace").classList.remove("hidden");

    if (mode === "exam") {
      timerHandle = setInterval(() => {
        if (!quizSession || quizSession.reviewMode) return;
        quizSession.secondsLeft--;
        updateTimerDom();
        if (quizSession.secondsLeft <= 0) {
          stopTimer();
          finishQuiz();
        }
      }, 1000);
    }

    renderCurrentQuestion();
    renderQuestionNavigator();
    document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
  }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerDom() {
    const el = document.getElementById("quizTimer");
    if (!el || !quizSession || quizSession.secondsLeft === null) return;
    el.textContent = `⏱ ${formatTime(quizSession.secondsLeft)}`;
    el.classList.toggle("urgent", quizSession.secondsLeft < 300);
  }

  function isAnswered(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (q.type === "single" || q.type === "code") return typeof ans === "number";
    if (q.type === "multi") return Array.isArray(ans) && ans.length > 0;
    if (q.type === "matrix") return Array.isArray(ans) && ans.length === q.statements.length && ans.every((v) => typeof v === "boolean");
    if (q.type === "match") return Array.isArray(ans) && ans.length === q.pairs.length && ans.every((v) => typeof v === "number");
    return false;
  }

  function isCorrect(q, ans) {
    if (!isAnswered(q, ans)) return false;
    if (q.type === "single" || q.type === "code") return ans === q.answer;
    if (q.type === "multi") {
      const a = ans.slice().sort().join(",");
      const b = q.answer.slice().sort().join(",");
      return a === b;
    }
    if (q.type === "matrix") {
      return q.answer.every((val, i) => ans[i] === val);
    }
    if (q.type === "match") {
      return q.pairs.every((p, i) => ans[i] === p.rightIndex);
    }
    return false;
  }

  function renderCurrentQuestion() {
    if (!quizSession) return;
    const card = document.getElementById("questionCard");
    const q = quizSession.questions[quizSession.index];
    const ans = quizSession.answers[q.id];
    const isLocked = quizSession.reviewMode || !!quizSession.checked[q.id];
    const isFlagged = !!quizSession.flagged[q.id];

    const typeLabels = {
      single: "Single MCQ",
      multi: "Multi-Select",
      matrix: "Yes / No Matrix",
      code: "Code Completion",
      match: "Matching"
    };
    const hintKey = {
      single: "hintSingle",
      multi: "hintMulti",
      matrix: "hintMatrix",
      code: "hintCode",
      match: "hintMatch"
    }[q.type];

    let bodyHtml = "";
    if (q.codeSnippet) {
      bodyHtml += `<div class="code-block-wrap" style="margin-bottom:16px;"><div class="code-header"><span>Python</span></div><pre><code>${escapeHtml(q.codeSnippet)}</code></pre></div>`;
    }

    if (q.type === "single" || q.type === "code" || q.type === "multi") {
      const letters = ["A", "B", "C", "D", "E"];
      bodyHtml += `<div class="options-list">${q.options.map((opt, oi) => {
        const selected = q.type === "multi" ? (Array.isArray(ans) && ans.includes(oi)) : ans === oi;
        let cls = selected ? "selected" : "";
        if (isLocked) {
          const right = q.type === "multi" ? q.answer.includes(oi) : q.answer === oi;
          if (right) cls = "correct";
          else if (selected && !right) cls = "wrong";
        }
        return `
          <button type="button" class="option-btn ${cls}" data-oi="${oi}" ${isLocked ? "disabled" : ""}>
            <span class="option-letter">${letters[oi]}</span>
            <span>${escapeHtml(L(opt))}</span>
          </button>
        `;
      }).join("")}</div>`;
    } else if (q.type === "matrix") {
      const arr = Array.isArray(ans) ? ans : [];
      bodyHtml += `<div class="table-wrap"><table class="matrix-table"><thead><tr><th>${escapeHtml(t("statementLbl"))}</th><th style="text-align:center;">${escapeHtml(t("yesLbl"))}</th><th style="text-align:center;">${escapeHtml(t("noLbl"))}</th></tr></thead><tbody>`;
      bodyHtml += q.statements.map((st, si) => {
        const v = arr[si];
        const correctVal = q.answer[si];
        const yesCls = isLocked ? (correctVal === true ? "correct" : v === true ? "wrong" : "") : (v === true ? "selected" : "");
        const noCls = isLocked ? (correctVal === false ? "correct" : v === false ? "wrong" : "") : (v === false ? "selected" : "");
        return `
          <tr>
            <td>${fmt(L(st))}</td>
            <td style="text-align:center;"><button type="button" class="matrix-radio-btn ${yesCls}" data-si="${si}" data-val="true" ${isLocked ? "disabled" : ""}>${escapeHtml(t("yesLbl"))}</button></td>
            <td style="text-align:center;"><button type="button" class="matrix-radio-btn ${noCls}" data-si="${si}" data-val="false" ${isLocked ? "disabled" : ""}>${escapeHtml(t("noLbl"))}</button></td>
          </tr>
        `;
      }).join("");
      bodyHtml += `</tbody></table></div>`;
    } else if (q.type === "match") {
      const arr = Array.isArray(ans) ? ans : [];
      bodyHtml += q.pairs.map((p, pi) => {
        const chosen = arr[pi];
        let rowCls = "";
        if (isLocked) rowCls = chosen === p.rightIndex ? "correct" : "wrong";
        const opts = `<option value="">${escapeHtml(t("selectPlaceholder"))}</option>` + q.choices.map((c, ci) => `<option value="${ci}" ${chosen === ci ? "selected" : ""}>${escapeHtml(L(c))}</option>`).join("");
        const fix = isLocked && chosen !== p.rightIndex ? `<div style="font-size:0.78rem; color:var(--emerald); font-weight:700; margin-top:4px;">✓ ${escapeHtml(L(q.choices[p.rightIndex]))}</div>` : "";
        return `
          <div class="match-row ${rowCls}">
            <div><code>${escapeHtml(L(p.left))}</code>${fix}</div>
            <select data-pi="${pi}" ${isLocked ? "disabled" : ""}>${opts}</select>
          </div>
        `;
      }).join("");
    }

    let expHtml = "";
    if (isLocked) {
      const ok = isCorrect(q, ans);
      expHtml = `
        <div class="explanation-box ${ok ? "is-correct" : "is-wrong"}">
          <h5>${escapeHtml(ok ? t("correctHeading") : t("wrongHeading"))}</h5>
          <p><strong>${escapeHtml(t("explanationLbl"))}</strong> ${fmt(L(q.exp))}</p>
        </div>
      `;
    }

    const timerHtml = quizSession.mode === "exam" && !quizSession.reviewMode
      ? `<span class="timer-pill ${quizSession.secondsLeft < 300 ? "urgent" : ""}" id="quizTimer">⏱ ${formatTime(quizSession.secondsLeft)}</span>`
      : "";

    const showCheck = quizSession.mode === "practice" && !isLocked;

    card.innerHTML = `
      <div class="q-topbar">
        <div class="q-badges">
          <span class="chip">Q ${quizSession.index + 1} / ${quizSession.questions.length}</span>
          <span class="chip ${q.domain === 1 ? "chip-teal" : "chip-indigo"}">Domain ${q.domain}</span>
          <span class="chip chip-amber">${typeLabels[q.type]}</span>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          ${timerHtml}
          <button type="button" class="btn btn-sm ${isFlagged ? "btn-secondary" : "btn-ghost"}" id="flagQBtn">
            ${isFlagged ? "🚩 " + escapeHtml(t("flaggedQ")) : "🏳️ " + escapeHtml(t("flagQ"))}
          </button>
        </div>
      </div>
      <p class="q-prompt">${fmt(L(q.q))}</p>
      <div class="q-hint">ℹ️ ${escapeHtml(t(hintKey))}</div>
      ${bodyHtml}
      ${expHtml}
      <div class="q-actions">
        <button type="button" class="btn btn-ghost btn-sm" id="prevQBtn" ${quizSession.index === 0 ? "disabled" : ""}>${escapeHtml(t("prevQ"))}</button>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          ${showCheck ? `<button type="button" class="btn btn-primary btn-sm" id="checkQBtn" ${isAnswered(q, ans) ? "" : "disabled"}>${escapeHtml(t("checkAnswer"))}</button>` : ""}
          <button type="button" class="btn btn-secondary btn-sm" id="nextQBtn" ${quizSession.index >= quizSession.questions.length - 1 ? "disabled" : ""}>${escapeHtml(t("nextQ"))}</button>
        </div>
      </div>
    `;

    // Wire inputs
    if (!isLocked) {
      card.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const oi = Number(btn.getAttribute("data-oi"));
          if (q.type === "multi") {
            const cur = Array.isArray(quizSession.answers[q.id]) ? quizSession.answers[q.id].slice() : [];
            const pos = cur.indexOf(oi);
            if (pos === -1) cur.push(oi);
            else cur.splice(pos, 1);
            quizSession.answers[q.id] = cur;
          } else {
            quizSession.answers[q.id] = oi;
          }
          renderCurrentQuestion();
          renderQuestionNavigator();
        });
      });

      card.querySelectorAll(".matrix-radio-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const si = Number(btn.getAttribute("data-si"));
          const val = btn.getAttribute("data-val") === "true";
          const cur = Array.isArray(quizSession.answers[q.id]) ? quizSession.answers[q.id].slice() : new Array(q.statements.length).fill(null);
          cur[si] = val;
          quizSession.answers[q.id] = cur;
          renderCurrentQuestion();
          renderQuestionNavigator();
        });
      });

      card.querySelectorAll("select[data-pi]").forEach((sel) => {
        sel.addEventListener("change", () => {
          const pi = Number(sel.getAttribute("data-pi"));
          const cur = Array.isArray(quizSession.answers[q.id]) ? quizSession.answers[q.id].slice() : new Array(q.pairs.length).fill(null);
          cur[pi] = sel.value === "" ? null : Number(sel.value);
          quizSession.answers[q.id] = cur;
          const checkBtn = document.getElementById("checkQBtn");
          if (checkBtn) checkBtn.disabled = !isAnswered(q, cur);
          renderQuestionNavigator();
        });
      });
    }

    document.getElementById("flagQBtn").addEventListener("click", () => {
      quizSession.flagged[q.id] = !quizSession.flagged[q.id];
      renderCurrentQuestion();
      renderQuestionNavigator();
    });
    const checkBtn = document.getElementById("checkQBtn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        quizSession.checked[q.id] = true;
        renderCurrentQuestion();
        renderQuestionNavigator();
      });
    }
    document.getElementById("prevQBtn").addEventListener("click", () => {
      if (quizSession.index > 0) {
        quizSession.index--;
        renderCurrentQuestion();
        renderQuestionNavigator();
      }
    });
    document.getElementById("nextQBtn").addEventListener("click", () => {
      if (quizSession.index < quizSession.questions.length - 1) {
        quizSession.index++;
        renderCurrentQuestion();
        renderQuestionNavigator();
      }
    });
  }

  function renderQuestionNavigator() {
    const grid = document.getElementById("qNavGrid");
    if (!grid || !quizSession) return;
    grid.innerHTML = quizSession.questions.map((q, idx) => {
      const ans = quizSession.answers[q.id];
      const classes = ["q-num-btn"];
      if (idx === quizSession.index) classes.push("current");
      if (quizSession.flagged[q.id]) classes.push("flagged");
      const showGrade = quizSession.reviewMode || quizSession.checked[q.id];
      if (showGrade) {
        classes.push(isCorrect(q, ans) ? "correct" : "wrong");
      } else if (isAnswered(q, ans)) {
        classes.push("answered");
      }
      return `<button type="button" class="${classes.join(" ")}" data-goto="${idx}">${idx + 1}</button>`;
    }).join("");

    grid.querySelectorAll(".q-num-btn").forEach((b) => {
      b.addEventListener("click", () => {
        quizSession.index = Number(b.getAttribute("data-goto"));
        renderCurrentQuestion();
        renderQuestionNavigator();
      });
    });
  }

  function finishQuiz() {
    if (!quizSession) return;
    stopTimer();
    const qs = quizSession.questions;
    let right = 0;
    const missed = [];
    const domStats = { 1: { ok: 0, tot: 0 }, 2: { ok: 0, tot: 0 } };

    qs.forEach((q) => {
      const ok = isCorrect(q, quizSession.answers[q.id]);
      domStats[q.domain].tot++;
      if (ok) {
        right++;
        domStats[q.domain].ok++;
      } else {
        missed.push(q.id);
      }
    });

    const scaled = Math.round((right / qs.length) * 1000);
    const passed = scaled >= 700;

    state.missedIds = missed;
    if (state.bestScore === null || scaled > state.bestScore) state.bestScore = scaled;
    saveState();
    updateQuizConfigStats();

    lastScoreReport = { right, total: qs.length, scaled, passed, domStats };
    document.getElementById("quizWorkspace").classList.add("hidden");
    document.getElementById("quizResult").classList.remove("hidden");
    renderScoreReport(lastScoreReport);
  }

  function renderScoreReport(rep) {
    const el = document.getElementById("quizResult");
    const d1Pct = rep.domStats[1].tot ? Math.round((rep.domStats[1].ok / rep.domStats[1].tot) * 100) : 0;
    const d2Pct = rep.domStats[2].tot ? Math.round((rep.domStats[2].ok / rep.domStats[2].tot) * 100) : 0;

    el.innerHTML = `
      <div class="score-circle ${rep.passed ? "" : "fail"}">
        <span class="scaled">${rep.scaled}</span>
        <span class="of">/ 1000</span>
      </div>
      <h3 style="margin:0 0 6px; font-size:1.55rem; color:${rep.passed ? "var(--emerald)" : "var(--rose)"};">
        ${escapeHtml(rep.passed ? t("passedTxt") : t("failedTxt"))}
      </h3>
      <p style="margin:0 0 8px; color:var(--text-secondary);">${escapeHtml(t("scaledScoreLbl"))}</p>
      <p style="margin:0; font-weight:700;">${escapeHtml(t("rawScoreLbl"))}: ${rep.right} / ${rep.total} (${Math.round((rep.right / rep.total) * 100)}%)</p>
      <div class="domain-breakdown">
        ${rep.domStats[1].tot ? `<div><div style="display:flex; justify-content:space-between; font-size:0.86rem; font-weight:700;"><span>Domain 1: AI Concepts</span><span>${rep.domStats[1].ok}/${rep.domStats[1].tot} (${d1Pct}%)</span></div><div class="db-bar"><div style="width:${d1Pct}%"></div></div></div>` : ""}
        ${rep.domStats[2].tot ? `<div><div style="display:flex; justify-content:space-between; font-size:0.86rem; font-weight:700;"><span>Domain 2: Microsoft Foundry</span><span>${rep.domStats[2].ok}/${rep.domStats[2].tot} (${d2Pct}%)</span></div><div class="db-bar"><div style="width:${d2Pct}%"></div></div></div>` : ""}
      </div>
      <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-top:22px;">
        <button type="button" class="btn btn-primary" id="reviewAllBtn">${escapeHtml(t("reviewAllBtn"))}</button>
        <button type="button" class="btn btn-secondary" id="retakeQuizBtn">${escapeHtml(t("retakeBtn"))}</button>
        <button type="button" class="btn btn-ghost" id="newQuizBtn">${escapeHtml(t("newQuizBtn"))}</button>
      </div>
    `;

    document.getElementById("reviewAllBtn").addEventListener("click", () => {
      quizSession.reviewMode = true;
      quizSession.index = 0;
      document.getElementById("quizResult").classList.add("hidden");
      document.getElementById("quizWorkspace").classList.remove("hidden");
      renderCurrentQuestion();
      renderQuestionNavigator();
    });
    document.getElementById("retakeQuizBtn").addEventListener("click", () => {
      startQuiz(quizSession.questions);
    });
    document.getElementById("newQuizBtn").addEventListener("click", () => {
      document.getElementById("quizResult").classList.add("hidden");
      document.getElementById("quizConfig").classList.remove("hidden");
    });
  }

  /* ========================================================================
     Initialization & Event Listeners
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    renderAll();

    // Language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.getAttribute("data-lang");
        saveState();
        renderAll();
      });
    });

    // Dark/light toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    // Mobile menu
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    mobileBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });

    // Quiz filter updates
    document.getElementById("quizDomain").addEventListener("change", updateQuizConfigStats);
    document.getElementById("quizType").addEventListener("change", updateQuizConfigStats);

    // Start quiz
    document.getElementById("startQuizBtn").addEventListener("click", () => startQuiz());
    document.getElementById("reviewWrongBtn").addEventListener("click", () => {
      const missedQs = window.AI901_QUESTIONS.filter((q) => state.missedIds.includes(q.id));
      startQuiz(missedQs);
    });

    // Finish / exit quiz
    document.getElementById("submitExamBtn").addEventListener("click", () => {
      if (quizSession && !quizSession.reviewMode) {
        if (confirm(t("confirmSubmit"))) finishQuiz();
      } else {
        document.getElementById("quizWorkspace").classList.add("hidden");
        document.getElementById("quizResult").classList.remove("hidden");
      }
    });
    document.getElementById("exitQuizBtn").addEventListener("click", () => {
      stopTimer();
      document.getElementById("quizWorkspace").classList.add("hidden");
      document.getElementById("quizResult").classList.add("hidden");
      document.getElementById("quizConfig").classList.remove("hidden");
    });
  });
})();
