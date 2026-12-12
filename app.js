(() => {
      const EXCHANGE_RATE = 7.15;

      const PACKAGES = {
        mcp: {
          usd: 350,
          cny: 2500,
          slaEn: "48 Hours",
          slaZh: "48 小时",
          nameEn: "MCP Server & Tool Integration Sprint",
          nameZh: "MCP Server 与工具集成冲刺",
          deliverablesEn: "3–6 typed MCP tools, auth/permission guardrails, integration tests & runbook",
          deliverablesZh: "3–6 个强类型 MCP 工具、权限与密钥边界护栏、集成测试与部署手册"
        },
        eval: {
          usd: 450,
          cny: 3200,
          slaEn: "72 Hours",
          slaZh: "72 小时",
          nameEn: "AI Cost Guardrail & Eval Harness Setup",
          nameZh: "AI 成本护栏与自动化评测套件搭建",
          deliverablesEn: "Token/spend caps, model routing & caching, 30+ CI golden evals, cost telemetry",
          deliverablesZh: "租户级 Token/费用熔断、智能路由与缓存、30+ CI 回归评测用例及成本看板"
        },
        rl: {
          usd: 600,
          cny: 4200,
          slaEn: "72h – 5 Days",
          slaZh: "72 小时 – 5 天",
          nameEn: "Custom RL / Browser Automation Environment",
          nameZh: "定制 RL / 浏览器自动化沙盒环境",
          deliverablesEn: "Deterministic sandbox & verifier harness, headless Playwright runner, replay traces",
          deliverablesZh: "确定性沙盒与校验器、无头 Playwright 自动化执行器、可复现轨迹日志"
        },
        audit: {
          usd: 250,
          cny: 1800,
          slaEn: "24 Hours",
          slaZh: "24 小时",
          nameEn: "Security & Performance Code Audit",
          nameZh: "AI 应用安全与性能深度审计",
          deliverablesEn: "Prompt-injection & permission audit, latency profiling, severity matrix & patch PR",
          deliverablesZh: "提示词注入与工具权限审计、性能瓶颈定位、分级清单及修复补丁 PR"
        }
      };

      const ADDONS = {
        priority: { usd: 150, cny: 1000, en: "Priority 24h / Weekend Rush", zh: "24小时/周末加急通道" },
        ci: { usd: 250, cny: 1800, en: "Extended Multi-Env / CI Rollout", zh: "多环境与 CI/CD 深度部署" }
      };

      const I18N = {
        en: {
          brandName: "SprintForge AI",
          navSprints: "Sprint Packages",
          navCalc: "ROI & Quote",
          navProcess: "48h Process",
          navFaq: "FAQ",
          navCta: "Estimate Sprint",
          availability: "2 Sprint Slots Open This Week · 50/50 Milestone Billing",
          heroTitleLead: "Production AI Workflows & MCP Integrations —",
          heroTitleAccent: "Shipped in 48 Hours.",
          heroLead: "Fixed-fee engineering sprints for SaaS founders and engineering teams. No monthly retainers, no slide decks—only verified repositories, automated evals, and full IP transfer.",
          heroPrimaryCta: "Calculate ROI & Generate Scope",
          heroSecondaryCta: "Inspect Fixed-Fee Sprints",
          metricTurnaround: "Fixed delivery SLA",
          metricBilling: "Deposit & verified handoff",
          metricIp: "Source & IP ownership",
          termRow1: "Typed MCP Tools + JSON Schemas",
          termRow2: "Auth Scope & Rate-Limit Guardrails",
          termRow3: "Golden Eval Suite & Cost Cap",
          termRow4: "CI Pipeline + Runbook PR",
          termRow5: "Turnaround Window",
          sprintsEyebrow: "Fixed-Fee Engineering Catalog",
          sprintsTitle: "Four Concrete Sprints. Transparent Scope & Pricing.",
          sprintsSub: "Click any sprint to load its baseline price and SLA into the ROI estimator below. Every deliverable ships with automated verification tests.",
          pkgMcpTitle: "MCP Server & Tool Integration Sprint",
          pkgMcpDesc: "Connect internal databases, REST/GraphQL APIs, or SaaS workflows to Claude, Cursor, or custom agent runtimes via a hardened Model Context Protocol server.",
          pkgMcpB1: "3–6 production MCP tools with strict input schemas & error recovery",
          pkgMcpB2: "Read/write permission boundaries, secret isolation, and audit logs",
          pkgMcpB3: "Stdio / Streamable HTTP transport + automated integration test suite",
          pkgMcpSla: "SLA: 48 Hours",
          pkgEvalTitle: "AI Cost Guardrail & Eval Harness Setup",
          pkgEvalDesc: "Stop surprise OpenAI/Anthropic bills and silent prompt regressions. Ship hard budget circuit-breakers, smart model routing, and CI regression evals.",
          pkgEvalB1: "Per-tenant token/USD ceilings, fallback routing, and prompt caching",
          pkgEvalB2: "30+ golden eval test cases running automatically in GitHub Actions",
          pkgEvalB3: "Latency, hallucination, and cost-per-task telemetry report",
          pkgEvalSla: "SLA: 72 Hours",
          pkgRlTitle: "Custom RL / Browser Automation Environment",
          pkgRlDesc: "Deterministic headless Playwright workflows or verifiable RL/agent evaluation sandboxes with reproducible traces and programmatic reward scoring.",
          pkgRlB1: "Seeded environment state, step/reset API, and deterministic verifier",
          pkgRlB2: "Headless browser automation with structured DOM extraction & retries",
          pkgRlB3: "Dockerized runner + replayable trajectory artifacts for agent training",
          pkgRlSla: "SLA: 72h – 5 Days",
          pkgAuditTitle: "Security & Performance Code Audit",
          pkgAuditDesc: "Rapid 24-hour teardown of AI apps, agent tool sandboxes, or SaaS backends—exposing prompt injection vectors, leaked permissions, and latency bottlenecks.",
          pkgAuditB1: "Tool-permission, SSRF, secret hygiene, and prompt-injection review",
          pkgAuditB2: "Query/API bottleneck profiling + prioritized severity matrix",
          pkgAuditB3: "Actionable patch diffs or hotfix PR ready for immediate merge",
          pkgAuditSla: "SLA: 24 Hours",
          selectSprintBtn: "Select & Estimate",
          calcEyebrow: "Interactive Estimator",
          calcTitle: "Scope & ROI Calculator — Instant Fixed-Fee Brief",
          calcSub: "Dial in your team size, weekly manual hours reclaimed, and blended hourly rate to see exact payback days and copy a ready-to-send sprint brief.",
          labelSprint: "1. Select Sprint Package",
          labelTeamSize: "2. Team Size Impacted",
          labelHours: "3. Manual Hours Saved / Person / Week",
          labelRate: "4. Blended Engineer / Ops Hourly Rate",
          labelAddons: "5. Optional Scope Add-Ons",
          addonPriorityName: "Priority Weekend / 24h Rush",
          addonCiName: "Extended Multi-Env / CI Rollout",
          labelCompany: "Company / Project (Optional)",
          labelStack: "Primary Stack",
          kpiFixedQuote: "Fixed-Fee Quote",
          kpiPayback: "Estimated Payback",
          kpiMonthlySavings: "Monthly Time Value Reclaimed",
          kpiAnnualSavings: "Projected Annual Savings",
          briefHeading: "Ready-to-Send Sprint Brief (SOW Draft)",
          briefHint: "Paste into Email / Slack / WeChat / Upwork",
          copyBriefBtn: "Copy Scope Brief (1-Click)",
          copiedMsg: "Copied! Ready to paste into email, Slack, WeChat, or Upwork.",
          processEyebrow: "Zero-Meeting Execution",
          processTitle: "How a 48-Hour Sprint Ships Cleanly",
          processSub: "Designed for technical founders who prefer crisp written specs and passing CI checks over discovery calls.",
          step1Title: "Async Scope Lock",
          step1Desc: "Paste your generated brief. We confirm exact deliverables, acceptance tests, and fixed price in under 4 hours.",
          step2Title: "50% Deposit & Access",
          step2Desc: "Sign the 1-page SOW, clear the 50% kickoff invoice, and grant scoped repo/staging credentials.",
          step3Title: "Code + Automated Tests",
          step3Desc: "We build in an isolated branch with unit tests, eval harness checks, and zero fragile dependencies.",
          step4Title: "PR Merge & Final 50%",
          step4Desc: "Review the passing PR + Loom/runbook walkthrough. Final 50% settles on verified delivery, with 14-day bugfix cover.",
          faqEyebrow: "Common Questions",
          faqTitle: "Straight Answers Before We Start",
          faq1Q: "Why fixed-fee instead of hourly billing?",
          faq1A: "Hourly billing rewards slowness. Every sprint has a written acceptance checklist and capped price up front, so your budget is predictable from minute one.",
          faq2Q: "Who owns the code, prompts, and eval datasets?",
          faq2A: "You receive 100% IP ownership of all custom deliverables upon final milestone payment, delivered directly into your private Git repository.",
          faq3Q: "What payment methods & invoices are supported?",
          faq3A: "USD via Stripe / Wise / ACH wire, or RMB via Alipay / WeChat / domestic transfer. Clean PDF SOW and milestone invoices provided for corporate reimbursement.",
          faq4Q: "What if our repo is larger than a 48h sprint?",
          faq4A: "We split complex systems into sequential 48–72h milestones—starting with a $250 audit or minimal MCP vertical slice so you verify quality before scaling scope.",
          footerTagline: "Fixed-Fee AI Engineering & MCP Integration Sprints",
          footerDeploy: "Static Zero-Dependency Build · Ready for Cloudflare Pages / Vercel / GitHub Pages"
        },
        zh: {
          brandName: "SprintForge AI 冲刺工坊",
          navSprints: "冲刺套餐",
          navCalc: "ROI 与报价器",
          navProcess: "48小时交付流程",
          navFaq: "常见问题",
          navCta: "快速估算报价",
          availability: "本周剩余 2 个冲刺档期 · 50/50 里程碑付款",
          heroTitleLead: "生产级 AI 工作流与 MCP 集成 —",
          heroTitleAccent: "48 小时固定价交付。",
          heroLead: "专为 SaaS 创始人与研发团队打造的固定费用工程冲刺。拒绝月度顾问费与空泛 PPT，直接交付可运行代码库、自动化评测集与完整知识产权。",
          heroPrimaryCta: "测算 ROI 并生成需求单",
          heroSecondaryCta: "查看固定价冲刺方案",
          metricTurnaround: "确定性交付周期",
          metricBilling: "启动与验收分期结算",
          metricIp: "源码与知识产权归属",
          termRow1: "强类型 MCP 工具 + JSON Schema",
          termRow2: "权限边界与速率限制护栏",
          termRow3: "黄金评测集 + Token 熔断",
          termRow4: "CI 流水线 + 部署运维 PR",
          termRow5: "实际交付耗时",
          sprintsEyebrow: "固定费用工程目录",
          sprintsTitle: "四大实战冲刺套餐，范围与价格公开透明。",
          sprintsSub: "点击任意套餐即可自动载入下方 ROI 与报价计算器；全部交付物均附带可复现自动化验收测试。",
          pkgMcpTitle: "MCP Server 与工具集成冲刺",
          pkgMcpDesc: "将内部数据库、REST/GraphQL 接口或 SaaS 流程安全接入 Claude、Cursor 或自研 Agent 运行时，交付生产级 MCP 服务。",
          pkgMcpB1: "3–6 个生产级 MCP 工具，含严格入参 Schema 与异常兜底",
          pkgMcpB2: "读写权限隔离、密钥保护以及完整调用审计日志",
          pkgMcpB3: "支持 Stdio / Streamable HTTP 传输并附自动化集成测试",
          pkgMcpSla: "交付周期：48 小时",
          pkgEvalTitle: "AI 成本护栏与自动化评测套件搭建",
          pkgEvalDesc: "杜绝大模型账单暴涨与提示词静默退化，一次性落地预算熔断、智能模型路由与 CI 自动化回归评测。",
          pkgEvalB1: "租户级 Token/费用上限熔断、降级路由与 Prompt 缓存",
          pkgEvalB2: "30+ 黄金测试集接入 GitHub Actions 自动回归校验",
          pkgEvalB3: "延迟、幻觉率与单次任务成本观测报告",
          pkgEvalSla: "交付周期：72 小时",
          pkgRlTitle: "定制 RL / 浏览器自动化沙盒环境",
          pkgRlDesc: "构建确定性无头 Playwright 业务自动化流程，或可验证的 RL/Agent 评测沙盒，支持可复现轨迹与程序化奖励评分。",
          pkgRlB1: "可初始化环境状态、Step/Reset 接口与确定性校验器",
          pkgRlB2: "无头浏览器自动化、结构化 DOM 提取与重试机制",
          pkgRlB3: "Docker 容器化运行器 + 可回放轨迹文件用于模型训练",
          pkgRlSla: "交付周期：72 小时 – 5 天",
          pkgAuditTitle: "AI 应用安全与性能深度审计",
          pkgAuditDesc: "24 小时快速拆解 AI 应用、Agent 工具沙盒或后端仓库，定位提示词注入、越权隐患与慢查询瓶颈。",
          pkgAuditB1: "工具权限越权、SSRF、密钥安全与提示词注入全链路排查",
          pkgAuditB2: "接口/数据库性能剖析 + 风险优先级分级矩阵",
          pkgAuditB3: "附带可直接合入的修复补丁 Diff 或热修复 PR",
          pkgAuditSla: "交付周期：24 小时",
          selectSprintBtn: "选择并测算 ROI",
          calcEyebrow: "交互式估算器",
          calcTitle: "范围与 ROI 计算器 — 一键生成固定价需求单",
          calcSub: "拖动团队规模、每周节省工时与平均时薪，实时计算回本天数，一键复制即可发送的英文/中文项目需求摘要。",
          labelSprint: "1. 选择冲刺套餐",
          labelTeamSize: "2. 受益团队人数",
          labelHours: "3. 每人每周节省重复工时",
          labelRate: "4. 研发 / 运营综合时薪",
          labelAddons: "5. 可选扩展项",
          addonPriorityName: "24小时 / 周末加急交付",
          addonCiName: "多环境与 CI/CD 深度接入",
          labelCompany: "公司 / 项目名称（选填）",
          labelStack: "主力技术栈",
          kpiFixedQuote: "固定总价报价",
          kpiPayback: "预计回本周期",
          kpiMonthlySavings: "每月释放人力价值",
          kpiAnnualSavings: "预计年度节省成本",
          briefHeading: "可直接发送的冲刺需求摘要（SOW 草案）",
          briefHint: "可直接粘贴至邮件 / 微信 / 飞书 / Upwork",
          copyBriefBtn: "一键复制需求单",
          copiedMsg: "已复制！可直接粘贴至微信、邮件、飞书或 Upwork 发送。",
          processEyebrow: "低摩擦异步交付",
          processTitle: "48 小时冲刺如何稳定落地",
          processSub: "专为重视代码质量和交付确定性的技术创始人设计，减少无效会议，一切以书面验收清单与通过的测试为准。",
          step1Title: "异步锁定范围",
          step1Desc: "发送上方生成的需求单，我们在 4 小时内书面确认交付物清单、验收标准与一口价。",
          step2Title: "50% 定金与权限",
          step2Desc: "确认一页式 SOW 工作说明书，支付 50% 启动款并开通最小化仓库/测试环境权限。",
          step3Title: "隔离分支与测试",
          step3Desc: "在独立分支开发，补齐单元测试、评测校验与零冗余依赖的运维文档。",
          step4Title: "验收合入与尾款",
          step4Desc: "核验通过 CI 的 PR 与演示说明后支付剩余 50%，并享 14 天交付范围内 Bug 免费修复。",
          faqEyebrow: "常见问题",
          faqTitle: "合作前的直接回答",
          faq1Q: "为什么采用固定总价，而不是按小时计费？",
          faq1A: "按小时计费容易拖慢节奏。每个冲刺启动前都会写明验收清单与封顶价格，确保您的预算和交付日期完全可控。",
          faq2Q: "代码、Prompt 和评测集知识产权归谁？",
          faq2A: "尾款结清后，全部定制代码与评测资产 100% 归甲方所有，直接交付至贵司私有 Git 仓库。",
          faq3Q: "支持哪些币种与结算方式？",
          faq3A: "支持美元（Stripe / Wise / 银行电汇）及人民币（支付宝 / 微信 / 银行转账），提供标准双语 SOW 与分期结算单。",
          faq4Q: "如果我们的系统体量超过 48 小时怎么办？",
          faq4A: "建议拆分为连续的 48–72 小时里程碑，先从 ¥1,800 审计或最小 MCP 垂直闭环切入，验证工程质量后再扩展范围。",
          footerTagline: "固定费用 AI 工程与 MCP 集成冲刺工作室",
          footerDeploy: "零依赖纯静态构建 · 30 秒部署至 Cloudflare Pages / Vercel / GitHub Pages"
        }
      };

      let lang = "en";

      const els = {
        langToggle: document.getElementById("langToggle"),
        sprintSelect: document.getElementById("sprintSelect"),
        teamSizeSlider: document.getElementById("teamSizeSlider"),
        hoursSlider: document.getElementById("hoursSlider"),
        rateSlider: document.getElementById("rateSlider"),
        addonPriority: document.getElementById("addonPriority"),
        addonCi: document.getElementById("addonCi"),
        companyInput: document.getElementById("companyInput"),
        stackInput: document.getElementById("stackInput"),
        selectedSlaDisplay: document.getElementById("selectedSlaDisplay"),
        teamSizeVal: document.getElementById("teamSizeVal"),
        hoursVal: document.getElementById("hoursVal"),
        rateVal: document.getElementById("rateVal"),
        rateScale: document.getElementById("rateScale"),
        addonPriorityPrice: document.getElementById("addonPriorityPrice"),
        addonCiPrice: document.getElementById("addonCiPrice"),
        outQuote: document.getElementById("outQuote"),
        outQuoteAlt: document.getElementById("outQuoteAlt"),
        outPayback: document.getElementById("outPayback"),
        outRoiMultiple: document.getElementById("outRoiMultiple"),
        outMonthly: document.getElementById("outMonthly"),
        outHoursTotal: document.getElementById("outHoursTotal"),
        outAnnual: document.getElementById("outAnnual"),
        outDelivery: document.getElementById("outDelivery"),
        briefOutput: document.getElementById("briefOutput"),
        copyBriefBtn: document.getElementById("copyBriefBtn"),
        copyStatus: document.getElementById("copyStatus")
      };

      function fmtUsd(n) {
        return "$" + Math.round(n).toLocaleString("en-US");
      }

      function fmtCny(n) {
        return "¥" + Math.round(n).toLocaleString("en-US");
      }

      function syncSelectOptions() {
        const current = els.sprintSelect.value;
        const labels = {
          mcp: lang === "en"
            ? "MCP Server & Tool Integration ($350 / ¥2,500 · 48h)"
            : "MCP Server 与工具集成冲刺 (¥2,500 / $350 · 48小时)",
          eval: lang === "en"
            ? "AI Cost Guardrail & Eval Harness ($450 / ¥3,200 · 72h)"
            : "AI 成本护栏与评测套件 (¥3,200 / $450 · 72小时)",
          rl: lang === "en"
            ? "Custom RL / Browser Automation Env ($600+ / ¥4,200+)"
            : "定制 RL / 浏览器自动化沙盒 (¥4,200+ / $600+)",
          audit: lang === "en"
            ? "Security & Performance Code Audit ($250 / ¥1,800 · 24h)"
            : "安全与性能代码深度审计 (¥1,800 / $250 · 24小时)"
        };
        Array.from(els.sprintSelect.options).forEach(opt => {
          opt.textContent = labels[opt.value];
        });
        els.sprintSelect.value = current;
      }

      function syncCards() {
        const key = els.sprintSelect.value;
        document.querySelectorAll("[data-sprint-card]").forEach(card => {
          card.classList.toggle("selected", card.dataset.sprintCard === key);
        });
      }

      function applyLanguage(nextLang) {
        lang = nextLang;
        document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
        const dict = I18N[lang];

        document.querySelectorAll("[data-i18n]").forEach(node => {
          const k = node.dataset.i18n;
          if (dict[k]) node.textContent = dict[k];
        });

        document.querySelectorAll("[data-lang-pill]").forEach(pill => {
          pill.classList.toggle("active", pill.dataset.langPill === lang);
        });

        document.querySelectorAll(".price-main").forEach(el => {
          el.textContent = lang === "en" ? el.dataset.priceUsd : el.dataset.priceCny;
        });

        document.querySelectorAll(".price-alt").forEach(el => {
          el.textContent = lang === "en" ? el.dataset.altUsd : el.dataset.altCny;
        });

        els.companyInput.placeholder = lang === "en" ? "Acme DevTools" : "例如：星云智算 / 内部效率团队";
        els.addonPriorityPrice.textContent = lang === "en" ? "+$150 / +¥1,000" : "+¥1,000 / +$150";
        els.addonCiPrice.textContent = lang === "en" ? "+$250 / +¥1,800" : "+¥1,800 / +$250";

        if (lang === "en") {
          els.rateScale.innerHTML = "<span>$20</span><span>$80</span><span>$140</span><span>$200</span>";
        } else {
          els.rateScale.innerHTML = "<span>¥140</span><span>¥570</span><span>¥1,000</span><span>¥1,430</span>";
        }

        syncSelectOptions();
        els.copyStatus.textContent = "";
        recalculate();
      }

      function recalculate() {
        const pkgKey = els.sprintSelect.value;
        const pkg = PACKAGES[pkgKey];
        const teamSize = Number(els.teamSizeSlider.value);
        const hoursPerPerson = Number(els.hoursSlider.value);
        const rateUsd = Number(els.rateSlider.value);
        const rateCny = Math.round((rateUsd * EXCHANGE_RATE) / 10) * 10;

        let quoteUsd = pkg.usd;
        let quoteCny = pkg.cny;
        const activeAddons = [];

        if (els.addonPriority.checked) {
          quoteUsd += ADDONS.priority.usd;
          quoteCny += ADDONS.priority.cny;
          activeAddons.push(lang === "en" ? ADDONS.priority.en : ADDONS.priority.zh);
        }
        if (els.addonCi.checked) {
          quoteUsd += ADDONS.ci.usd;
          quoteCny += ADDONS.ci.cny;
          activeAddons.push(lang === "en" ? ADDONS.ci.en : ADDONS.ci.zh);
        }

        const weeklyHours = teamSize * hoursPerPerson;
        const monthlyHours = weeklyHours * 4.33;
        const weeklySavingsUsd = weeklyHours * rateUsd;
        const monthlySavingsUsd = monthlyHours * rateUsd;
        const annualSavingsUsd = weeklySavingsUsd * 52;

        const weeklySavingsCny = weeklyHours * rateCny;
        const monthlySavingsCny = monthlyHours * rateCny;
        const annualSavingsCny = weeklySavingsCny * 52;

        const paybackDays = Math.max(1, Math.ceil((quoteUsd / Math.max(1, weeklySavingsUsd)) * 7));
        const roiMultiple = (annualSavingsUsd / quoteUsd).toFixed(1);

        const deliveryLabel = els.addonPriority.checked
          ? (lang === "en" ? "24h Priority Rush" : "24小时加急通道")
          : (lang === "en" ? pkg.slaEn : pkg.slaZh);

        els.selectedSlaDisplay.textContent = lang === "en" ? `${deliveryLabel} SLA` : `周期：${deliveryLabel}`;

        if (lang === "en") {
          els.teamSizeVal.textContent = `${teamSize} ${teamSize === 1 ? "person" : "people"}`;
          els.hoursVal.textContent = `${hoursPerPerson} hrs/wk (${weeklyHours}h team total)`;
          els.rateVal.textContent = `${fmtUsd(rateUsd)}/hr`;
          els.outQuote.textContent = fmtUsd(quoteUsd);
          els.outQuoteAlt.textContent = `${fmtCny(quoteCny)} · 50% deposit (${fmtUsd(quoteUsd / 2)})`;
          els.outPayback.textContent = `${paybackDays} ${paybackDays === 1 ? "day" : "days"}`;
          els.outRoiMultiple.textContent = `${roiMultiple}x first-year ROI`;
          els.outMonthly.textContent = fmtUsd(monthlySavingsUsd);
          els.outHoursTotal.textContent = `${monthlyHours.toFixed(1)} hrs / month saved`;
          els.outAnnual.textContent = fmtUsd(annualSavingsUsd);
          els.outDelivery.textContent = `Delivery: ${deliveryLabel}`;
        } else {
          els.teamSizeVal.textContent = `${teamSize} 人`;
          els.hoursVal.textContent = `${hoursPerPerson} 小时/人/周（团队共 ${weeklyHours} 小时）`;
          els.rateVal.textContent = `${fmtCny(rateCny)}/小时`;
          els.outQuote.textContent = fmtCny(quoteCny);
          els.outQuoteAlt.textContent = `${fmtUsd(quoteUsd)} · 50% 启动款 (${fmtCny(quoteCny / 2)})`;
          els.outPayback.textContent = `${paybackDays} 天`;
          els.outRoiMultiple.textContent = `首年回报倍数 ${roiMultiple}x`;
          els.outMonthly.textContent = fmtCny(monthlySavingsCny);
          els.outHoursTotal.textContent = `每月节省 ${monthlyHours.toFixed(1)} 工时`;
          els.outAnnual.textContent = fmtCny(annualSavingsCny);
          els.outDelivery.textContent = `交付周期：${deliveryLabel}`;
        }

        const company = els.companyInput.value.trim() || (lang === "en" ? "[Your Company / Project]" : "[贵司 / 项目名称]");
        const stack = els.stackInput.value;
        const addonsLine = activeAddons.length > 0
          ? activeAddons.join(" + ")
          : (lang === "en" ? "None (Standard Sprint)" : "无（标准冲刺范围）");

        if (lang === "en") {
          els.briefOutput.value = [
            `SPRINT INQUIRY BRIEF — SprintForge AI`,
            `----------------------------------------`,
            `Client / Project : ${company}`,
            `Selected Sprint  : ${pkg.nameEn}`,
            `Add-Ons          : ${addonsLine}`,
            `Primary Stack    : ${stack}`,
            `Target Delivery  : ${deliveryLabel}`,
            `Fixed-Fee Quote  : ${fmtUsd(quoteUsd)} (${fmtCny(quoteCny)}) — 50% kickoff / 50% verified handoff`,
            `Core Deliverables: ${pkg.deliverablesEn}`,
            `ROI Snapshot     : ${teamSize} seats × ${hoursPerPerson}h/wk @ ${fmtUsd(rateUsd)}/hr = ${fmtUsd(monthlySavingsUsd)}/mo saved (~${paybackDays}-day payback)`,
            `Next Step        : Confirm written acceptance checklist & send 1-page SOW + 50% deposit invoice.`
          ].join("\n");
        } else {
          els.briefOutput.value = [
            `工程冲刺需求单 — SprintForge AI`,
            `----------------------------------------`,
            `客户 / 项目名称 : ${company}`,
            `所选冲刺套餐    : ${pkg.nameZh}`,
            `附加扩展项      : ${addonsLine}`,
            `主力技术栈      : ${stack}`,
            `目标交付周期    : ${deliveryLabel}`,
            `固定总价报价    : ${fmtCny(quoteCny)} (${fmtUsd(quoteUsd)}) — 50%启动 / 50%验收`,
            `核心交付清单    : ${pkg.deliverablesZh}`,
            `ROI 测算摘要    : ${teamSize}人 × ${hoursPerPerson}h/周 × ${fmtCny(rateCny)}/h = 每月节省 ${fmtCny(monthlySavingsCny)}（约 ${paybackDays} 天回本）`,
            `下一步动作      : 确认书面验收清单并发送一页式 SOW 与 50% 启动结算单。`
          ].join("\n");
        }

        syncCards();
      }

      els.langToggle.addEventListener("click", () => {
        applyLanguage(lang === "en" ? "zh" : "en");
      });

      document.querySelectorAll(".select-sprint-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          els.sprintSelect.value = btn.dataset.selectSprint;
          recalculate();
          document.getElementById("calculator").scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });

      [
        els.sprintSelect,
        els.teamSizeSlider,
        els.hoursSlider,
        els.rateSlider,
        els.addonPriority,
        els.addonCi,
        els.companyInput,
        els.stackInput
      ].forEach(ctrl => {
        ctrl.addEventListener("input", recalculate);
        ctrl.addEventListener("change", recalculate);
      });

      els.copyBriefBtn.addEventListener("click", async () => {
        const text = els.briefOutput.value;
        let copied = false;

        if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
          try {
            await Promise.race([
              navigator.clipboard.writeText(text),
              new Promise((_, reject) => setTimeout(() => reject(new Error("clipboard timeout")), 300))
            ]);
            copied = true;
          } catch (_) {
            copied = false;
          }
        }

        if (!copied) {
          els.briefOutput.focus();
          els.briefOutput.select();
          try {
            copied = document.execCommand("copy");
          } catch (_) {
            copied = false;
          }
        }

        els.copyStatus.textContent = I18N[lang].copiedMsg;
      });

      applyLanguage("en");
    })();
