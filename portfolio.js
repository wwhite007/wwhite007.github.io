const projects = [
  ['AI 应用','多智能体协作','让多个智能体分工完成资料检索、数据分析和网页生成。','LangGraph Pydantic MCP',
   '一份研究任务可能同时需要查资料、跑代码和整理结论。如何把每一步的结果交给下一个角色，并在出错时找到原因？',
   '我参与开发了主控智能体和多个专职智能体之间的协作流程。主控拆解任务，通过共享状态传递中间结果。研究智能体改写查询并行检索，分析智能体在 Notebook 里验证数据。',
   '针对工具超时和重复调用，我加入循环检测与分级干预，并记录每次交接和工具调用，方便回放失败的任务。'],
  ['AI 应用','知识检索与长期记忆','在有限的上下文里，找回跨会话对话中真正相关的信息。','RAG Memory Embedding',
   '设备端的算力和上下文长度都有限。用户再次提起一个话题时，系统应该保留哪些旧信息？',
   '我将对话分为工作记忆、情景记忆和长期语义记忆，提取关键事实并合并重复记录。检索时结合语义和关键词匹配，再按相关性与时间重排，动态选择送入模型的内容。',
   '我搭建了网页实验平台，可以从语音转写日志追溯到记忆条目，调整检索参数，对比不同配置召回了什么。'],
  ['算法研究','上下文学习与模型记忆','探索模型从示例中学到的信息，能否转化为参数更新。','PyTorch ICL Transformer',
   '模型读过几个示例后，就能按示例完成新任务。这样的变化和用梯度下降训练模型有什么联系？',
   '我从线性注意力出发，逐层推导上下文学习与梯度更新的关系，在这一设定下实现了从上下文到权重的精确映射。',
   '标准 Softmax 注意力会限制这一映射。我进一步尝试在注意力输出空间写入记忆，实现改进的前缀微调模块，并用 LoRA 作对照。'],
  ['AI 应用','企业风险分析助手','从自然语言查询出发，整合多源指标与规则，生成分析报告。','LangGraph Dify LoRA',
   '业务数据来自不同表格，同一指标的字段名和格式也不一致。如何让报告中的判断有据可查？',
   '我将多源数据清洗并映射为统一的企业画像，拆分出指标计算、规则匹配、模型推理和报告生成等步骤，通过条件路由选择分析路径。',
   '我用结构化样本微调小参数语言模型，要求它分别输出风险类别、依据与说明，再从识别准确性、格式一致性和可解释性三个角度评估。'],
  ['算法研究','跨模态模型指纹','研究随机初始化留下的特征，能否用于判断模型的来源。','CNN Transformer 统计检验',
   '两个模型即使经过不同训练，是否仍能从隐藏层的响应中判断它们是否共享同一个初始化起点？',
   '我复现了基于随机输入的统计检验流程，提取具有稳定偏差的隐藏维度，用秩相关系数比较模型响应，并设计了图像和语音模型的实验方案。',
   '目前的重点是验证方法能否跨架构迁移。后续实验将分别考察激活函数、归一化方式和训练过程对信号的影响。'],
  ['数据建模','金融时间序列建模','从高维市场特征中提取信号，研究收益与波动之间的权衡。','Python PCA L-BFGS-B',
   '市场特征之间存在大量相关性。如何减少冗余，并直接用组合表现来评价模型？',
   '我独立完成数据预处理、特征标准化和主成分分析，在低维因子空间训练线性模型，将市场信号映射为动态组合权重。',
   '我把夏普比率写成可微的优化目标，使用 L-BFGS-B 求解，通过五折交叉验证选择模型，并检查样本外表现。']
];

const art = [
 ['#ffebdc','#ff8852','<path d="M17 48 34 17l18 31Z" fill="none"/><g fill="white"><circle cx="34" cy="15" r="12"/><circle cx="15" cy="50" r="12"/><circle cx="53" cy="50" r="12"/></g><path fill="currentColor" d="m34 22-11 8v13l11 7 11-7V30Z"/><path d="m23 30 11 7 11-7M34 37v13M30 14v3m8-3v3M11 49v3m8-3v3m30-3v3m8-3v3"/>'],
 ['#e5eaff','#90a0ff','<path fill="currentColor" d="M4 43 31 29l27 14-27 16Z"/><path fill="white" d="M4 32 31 18l27 14-27 16Z"/><path fill="currentColor" d="M4 21 31 7l27 14-27 16Z"/><path d="m21 20 10-5 9 5-9 6Z" fill="white"/><circle cx="46" cy="40" r="13" fill="white"/><path d="m55 50 9 10m-24-21q1-5 6-5"/>'],
 ['#dff3e9','#70cfaa','<g fill="none"><ellipse cx="34" cy="34" rx="31" ry="12" transform="rotate(38 34 34)"/><ellipse cx="34" cy="34" rx="31" ry="12" transform="rotate(-38 34 34)"/><ellipse cx="34" cy="34" rx="12" ry="31"/></g><circle cx="34" cy="34" r="8" fill="currentColor"/><circle cx="12" cy="18" r="5" fill="white"/><circle cx="55" cy="51" r="5" fill="currentColor"/>'],
 ['#f2e7fc','#cb9eee','<rect x="11" y="6" width="40" height="53" rx="5" fill="white"/><path d="M20 17h21M20 25h13M20 33h8"/><path fill="currentColor" d="m46 28 14 6q0 19-14 26-14-7-14-26Z"/><path d="m40 43 4 4 8-9"/>'],
 ['#fff1cc','#ffcb45','<path fill="none" d="M6 32a28 28 0 0 1 56 0M9 46q4-3 4-14a21 21 0 0 1 42 0q0 16-6 26M15 53q5-6 5-21a14 14 0 0 1 28 0q0 19-7 29M22 57q5-9 5-25a7 7 0 0 1 14 0q0 20-8 30M34 32q0 14-5 23"/><circle cx="50" cy="19" r="9" fill="currentColor"/>'],
 ['#def0fa','#64bbef','<path fill="white" d="M6 59V42h12v17m8 0V32h12v27m8 0V22h12v37"/><path d="M3 59h60M6 31l18-16 11 5L55 6M44 6h11v10"/><path fill="currentColor" d="M46 59V22h12v37Z"/>']
];
const $ = selector => document.querySelector(selector);
const modal = $('dialog');
function icon(i) {
  return `<svg aria-hidden="true" viewBox="0 0 68 68" stroke="#20212a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" fill="none" color="${art[i][1]}">${art[i][2]}</svg>`;
}
const tags = list => '<span class="tags">'+list.split(' ').map(t=>`<em>${t}</em>`).join('')+'</span>';
function show(title,content,i){
  modal.style.setProperty('--bg',art[i][0]);
  $('article').innerHTML = icon(i)+`<h2 id="title">${title}</h2>`+content;
  modal.showModal();
  modal.scrollTop=0;
}
projects.forEach(([type,title,brief,stack,question,method,detail],i)=>{
  const card=document.createElement('button');
  card.className='card';
  card.dataset.type=type;
  card.style.setProperty('--tint',art[i][1]);
  card.style.setProperty('--bg',art[i][0]);
  card.innerHTML=`<span class="top">${icon(i)}<span class="arrow" aria-hidden="true">↗</span></span><strong>${title}</strong><span class="summary">${brief}</span>${tags(stack)}`;
  card.onclick=()=>show(title,tags(stack)+`<h3>核心问题</h3><p>${question}</p><h3>我的工作</h3><p>${method}</p><p>${detail}</p>`,i);
  $('#grid').append(card);
});
['全部',...new Set(projects.map(p=>p[0]))].forEach((type,i)=>{
  const btn=document.createElement('button');
  btn.textContent=type;
  btn.setAttribute('aria-pressed',i===0);
  btn.onclick=()=>{
    for(const el of $('#filters').children) el.setAttribute('aria-pressed',el===btn);
    for(const el of $('#grid').children) el.hidden=!!i && el.dataset.type!==type;
  };
  $('#filters').append(btn);
});
$('#bio').onclick=()=>show('关于 White',`<p>我从应用数学走进 AI 开发，感兴趣的是模型如何利用信息。做应用时，我会追踪智能体检索到了什么、为什么调用某个工具。做研究时，我会进一步问，这些信息在模型内部是怎样被保存的？</p><h3>常用工具</h3>${tags('Python PyTorch LangGraph SQL Git Docker')}`,2);
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) modal.close();
};
const updateNav=()=>document.querySelectorAll('nav a').forEach(a=>{
  const active=$('#work').getBoundingClientRect().top < innerHeight*.4;
  if(active===(a.hash==='#work')) a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
});
addEventListener('scroll',updateNav);
updateNav();