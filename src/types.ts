/**
 * 检查类型定义
 */

// 问题严重程度
export type Severity = 'critical' | 'warning' | 'info';

// 检查类别
export type CheckCategory =
  | 'randomness'      // 随机性
  | 'significance'    // 统计显著性
  | 'baseline'        // Baseline 合理性
  | 'ablation'        // 消融实验
  | 'dataset'         // 数据集
  | 'reproducibility';// 可复现性

// 单个问题
export interface Issue {
  id: string;
  category: CheckCategory;
  severity: Severity;
  title: string;
  description: string;
  detected: string;      // 检测到的内容
  suggestion: string;    // 改进建议
  location?: string;     // 在论文中的位置
}

// 通过的检查项
export interface PassedCheck {
  category: CheckCategory;
  title: string;
  description: string;
}

// 检查结果
export interface CheckResult {
  paper: {
    title: string;
    abstract?: string;
    content: string;
  };
  issues: Issue[];
  passed: PassedCheck[];
  score: number;           // 0-10 分
  riskLevel: 'low' | 'medium' | 'high';  // 审稿风险
  summary: string;
}

// 检查选项
export interface CheckOptions {
  input: string;           // PDF 路径或 arXiv URL
  checks?: CheckCategory[];// 要执行的检查类别
  language?: 'zh' | 'en';  // 输出语言
  verbose?: boolean;       // 详细输出
}

// 检查器接口
export interface Checker {
  category: CheckCategory;
  name: string;
  check(content: string): Promise<{
    issues: Issue[];
    passed: PassedCheck[];
  }>;
}
