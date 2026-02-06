/**
 * 测试脚本 - 模拟论文内容进行检查
 */

import { statcheck } from './index';

const testPaper = `
Title: MM-BERT: A Multi-Modal BERT for Sentiment Analysis

Abstract:
We propose MM-BERT, a multi-modal sentiment analysis method based on Transformer.
Our method achieves 85.3% accuracy on CMU-MOSI dataset, outperforming the baseline by 2.1%.
We run experiments with 3 random seeds on a single V100 GPU for 24 hours.
Code will be released soon.

1. Introduction
Sentiment analysis is an important task in NLP. Recent works (Smith 2020, Jones 2021) have shown
that multi-modal approaches can improve performance. However, existing methods (Wang 2019) 
still have limitations.

2. Method
We propose a cross-modal attention module to fuse text, image and audio features.
The model uses BERT as the text encoder and ResNet as the image encoder.

3. Experiments
3.1 Dataset
We evaluate on CMU-MOSI dataset which contains 2199 video clips.
We use the standard train/val/test split.

3.2 Implementation Details
We use Adam optimizer with learning rate 1e-4 and batch size 32.
Training takes 24 hours on a single NVIDIA V100 GPU.

3.3 Results
Our method achieves 85.3% accuracy, compared to:
- TextCNN (2018): 78.2%
- MISA (2020): 83.1%
- Self-MM (2021): 84.0%

3.4 Ablation Study
We conduct ablation experiments:
- w/o cross-modal attention: 82.1%
- w/o image encoder: 83.5%

4. Conclusion
We propose MM-BERT for multi-modal sentiment analysis.
`;

async function main() {
  console.log('🧪 StatCheck 测试\n');

  const result = await statcheck({
    input: testPaper,
    language: 'zh',
    verbose: true,
  });

  console.log('\n' + '='.repeat(50));
  console.log('\n📋 检查结果：\n');

  console.log('🔴 严重问题：');
  result.issues
    .filter((i) => i.severity === 'critical')
    .forEach((i) => console.log(`   - ${i.title}: ${i.detected}`));

  console.log('\n🟡 警告：');
  result.issues
    .filter((i) => i.severity === 'warning')
    .forEach((i) => console.log(`   - ${i.title}: ${i.detected}`));

  console.log('\n✅ 通过：');
  result.passed.forEach((p) => console.log(`   - ${p.title}`));

  console.log(`\n📊 评分：${result.score}/10`);
  console.log(`🎯 风险：${result.riskLevel}`);
  console.log(`💡 总结：${result.summary}`);
}

main().catch(console.error);
