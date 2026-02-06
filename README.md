# 📊 StatCheck

[English](#english) | [中文](#中文)

---

<a name="english"></a>
## English

**AI Paper Statistics Analyzer** — Check statistical rigor before submission, avoid reviewer criticism

> "Only 3 seeds and you claim SOTA?" — Never hear this again

### 🎯 What is this?

StatCheck helps researchers automatically check statistical rigor before submission:

- 🎲 Are random seeds sufficient?
- 📊 Is statistical significance reported?
- 📈 Are baselines reasonable?
- 🔬 Is ablation study complete?
- 📁 Any data leakage risk?
- 📝 Is reproducibility adequate?

### 🚀 Quick Start

```bash
# Install
npm install -g statcheck

# Check paper
statcheck ./my_paper.pdf

# Or use arXiv link
statcheck https://arxiv.org/abs/2401.12345

# English output
statcheck ./paper.pdf --language en
```

### 🔍 Check Items

| Category | Checks | Severity |
|----------|--------|----------|
| **🎲 Randomness** | Seed count, mean±std | 🔴 Critical |
| **📊 Significance** | p-value, CI, effect size | 🔴 Critical |
| **📈 Baseline** | SOTA comparison, recency | 🟡 Warning |
| **🔬 Ablation** | Completeness, coverage | 🟡 Warning |
| **📁 Dataset** | Public, split, leakage | 🔴 Critical |
| **📝 Reproducibility** | Code, hyperparams, env | 🟡 Warning |

---

<a name="中文"></a>
## 中文

**AI 论文统计分析助手** — 投稿前自查统计严谨性，避免被审稿人挑刺

> "3 个 seed 就敢说 SOTA？" —— 再也不会被这样质疑

### 🎯 这是什么？

StatCheck 帮助科研人员在投稿前自动检查论文的统计严谨性：

- 🎲 随机种子是否足够
- 📊 统计显著性是否报告
- 📈 Baseline 是否合理
- 🔬 消融实验是否完整
- 📁 数据集是否有泄露风险
- 📝 可复现性是否达标

### 🚀 快速开始

```bash
# 安装
npm install -g statcheck

# 检查论文
statcheck ./my_paper.pdf

# 或者用 arXiv 链接
statcheck https://arxiv.org/abs/2401.12345

# 中文输出（默认）
statcheck ./paper.pdf --language zh
```

### 🔍 检查项

| 类别 | 检查内容 | 严重程度 |
|------|----------|----------|
| **🎲 随机性** | seed 数量、均值±标准差 | 🔴 严重 |
| **📊 显著性** | p 值、置信区间、效应量 | 🔴 严重 |
| **📈 Baseline** | SOTA 对比、年份 | 🟡 警告 |
| **🔬 消融** | 完整性、覆盖度 | 🟡 警告 |
| **📁 数据集** | 公开性、划分、泄露 | 🔴 严重 |
| **📝 复现性** | 代码、超参、环境 | 🟡 警告 |

---

## 📋 Output Example / 输出示例

```
📋 StatCheck Report / 报告

Paper / 论文：Multi-Modal Sentiment Analysis with Transformer

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔴 Critical Issues / 严重问题 (2)

1. Insufficient Random Seeds / 随机种子不足
   Detected / 检测到：3 seeds
   Suggestion / 建议：Use at least 5 seeds, preferably 10
   
2. Missing Statistical Significance / 缺少统计显著性检验
   Detected / 检测到：No p-value reported
   Suggestion / 建议：Add paired t-test or Wilcoxon test

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🟡 Warnings / 建议改进 (2)

1. Baseline May Be Outdated / Baseline 可能过时
   Detected / 检测到：Latest baseline from 2021
   
2. Standard Deviation Not Reported / 未报告标准差

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ Passed / 通过项 (4)

✓ Dataset publicly available / 数据集公开可获取
✓ Train/Test split explained / 划分已说明
✓ Code available / 代码开源
✓ Environment explained / 环境已说明

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 Score / 评分：5.8/10
🎯 Review Risk / 审稿风险：High / 高
```

## 📦 API Usage / API 使用

```javascript
import { statcheck } from 'statcheck';

const result = await statcheck({
  input: './paper.pdf',
  checks: ['randomness', 'significance', 'baseline'],
  language: 'zh',  // 'zh' | 'en'
});

console.log(result.score);
console.log(result.issues);
console.log(result.suggestions);
```

## 🗺️ Roadmap

- [x] Core check framework / 基础检查框架
- [x] i18n (zh/en) / 中英文支持
- [ ] PDF parsing / PDF 解析
- [ ] arXiv link support / arXiv 链接支持
- [ ] Web UI / Web 界面
- [ ] Rebuttal template generation / Rebuttal 模板生成
- [ ] LLM deep analysis / LLM 深度分析

## 🤝 Related Projects / 相关项目

- [Lab Roast](https://github.com/TerryTsq/lab-roast) — Fun version / 娱乐吐槽版
- [Citely](https://citely.ai) — Citation verification / 引用验证
- [DeepCode](https://github.com/HKUDS/DeepCode) — Paper reproduction / 论文复现

## 📄 License

MIT

---

**Star ⭐ to help more researchers self-check before submission!**

**Star ⭐ 一下，让更多科研人投稿前自查！**
