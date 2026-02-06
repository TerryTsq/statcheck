import type { Checker, Issue, PassedCheck } from './types';

/**
 * 随机性检查器
 * 检查：seed 数量、均值±标准差、多次实验
 */
export const randomnessChecker: Checker = {
  category: 'randomness',
  name: '随机性检查',

  async check(content: string) {
    const issues: Issue[] = [];
    const passed: PassedCheck[] = [];

    // 1. 检查 seed 数量
    const seedPatterns = [
      /(\d+)\s*(?:random\s*)?seeds?/gi,
      /seeds?\s*(?:=|:)?\s*(\d+)/gi,
      /run(?:s|ning)?\s*(\d+)\s*times?/gi,
      /(\d+)\s*independent\s*runs?/gi,
      /随机种子[：:]\s*(\d+)/g,
      /运行\s*(\d+)\s*次/g,
    ];

    let seedCount = 0;
    for (const pattern of seedPatterns) {
      const matches = content.matchAll(pattern);
      for (const match of matches) {
        const num = parseInt(match[1], 10);
        if (num > 0 && num < 100) {
          seedCount = Math.max(seedCount, num);
        }
      }
    }

    if (seedCount > 0 && seedCount < 5) {
      issues.push({
        id: 'seed-insufficient',
        category: 'randomness',
        severity: 'critical',
        title: '随机种子不足',
        description: '实验运行的随机种子数量不足，可能导致结果不稳定',
        detected: `${seedCount} seeds`,
        suggestion: '建议至少使用 5 个随机种子，最好 10 个',
        location: '实验设置部分',
      });
    } else if (seedCount >= 5) {
      passed.push({
        category: 'randomness',
        title: '随机种子充足',
        description: `使用了 ${seedCount} 个随机种子`,
      });
    } else {
      issues.push({
        id: 'seed-not-found',
        category: 'randomness',
        severity: 'warning',
        title: '未明确报告随机种子数量',
        description: '论文中未找到明确的随机种子数量说明',
        detected: '未检测到',
        suggestion: '建议明确报告实验运行的随机种子数量',
      });
    }

    // 2. 检查是否报告均值±标准差
    const stdPatterns = [
      /±\s*\d+\.?\d*/g,
      /\+\/-\s*\d+\.?\d*/g,
      /\\pm\s*\d+\.?\d*/g,
      /mean.*std/gi,
      /average.*deviation/gi,
      /均值.*标准差/g,
    ];

    let hasStd = false;
    for (const pattern of stdPatterns) {
      if (pattern.test(content)) {
        hasStd = true;
        break;
      }
    }

    if (hasStd) {
      passed.push({
        category: 'randomness',
        title: '报告了均值±标准差',
        description: '实验结果包含标准差信息',
      });
    } else {
      issues.push({
        id: 'std-missing',
        category: 'randomness',
        severity: 'warning',
        title: '未报告标准差',
        description: '实验结果未包含标准差或置信区间',
        detected: '未检测到 ± 或标准差',
        suggestion: '建议报告多次实验的均值±标准差',
      });
    }

    return { issues, passed };
  },
};

/**
 * 统计显著性检查器
 * 检查：p 值、置信区间、效应量、多重比较校正
 */
export const significanceChecker: Checker = {
  category: 'significance',
  name: '统计显著性检查',

  async check(content: string) {
    const issues: Issue[] = [];
    const passed: PassedCheck[] = [];

    // 1. 检查 p 值
    const pValuePatterns = [
      /p\s*[<>=]\s*0\.\d+/gi,
      /p-value/gi,
      /statistical(?:ly)?\s*significant/gi,
      /显著性/g,
    ];

    let hasPValue = false;
    for (const pattern of pValuePatterns) {
      if (pattern.test(content)) {
        hasPValue = true;
        break;
      }
    }

    if (hasPValue) {
      passed.push({
        category: 'significance',
        title: '报告了统计显著性',
        description: '论文包含 p 值或显著性检验',
      });
    } else {
      issues.push({
        id: 'pvalue-missing',
        category: 'significance',
        severity: 'critical',
        title: '缺少统计显著性检验',
        description: '未报告 p 值或统计显著性检验结果',
        detected: '未检测到 p 值',
        suggestion: '建议添加配对 t-test、Wilcoxon 检验或 bootstrap 检验',
      });
    }

    // 2. 检查置信区间
    const ciPatterns = [
      /confidence\s*interval/gi,
      /95%\s*CI/gi,
      /CI\s*[:\[]/gi,
      /置信区间/g,
    ];

    let hasCI = false;
    for (const pattern of ciPatterns) {
      if (pattern.test(content)) {
        hasCI = true;
        break;
      }
    }

    if (hasCI) {
      passed.push({
        category: 'significance',
        title: '报告了置信区间',
        description: '实验结果包含置信区间',
      });
    }

    // 3. 检查多重比较校正
    const correctionPatterns = [
      /bonferroni/gi,
      /holm/gi,
      /fdr/gi,
      /false\s*discovery\s*rate/gi,
      /multiple\s*comparison/gi,
      /多重比较/g,
    ];

    let hasCorrection = false;
    for (const pattern of correctionPatterns) {
      if (pattern.test(content)) {
        hasCorrection = true;
        break;
      }
    }

    // 检查是否有多组比较
    const multiComparePatterns = [
      /compar(?:e|ing|ison).*(?:multiple|several|many)/gi,
      /多个.*比较/g,
    ];

    let hasMultiCompare = false;
    for (const pattern of multiComparePatterns) {
      if (pattern.test(content)) {
        hasMultiCompare = true;
        break;
      }
    }

    if (hasMultiCompare && !hasCorrection) {
      issues.push({
        id: 'correction-missing',
        category: 'significance',
        severity: 'warning',
        title: '多重比较未校正',
        description: '存在多组比较但未进行多重比较校正',
        detected: '检测到多组比较',
        suggestion: '建议使用 Bonferroni 或 FDR 校正',
      });
    }

    return { issues, passed };
  },
};

/**
 * Baseline 合理性检查器
 */
export const baselineChecker: Checker = {
  category: 'baseline',
  name: 'Baseline 合理性检查',

  async check(content: string) {
    const issues: Issue[] = [];
    const passed: PassedCheck[] = [];

    // 1. 检查是否提到 SOTA
    const sotaPatterns = [
      /state-of-the-art/gi,
      /SOTA/g,
      /最先进/g,
      /best\s*(?:performing|result)/gi,
    ];

    let hasSOTA = false;
    for (const pattern of sotaPatterns) {
      if (pattern.test(content)) {
        hasSOTA = true;
        break;
      }
    }

    if (hasSOTA) {
      passed.push({
        category: 'baseline',
        title: '包含 SOTA 对比',
        description: '论文提到了与 SOTA 方法的对比',
      });
    } else {
      issues.push({
        id: 'sota-missing',
        category: 'baseline',
        severity: 'warning',
        title: '未明确对比 SOTA',
        description: '论文中未明确提到与 SOTA 方法的对比',
        detected: '未检测到 SOTA 相关描述',
        suggestion: '建议明确说明与当前 SOTA 方法的对比',
      });
    }

    // 2. 检查 baseline 年份
    const currentYear = new Date().getFullYear();
    const yearPattern = /\((\d{4})\)/g;
    const years: number[] = [];
    
    let match;
    while ((match = yearPattern.exec(content)) !== null) {
      const year = parseInt(match[1], 10);
      if (year >= 2015 && year <= currentYear) {
        years.push(year);
      }
    }

    if (years.length > 0) {
      const maxYear = Math.max(...years);
      const minAcceptableYear = currentYear - 2;

      if (maxYear < minAcceptableYear) {
        issues.push({
          id: 'baseline-outdated',
          category: 'baseline',
          severity: 'warning',
          title: 'Baseline 可能过时',
          description: `引用的最新方法是 ${maxYear} 年`,
          detected: `最新引用年份: ${maxYear}`,
          suggestion: `建议添加 ${currentYear - 1}-${currentYear} 年的最新方法对比`,
        });
      } else {
        passed.push({
          category: 'baseline',
          title: 'Baseline 较新',
          description: `包含 ${maxYear} 年的方法对比`,
        });
      }
    }

    return { issues, passed };
  },
};

/**
 * 消融实验检查器
 */
export const ablationChecker: Checker = {
  category: 'ablation',
  name: '消融实验检查',

  async check(content: string) {
    const issues: Issue[] = [];
    const passed: PassedCheck[] = [];

    // 检查是否有消融实验
    const ablationPatterns = [
      /ablation\s*stud(?:y|ies)/gi,
      /ablation\s*experiment/gi,
      /ablative\s*analysis/gi,
      /消融实验/g,
      /消融分析/g,
      /w\/o\s+\w+/gi,  // w/o attention
      /without\s+(?:the\s+)?\w+\s+module/gi,
    ];

    let hasAblation = false;
    for (const pattern of ablationPatterns) {
      if (pattern.test(content)) {
        hasAblation = true;
        break;
      }
    }

    if (hasAblation) {
      passed.push({
        category: 'ablation',
        title: '包含消融实验',
        description: '论文包含消融实验分析',
      });
    } else {
      issues.push({
        id: 'ablation-missing',
        category: 'ablation',
        severity: 'warning',
        title: '缺少消融实验',
        description: '未检测到消融实验或消融分析',
        detected: '未检测到',
        suggestion: '建议添加消融实验，验证各模块的有效性',
      });
    }

    return { issues, passed };
  },
};

/**
 * 数据集检查器
 */
export const datasetChecker: Checker = {
  category: 'dataset',
  name: '数据集检查',

  async check(content: string) {
    const issues: Issue[] = [];
    const passed: PassedCheck[] = [];

    // 1. 检查数据集是否公开
    const publicPatterns = [
      /public(?:ly)?\s*available/gi,
      /open\s*source/gi,
      /released/gi,
      /公开数据/g,
      /开源/g,
    ];

    let isPublic = false;
    for (const pattern of publicPatterns) {
      if (pattern.test(content)) {
        isPublic = true;
        break;
      }
    }

    if (isPublic) {
      passed.push({
        category: 'dataset',
        title: '数据集公开可获取',
        description: '使用的数据集是公开的',
      });
    }

    // 2. 检查 train/test 划分
    const splitPatterns = [
      /train(?:ing)?.*test/gi,
      /train.*val(?:idation)?.*test/gi,
      /split/gi,
      /训练集.*测试集/g,
    ];

    let hasSplit = false;
    for (const pattern of splitPatterns) {
      if (pattern.test(content)) {
        hasSplit = true;
        break;
      }
    }

    if (hasSplit) {
      passed.push({
        category: 'dataset',
        title: 'Train/Test 划分已说明',
        description: '论文说明了数据集划分方式',
      });
    } else {
      issues.push({
        id: 'split-unclear',
        category: 'dataset',
        severity: 'info',
        title: '数据划分不明确',
        description: '未明确说明 train/val/test 划分',
        detected: '未检测到明确划分说明',
        suggestion: '建议明确说明数据集划分方式和比例',
      });
    }

    // 3. 检查数据泄露风险
    const leakagePatterns = [
      /data\s*leak/gi,
      /information\s*leak/gi,
      /overlap/gi,
      /数据泄露/g,
    ];

    let mentionsLeakage = false;
    for (const pattern of leakagePatterns) {
      if (pattern.test(content)) {
        mentionsLeakage = true;
        break;
      }
    }

    if (mentionsLeakage) {
      passed.push({
        category: 'dataset',
        title: '讨论了数据泄露问题',
        description: '论文提到了数据泄露相关内容',
      });
    }

    return { issues, passed };
  },
};

/**
 * 可复现性检查器
 */
export const reproducibilityChecker: Checker = {
  category: 'reproducibility',
  name: '可复现性检查',

  async check(content: string) {
    const issues: Issue[] = [];
    const passed: PassedCheck[] = [];

    // 1. 检查代码是否开源
    const codePatterns = [
      /code.*(?:available|released|github|gitlab)/gi,
      /github\.com/gi,
      /open\s*source.*code/gi,
      /代码.*开源/g,
      /开源.*代码/g,
    ];

    let hasCode = false;
    for (const pattern of codePatterns) {
      if (pattern.test(content)) {
        hasCode = true;
        break;
      }
    }

    if (hasCode) {
      passed.push({
        category: 'reproducibility',
        title: '代码开源',
        description: '论文提供了代码链接',
      });
    } else {
      issues.push({
        id: 'code-missing',
        category: 'reproducibility',
        severity: 'warning',
        title: '未提供代码',
        description: '未检测到代码开源或代码链接',
        detected: '未检测到',
        suggestion: '强烈建议开源代码以提高可复现性',
      });
    }

    // 2. 检查超参数
    const hyperParamPatterns = [
      /learning\s*rate/gi,
      /batch\s*size/gi,
      /epoch/gi,
      /optimizer/gi,
      /学习率/g,
      /批大小/g,
    ];

    let hyperParamCount = 0;
    for (const pattern of hyperParamPatterns) {
      if (pattern.test(content)) {
        hyperParamCount++;
      }
    }

    if (hyperParamCount >= 3) {
      passed.push({
        category: 'reproducibility',
        title: '超参数报告较完整',
        description: '论文报告了主要超参数',
      });
    } else {
      issues.push({
        id: 'hyperparam-incomplete',
        category: 'reproducibility',
        severity: 'info',
        title: '超参数可能不完整',
        description: '检测到的超参数说明较少',
        detected: `检测到 ${hyperParamCount} 类超参数`,
        suggestion: '建议完整报告 learning rate、batch size、epochs、optimizer 等',
      });
    }

    // 3. 检查环境说明
    const envPatterns = [
      /GPU/gi,
      /CUDA/gi,
      /PyTorch/gi,
      /TensorFlow/gi,
      /environment/gi,
      /运行环境/g,
    ];

    let hasEnv = false;
    for (const pattern of envPatterns) {
      if (pattern.test(content)) {
        hasEnv = true;
        break;
      }
    }

    if (hasEnv) {
      passed.push({
        category: 'reproducibility',
        title: '说明了运行环境',
        description: '论文提到了运行环境信息',
      });
    }

    return { issues, passed };
  },
};

/**
 * 所有检查器
 */
export const allCheckers: Checker[] = [
  randomnessChecker,
  significanceChecker,
  baselineChecker,
  ablationChecker,
  datasetChecker,
  reproducibilityChecker,
];
