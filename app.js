const questionInput = document.querySelector('#question');
const answerButton = document.querySelector('#answerButton');
const clearButton = document.querySelector('#clearButton');
const answerBox = document.querySelector('#answer');
const stepsBox = document.querySelector('#steps');

const knowledgeBase = [
  {
    keywords: ['是什么', '介绍', 'codex', '能做什么'],
    answer: 'Codex 是面向软件开发任务的 AI 编程助手，可以阅读项目、解释代码、编写功能、修复问题、运行检查，并把变更整理成清晰说明。',
    steps: [
      '先把你的目标说清楚，例如“新增登录页”或“修复单元测试失败”。',
      'Codex 会查看相关文件，理解项目结构和已有约定。',
      '它会修改代码、补充文档或测试，并尽量复用项目现有风格。',
      '完成后运行适合的检查，并总结改动和验证结果。'
    ]
  },
  {
    keywords: ['修改', '项目', '代码', '开发', '功能'],
    answer: '让 Codex 修改项目时，最好提供明确目标、验收标准和限制条件。Codex 会按步骤定位文件、实施修改并验证结果。',
    steps: [
      '描述期望结果：说明要新增、删除或调整什么行为。',
      '补充上下文：指出相关页面、接口、错误信息或复现步骤。',
      '等待 Codex 分析代码并编辑文件。',
      '查看 Codex 给出的测试命令、结果和变更摘要。'
    ]
  },
  {
    keywords: ['步骤', '怎么用', '使用', '入门'],
    answer: '使用 Codex 的核心流程是：提出任务、让它分析、审阅改动、运行验证、再根据反馈迭代。',
    steps: [
      '准备一个具体任务，避免只说“优化一下”。',
      '说明成功标准，例如性能指标、页面效果或测试应通过。',
      '让 Codex 执行后，重点审阅关键文件和边界场景。',
      '如果结果不完整，继续用自然语言指出要调整的地方。'
    ]
  }
];

function findResponse(question) {
  const normalized = question.toLowerCase();
  return knowledgeBase.find(item => item.keywords.some(keyword => normalized.includes(keyword))) || {
    answer: `你问的是“${question}”。Codex 通常会先理解需求，再检查相关代码，最后给出实现方案、代码修改和验证步骤。`,
    steps: [
      '把问题拆成目标、背景、约束和期望输出。',
      '查找项目中最相关的文件或命令。',
      '根据现有代码风格提出或实施修改。',
      '运行测试或检查命令，确认结果是否符合预期。',
      '用摘要说明改动、风险和后续建议。'
    ]
  };
}

function renderResponse() {
  const question = questionInput.value.trim();
  stepsBox.innerHTML = '';

  if (!question) {
    answerBox.textContent = '请输入一个关于 Codex 的问题。';
    answerBox.classList.add('muted');
    return;
  }

  const response = findResponse(question);
  answerBox.textContent = response.answer;
  answerBox.classList.remove('muted');
  response.steps.forEach(step => {
    const item = document.createElement('li');
    item.textContent = step;
    stepsBox.appendChild(item);
  });
}

answerButton.addEventListener('click', renderResponse);
clearButton.addEventListener('click', () => {
  questionInput.value = '';
  answerBox.textContent = '请先输入问题，然后点击“生成答案”。';
  answerBox.classList.add('muted');
  stepsBox.innerHTML = '';
  questionInput.focus();
});
questionInput.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
    renderResponse();
  }
});
