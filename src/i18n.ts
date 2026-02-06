/**
 * 国际化支持
 */

export type Language = 'zh' | 'en';

export const i18n = {
  zh: {
    // CLI 文本
    cli: {
      title: '📊 StatCheck - 论文统计分析助手',
      parsing: '正在分析论文...',
      paper: '📄 论文',
      critical: '🔴 严重问题',
      warning: '🟡 建议改进',
      info: '🔵 提示',
      passed: '✅ 通过项',
      score: '📊 综合评分',
      risk: '🎯 预估审稿风险',
      summary: '💡 总结',
      error: '错误',
      detected: '检测到',
      suggestion: '建议',
      location: '位置',
    },

    // 风险等级
    riskLevels: {
      low: '低',
      medium: '中',
      high: '高',
    },

    // 检查类别名称
    categories: {
      randomness: '随机性检查',
      significance: '统计显著性检查',
      baseline: 'Baseline 合理性检查',
      ablation: '消融实验检查',
      dataset: '数据集检查',
      reproducibility: '可复现性检查',
    },

    // 问题标题
    issues: {
      'seed-insufficient': '随机种子不足',
      'seed-not-found': '未明确报告随机种子数量',
      'std-missing': '未报告标准差',
      'pvalue-missing': '缺少统计显著性检验',
      'correction-missing': '多重比较未校正',
      'sota-missing': '未明确对比 SOTA',
      'baseline-outdated': 'Baseline 可能过时',
      'ablation-missing': '缺少消融实验',
      'split-unclear': '数据划分不明确',
      'code-missing': '未提供代码',
      'hyperparam-incomplete': '超参数可能不完整',
    },

    // 问题描述
    descriptions: {
      'seed-insufficient': '实验运行的随机种子数量不足，可能导致结果不稳定',
      'seed-not-found': '论文中未找到明确的随机种子数量说明',
      'std-missing': '实验结果未包含标准差或置信区间',
      'pvalue-missing': '未报告 p 值或统计显著性检验结果',
      'correction-missing': '存在多组比较但未进行多重比较校正',
      'sota-missing': '论文中未明确提到与 SOTA 方法的对比',
      'baseline-outdated': '引用的最新方法年份较早',
      'ablation-missing': '未检测到消融实验或消融分析',
      'split-unclear': '未明确说明 train/val/test 划分',
      'code-missing': '未检测到代码开源或代码链接',
      'hyperparam-incomplete': '检测到的超参数说明较少',
    },

    // 建议
    suggestions: {
      'seed-insufficient': '建议至少使用 5 个随机种子，最好 10 个',
      'seed-not-found': '建议明确报告实验运行的随机种子数量',
      'std-missing': '建议报告多次实验的均值±标准差',
      'pvalue-missing': '建议添加配对 t-test、Wilcoxon 检验或 bootstrap 检验',
      'correction-missing': '建议使用 Bonferroni 或 FDR 校正',
      'sota-missing': '建议明确说明与当前 SOTA 方法的对比',
      'baseline-outdated': '建议添加近两年的最新方法对比',
      'ablation-missing': '建议添加消融实验，验证各模块的有效性',
      'split-unclear': '建议明确说明数据集划分方式和比例',
      'code-missing': '强烈建议开源代码以提高可复现性',
      'hyperparam-incomplete': '建议完整报告 learning rate、batch size、epochs、optimizer 等',
    },

    // 通过项
    passed: {
      'seed-sufficient': '随机种子充足',
      'std-reported': '报告了均值±标准差',
      'pvalue-reported': '报告了统计显著性',
      'ci-reported': '报告了置信区间',
      'sota-compared': '包含 SOTA 对比',
      'baseline-recent': 'Baseline 较新',
      'ablation-included': '包含消融实验',
      'dataset-public': '数据集公开可获取',
      'split-explained': 'Train/Test 划分已说明',
      'leakage-discussed': '讨论了数据泄露问题',
      'code-available': '代码开源',
      'hyperparam-complete': '超参数报告较完整',
      'env-explained': '说明了运行环境',
    },

    // 总结
    summaries: {
      good: '论文统计严谨性良好，建议继续保持',
      multipleCritical: '存在多个严重问题，建议在投稿前重点修改',
      oneCritical: '存在严重问题需要修改，其他方面可以优化',
      acceptable: '整体尚可，建议根据提示进行优化',
    },
  },

  en: {
    // CLI text
    cli: {
      title: '📊 StatCheck - Paper Statistics Analyzer',
      parsing: 'Analyzing paper...',
      paper: '📄 Paper',
      critical: '🔴 Critical Issues',
      warning: '🟡 Warnings',
      info: '🔵 Info',
      passed: '✅ Passed',
      score: '📊 Overall Score',
      risk: '🎯 Review Risk',
      summary: '💡 Summary',
      error: 'Error',
      detected: 'Detected',
      suggestion: 'Suggestion',
      location: 'Location',
    },

    // Risk levels
    riskLevels: {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
    },

    // Category names
    categories: {
      randomness: 'Randomness Check',
      significance: 'Statistical Significance Check',
      baseline: 'Baseline Validity Check',
      ablation: 'Ablation Study Check',
      dataset: 'Dataset Check',
      reproducibility: 'Reproducibility Check',
    },

    // Issue titles
    issues: {
      'seed-insufficient': 'Insufficient Random Seeds',
      'seed-not-found': 'Random Seed Count Not Reported',
      'std-missing': 'Standard Deviation Not Reported',
      'pvalue-missing': 'Missing Statistical Significance Test',
      'correction-missing': 'Multiple Comparison Not Corrected',
      'sota-missing': 'SOTA Comparison Not Clear',
      'baseline-outdated': 'Baseline May Be Outdated',
      'ablation-missing': 'Missing Ablation Study',
      'split-unclear': 'Data Split Not Clear',
      'code-missing': 'Code Not Provided',
      'hyperparam-incomplete': 'Hyperparameters May Be Incomplete',
    },

    // Issue descriptions
    descriptions: {
      'seed-insufficient': 'Insufficient random seeds may lead to unstable results',
      'seed-not-found': 'No clear random seed count found in the paper',
      'std-missing': 'Results do not include standard deviation or confidence interval',
      'pvalue-missing': 'No p-value or statistical significance test reported',
      'correction-missing': 'Multiple comparisons without correction',
      'sota-missing': 'No clear comparison with SOTA methods',
      'baseline-outdated': 'Most recent baseline method is from an earlier year',
      'ablation-missing': 'No ablation study or ablative analysis detected',
      'split-unclear': 'Train/val/test split not clearly explained',
      'code-missing': 'No code repository or open source link detected',
      'hyperparam-incomplete': 'Few hyperparameters documented',
    },

    // Suggestions
    suggestions: {
      'seed-insufficient': 'Use at least 5 random seeds, preferably 10',
      'seed-not-found': 'Clearly report the number of random seeds used',
      'std-missing': 'Report mean ± standard deviation across multiple runs',
      'pvalue-missing': 'Add paired t-test, Wilcoxon test, or bootstrap test',
      'correction-missing': 'Use Bonferroni or FDR correction',
      'sota-missing': 'Clearly compare with current SOTA methods',
      'baseline-outdated': 'Add comparisons with methods from the last 2 years',
      'ablation-missing': 'Add ablation study to validate each component',
      'split-unclear': 'Clearly explain data split ratios and methodology',
      'code-missing': 'Strongly recommend open-sourcing code for reproducibility',
      'hyperparam-incomplete': 'Report learning rate, batch size, epochs, optimizer, etc.',
    },

    // Passed items
    passed: {
      'seed-sufficient': 'Sufficient Random Seeds',
      'std-reported': 'Mean ± Std Reported',
      'pvalue-reported': 'Statistical Significance Reported',
      'ci-reported': 'Confidence Interval Reported',
      'sota-compared': 'SOTA Comparison Included',
      'baseline-recent': 'Recent Baselines',
      'ablation-included': 'Ablation Study Included',
      'dataset-public': 'Dataset Publicly Available',
      'split-explained': 'Train/Test Split Explained',
      'leakage-discussed': 'Data Leakage Discussed',
      'code-available': 'Code Available',
      'hyperparam-complete': 'Hyperparameters Complete',
      'env-explained': 'Environment Explained',
    },

    // Summaries
    summaries: {
      good: 'Good statistical rigor. Keep up the good work.',
      multipleCritical: 'Multiple critical issues found. Major revisions recommended before submission.',
      oneCritical: 'Critical issues need to be addressed. Other areas can be improved.',
      acceptable: 'Overall acceptable. Consider the suggestions for improvement.',
    },
  },
};

export function t(lang: Language) {
  return i18n[lang];
}
