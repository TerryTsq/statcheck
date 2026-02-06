import type { CheckOptions, CheckResult, CheckCategory, Issue, PassedCheck } from './types';
import { allCheckers } from './checkers';
import { extractPaper } from './paper';

/**
 * 主函数：执行论文统计检查
 */
export async function statcheck(options: CheckOptions): Promise<CheckResult> {
  const { input, checks, language = 'zh', verbose = false } = options;

  // 1. 提取论文内容
  const paper = await extractPaper(input);

  if (verbose) {
    console.log(`📄 论文：${paper.title}`);
    console.log(`📝 内容长度：${paper.content.length} 字符`);
  }

  // 2. 确定要执行的检查
  const checkCategories: CheckCategory[] = checks || [
    'randomness',
    'significance',
    'baseline',
    'ablation',
    'dataset',
    'reproducibility',
  ];

  const checkersToRun = allCheckers.filter((c) => checkCategories.includes(c.category));

  // 3. 执行所有检查
  const allIssues: Issue[] = [];
  const allPassed: PassedCheck[] = [];

  for (const checker of checkersToRun) {
    if (verbose) {
      console.log(`🔍 执行检查：${checker.name}`);
    }

    const result = await checker.check(paper.content);
    allIssues.push(...result.issues);
    allPassed.push(...result.passed);
  }

  // 4. 计算评分
  const score = calculateScore(allIssues, allPassed);
  const riskLevel = calculateRiskLevel(allIssues);

  // 5. 生成总结
  const summary = generateSummary(allIssues, allPassed, language);

  return {
    paper,
    issues: allIssues,
    passed: allPassed,
    score,
    riskLevel,
    summary,
  };
}

/**
 * 计算评分 (0-10)
 */
function calculateScore(issues: Issue[], passed: PassedCheck[]): number {
  let score = 10;

  // 扣分
  for (const issue of issues) {
    switch (issue.severity) {
      case 'critical':
        score -= 1.5;
        break;
      case 'warning':
        score -= 0.8;
        break;
      case 'info':
        score -= 0.3;
        break;
    }
  }

  // 加分（通过的检查）
  score += passed.length * 0.2;

  // 限制范围
  return Math.max(0, Math.min(10, Math.round(score * 10) / 10));
}

/**
 * 计算审稿风险等级
 */
function calculateRiskLevel(issues: Issue[]): 'low' | 'medium' | 'high' {
  const criticalCount = issues.filter((i) => i.severity === 'critical').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;

  if (criticalCount >= 2 || (criticalCount >= 1 && warningCount >= 2)) {
    return 'high';
  }
  if (criticalCount >= 1 || warningCount >= 2) {
    return 'medium';
  }
  return 'low';
}

/**
 * 生成总结
 */
function generateSummary(issues: Issue[], passed: PassedCheck[], language: 'zh' | 'en'): string {
  const criticalCount = issues.filter((i) => i.severity === 'critical').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;

  if (language === 'zh') {
    if (criticalCount === 0 && warningCount === 0) {
      return '论文统计严谨性良好，建议继续保持';
    }
    if (criticalCount >= 2) {
      return '存在多个严重问题，建议在投稿前重点修改';
    }
    if (criticalCount >= 1) {
      return '存在严重问题需要修改，其他方面可以优化';
    }
    return '整体尚可，建议根据提示进行优化';
  } else {
    if (criticalCount === 0 && warningCount === 0) {
      return 'Good statistical rigor. Keep up the good work.';
    }
    if (criticalCount >= 2) {
      return 'Multiple critical issues found. Major revisions recommended before submission.';
    }
    if (criticalCount >= 1) {
      return 'Critical issues need to be addressed. Other areas can be improved.';
    }
    return 'Overall acceptable. Consider the suggestions for improvement.';
  }
}

export * from './types';
export { allCheckers } from './checkers';
