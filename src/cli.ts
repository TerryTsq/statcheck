#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { config } from 'dotenv';
import { statcheck } from './index';
import type { Issue, PassedCheck } from './types';

// 加载环境变量
config();

const program = new Command();

program
  .name('statcheck')
  .description('📊 AI 论文统计分析助手 - 投稿前自查统计严谨性')
  .version('0.1.0');

program
  .argument('<input>', '论文 PDF 路径或 arXiv URL')
  .option('-c, --checks <items>', '要执行的检查项（逗号分隔）', 'all')
  .option('-l, --language <lang>', '输出语言 (zh/en)', 'zh')
  .option('-v, --verbose', '显示详细过程')
  .option('--json', '输出 JSON 格式')
  .action(async (input: string, options: { checks: string; language: string; verbose: boolean; json: boolean }) => {
    if (!options.json) {
      console.log(chalk.bold('\n📊 StatCheck - 论文统计分析助手\n'));
    }

    const spinner = options.json ? null : ora('正在分析论文...').start();

    try {
      const result = await statcheck({
        input,
        checks: options.checks === 'all' ? undefined : options.checks.split(',') as any,
        language: options.language as 'zh' | 'en',
        verbose: options.verbose,
      });

      if (spinner) spinner.stop();

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }

      // 输出论文信息
      console.log(chalk.bold(`📄 论文：${result.paper.title}\n`));
      console.log(chalk.gray('━'.repeat(50)));

      // 输出严重问题
      const criticalIssues = result.issues.filter((i) => i.severity === 'critical');
      if (criticalIssues.length > 0) {
        console.log(chalk.bold.red(`\n🔴 严重问题 (${criticalIssues.length})\n`));
        criticalIssues.forEach((issue, i) => {
          printIssue(issue, i + 1);
        });
      }

      // 输出警告
      const warningIssues = result.issues.filter((i) => i.severity === 'warning');
      if (warningIssues.length > 0) {
        console.log(chalk.bold.yellow(`\n🟡 建议改进 (${warningIssues.length})\n`));
        warningIssues.forEach((issue, i) => {
          printIssue(issue, i + 1);
        });
      }

      // 输出提示
      const infoIssues = result.issues.filter((i) => i.severity === 'info');
      if (infoIssues.length > 0) {
        console.log(chalk.bold.blue(`\n🔵 提示 (${infoIssues.length})\n`));
        infoIssues.forEach((issue, i) => {
          printIssue(issue, i + 1);
        });
      }

      // 输出通过项
      if (result.passed.length > 0) {
        console.log(chalk.bold.green(`\n✅ 通过项 (${result.passed.length})\n`));
        result.passed.forEach((item) => {
          console.log(chalk.green(`   ✓ ${item.title}`));
        });
      }

      console.log(chalk.gray('\n' + '━'.repeat(50)));

      // 输出评分
      const scoreColor = result.score >= 7 ? 'green' : result.score >= 5 ? 'yellow' : 'red';
      console.log(chalk.bold(`\n📊 综合评分：${chalk[scoreColor](result.score + '/10')}`));

      // 输出风险等级
      const riskText = {
        low: chalk.green('低'),
        medium: chalk.yellow('中'),
        high: chalk.red('高'),
      };
      console.log(chalk.bold(`🎯 预估审稿风险：${riskText[result.riskLevel]}`));

      // 输出总结
      console.log(chalk.bold(`\n💡 总结：${result.summary}\n`));

    } catch (error) {
      if (spinner) spinner.fail('分析失败');
      console.error(chalk.red(`\n错误: ${error}`));
      process.exit(1);
    }
  });

function printIssue(issue: Issue, index: number) {
  console.log(chalk.white(`   ${index}. ${chalk.bold(issue.title)}`));
  console.log(chalk.gray(`      检测到：${issue.detected}`));
  console.log(chalk.cyan(`      建议：${issue.suggestion}`));
  if (issue.location) {
    console.log(chalk.gray(`      位置：${issue.location}`));
  }
  console.log();
}

program.parse();
