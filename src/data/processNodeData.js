// 工艺节点对比数据
export const comparisonData = {
  tsmc_vs_intel: {
    line: [171.3, 123.7],
    radar: [[171.3, 10, 30, 14, 35], [123.7, 7, 32, 5, 25]],
    names: ['TSMC N5', 'Intel 4'],
    title: '台积电 vs 英特尔 工艺节点晶体管密度对比',
    legend: ['台积电 (TSMC)', '英特尔 (Intel)'],
    radarTitle: 'TSMC N5 vs Intel 4 多维参数对比'
  },
  tsmc_vs_samsung: {
    line: [171.3, 156.0],
    radar: [[171.3, 10, 30, 14, 35], [156.0, 8, 31, 10, 30]],
    names: ['TSMC N5', 'Samsung 5nm'],
    title: '台积电 vs 三星 工艺节点晶体管密度对比',
    legend: ['台积电 (TSMC)', '三星'],
    radarTitle: 'TSMC N5 vs Samsung 5nm 多维参数对比'
  },
  intel_vs_samsung: {
    line: [123.7, 156.0],
    radar: [[123.7, 7, 32, 5, 25], [156.0, 8, 31, 10, 30]],
    names: ['Intel 4', 'Samsung 5nm'],
    title: '英特尔 vs 三星 工艺节点晶体管密度对比',
    legend: ['英特尔 (Intel)', '三星'],
    radarTitle: 'Intel 4 vs Samsung 5nm 多维参数对比'
  }
};

// 雷达图维度配置
export const radarIndicators = [
  { name: '晶体管密度', max: 300, key: 'density', source: '[1] TSMC 2020 IEDM' },
  { name: '栅极长度(nm)', max: 20, key: 'gateLength', source: '[2] Intel Technology White Paper 2023' },
  { name: 'Fin间距(nm)', max: 50, key: 'finPitch', source: '[3] WikiChip.org' },
  { name: 'EUV层数', max: 20, key: 'euvLayers', source: '[4] Samsung Foundry Forum 2021' },
  { name: '能效提升(%)', max: 50, key: 'powerEfficiency', source: '[5] IEEE ISSCC 2022' }
];

// 时间线数据
export const timelineData = [
  {
    year: '2015',
    content: 'Intel 14nm (Broadwell)',
    url: 'https://www.intel.com',
    color: '#1890ff',
    manufacturer: 'intel',
    details: {
      density: '37.5 MTr/mm²',
      features: '14nm工艺，首次采用FinFET晶体管',
      history: 'Intel 14nm工艺标志着FinFET技术的成熟应用，相比22nm工艺性能提升15%，功耗降低30%',
      impact: '成为当时业界最先进的制程工艺，为后续10nm、7nm工艺奠定基础'
    }
  },
  {
    year: '2016',
    content: 'TSMC 16nm FinFET',
    url: 'https://www.tsmc.com',
    color: '#ff4d4f',
    manufacturer: 'tsmc',
    details: {
      density: '28.9 MTr/mm²',
      features: '16FF+工艺，低功耗优化',
      history: '台积电16nm FinFET工艺首次量产，相比20nm工艺性能提升40%，功耗降低50%',
      impact: '成为苹果A9芯片的代工工艺，标志着台积电在先进制程领域的崛起'
    }
  },
  {
    year: '2018',
    content: 'TSMC 7nm (N7)',
    url: 'https://www.tsmc.com',
    color: '#ff4d4f',
    manufacturer: 'tsmc',
    details: {
      density: '91.2 MTr/mm²',
      features: '首次量产7nm，EUV光刻技术',
      history: '台积电7nm工艺成为全球首个量产的7nm工艺，相比10nm工艺密度提升1.6倍，速度提升20%',
      impact: '为iPhone XS/XS Max的A12芯片提供支持，标志着7nm时代的到来'
    }
  },
  {
    year: '2019',
    content: 'Intel 10nm (Ice Lake)',
    url: 'https://www.intel.com',
    color: '#1890ff',
    manufacturer: 'intel',
    details: {
      density: '100.8 MTr/mm²',
      features: '10nm工艺，SuperFin技术',
      history: 'Intel 10nm工艺历经多次延期后终于量产，相比14nm工艺密度提升2.7倍',
      impact: '虽然发布时间较晚，但为Intel后续的7nm、5nm工艺积累了宝贵经验'
    }
  },
  {
    year: '2020',
    content: 'TSMC 5nm (N5)',
    url: 'https://www.tsmc.com',
    color: '#ff4d4f',
    manufacturer: 'tsmc',
    details: {
      density: '171.3 MTr/mm²',
      features: '5nm工艺，EUV光刻量产',
      history: '台积电5nm工艺成为全球首个量产的5nm工艺，相比7nm工艺密度提升1.8倍，速度提升15%',
      impact: '为iPhone 12系列的A14芯片和华为Mate 40的麒麟9000芯片提供支持，引发行业轰动'
    }
  },
  {
    year: '2021',
    content: 'Samsung 5nm LPE',
    url: 'https://www.samsung.com',
    color: '#52c41a',
    manufacturer: 'samsung',
    details: {
      density: '126.7 MTr/mm²',
      features: '5nm LPE工艺，低功耗版',
      history: '三星5nm LPE工艺相比7nm工艺性能提升10%，功耗降低20%',
      impact: '为高通骁龙888芯片提供代工服务，标志着三星在先进制程领域与台积电竞争'
    }
  },
  {
    year: '2022',
    content: 'Intel 7 (Alder Lake)',
    url: 'https://www.intel.com',
    color: '#1890ff',
    manufacturer: 'intel',
    details: {
      density: '123.7 MTr/mm²',
      features: 'Intel 7工艺（原10nm ESF）',
      history: 'Intel 7工艺采用SuperFin技术，相比10nm工艺性能提升10-15%',
      impact: '为第12代酷睿处理器提供支持，采用大小核架构设计，性能大幅提升'
    }
  },
  {
    year: '2023',
    content: 'TSMC 3nm (N3)',
    url: 'https://www.tsmc.com',
    color: '#ff4d4f',
    manufacturer: 'tsmc',
    details: {
      density: '292.0 MTr/mm²',
      features: '3nm工艺，GAA晶体管技术',
      history: '台积电3nm工艺成为全球首个量产的3nm工艺，相比5nm工艺密度提升70%，速度提升10-15%',
      impact: '为iPhone 15系列的A17 Pro芯片提供支持，标志着3nm时代的到来，引发全球关注'
    }
  }
];

// 厂商配置
export const manufacturerConfig = {
  all: { label: '全部厂商', color: '#1890ff' },
  intel: { label: '英特尔 (Intel)', color: '#1890ff' },
  tsmc: { label: '台积电 (TSMC)', color: '#ff4d4f' },
  samsung: { label: '三星 (Samsung)', color: '#52c41a' }
};

// 参考文献
export const references = [
  { id: 1, citation: 'TSMC. "5nm Technology." IEDM 2020 Technical Digest.', url: 'https://www.tsmc.com' },
  { id: 2, citation: 'Intel. "Intel 4 Process Technology." Technology White Paper, 2023.', url: 'https://www.intel.com' },
  { id: 3, citation: 'WikiChip. "Process Technology Database." WikiChip.org, 2023.', url: 'https://www.wikichip.org' },
  { id: 4, citation: 'Samsung. "5nm Process Technology." Samsung Foundry Forum, 2021.', url: 'https://www.samsung.com' },
  { id: 5, citation: 'IEEE. "Advanced Process Technologies." ISSCC 2022 Digest of Technical Papers.', url: 'https://ieee.org' }
];

// 测试题目数据
export const quizQuestions = [
  {
    id: 1,
    question: 'FinFET晶体管技术首次在哪个工艺节点大规模商用？',
    options: ['22nm', '14nm/16nm', '7nm', '5nm'],
    correctAnswer: 1,
    explanation: 'FinFET技术在2011年Intel 22nm工艺首次商用，但大规模商用是在14nm/16nm节点（2014-2015年）。台积电16nm和Intel 14nm都采用了FinFET技术。',
    relatedTimelineYear: '2015'
  },
  {
    id: 2,
    question: '台积电5nm工艺（N5）的晶体管密度大约是多少？',
    options: ['91.2 MTr/mm²', '123.7 MTr/mm²', '171.3 MTr/mm²', '292.0 MTr/mm²'],
    correctAnswer: 2,
    explanation: '台积电5nm工艺（N5）的晶体管密度为171.3 MTr/mm²，相比7nm工艺密度提升1.8倍，速度提升15%。',
    relatedTimelineYear: '2020'
  },
  {
    id: 3,
    question: '以下哪个厂商率先量产了3nm工艺？',
    options: ['Intel', '台积电 (TSMC)', '三星 (Samsung)', 'GlobalFoundries'],
    correctAnswer: 1,
    explanation: '台积电（TSMC）在2022年下半年率先量产3nm工艺，成为全球首个量产3nm的厂商，为iPhone 15系列的A17 Pro芯片提供支持。',
    relatedTimelineYear: '2023'
  },
  {
    id: 4,
    question: 'GAA（全环绕栅极）晶体管技术主要用于哪个工艺节点及以下？',
    options: ['7nm', '5nm', '3nm', '14nm'],
    correctAnswer: 2,
    explanation: 'GAA（Gate-All-Around）晶体管技术是3nm及以下工艺的主流选择。相比FinFET，GAA从四面环绕沟道，提供更好的栅极控制能力，进一步提升性能和降低漏电。',
    relatedTimelineYear: '2023'
  },
  {
    id: 5,
    question: 'EUV（极紫外光刻）技术首次在哪个工艺节点大规模应用？',
    options: ['10nm', '7nm', '5nm', '3nm'],
    correctAnswer: 1,
    explanation: 'EUV技术首次在7nm工艺节点大规模应用。台积电7nm工艺使用了EUV光刻技术，大幅简化了制造流程，提高了良率和性能。',
    relatedTimelineYear: '2018'
  }
];
