import React, { useState, useMemo, useCallback, useRef } from 'react';
import ReactECharts from 'echarts-for-react';
import { Typography, Select, Button, Tabs, Spin, Checkbox, Tag, Tooltip } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import TestModule from './TestModule';
import XRView from './XRView';
import CollaborativeAnnotation from './CollaborativeAnnotation';
import {
  comparisonData,
  radarIndicators,
  timelineData,
  manufacturerConfig,
  references
} from './data/processNodeData';

// 全局样式：隐藏滚动条
const globalStyles = `
  .timeline-container::-webkit-scrollbar {
    display: none;
  }
  .timeline-container {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

const { Title, Paragraph } = Typography;

// 浏览器兼容性检测
const checkBrowserCompatibility = () => {
  const userAgent = navigator.userAgent;
  const isChrome = /Chrome/.test(userAgent) && /Google Inc/.test(navigator.vendor);
  const isFirefox = /Firefox/.test(userAgent);
  return { isChrome, isFirefox, isCompatible: isChrome || isFirefox };
};

// 防抖函数
const useDebounce = (callback, delay) => {
  const timeoutRef = useRef(null);

  return useCallback((...args) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  }, [callback, delay]);
};

function App() {
  const [selectedComparison, setSelectedComparison] = useState('tsmc_vs_intel');
  const [selectedDimensions, setSelectedDimensions] = useState(radarIndicators.map(d => d.key));
  const [selectedManufacturer, setSelectedManufacturer] = useState('all');
  const [loading, setLoading] = useState({
    chart: false,
    pdf: false
  });
  const [activeTab, setActiveTab] = useState('1');

  // 获取当前选中的数据
  const currentData = comparisonData[selectedComparison];

  // 过滤时间线数据
  const filteredTimelineData = useMemo(() => {
    if (selectedManufacturer === 'all') return timelineData;
    return timelineData.filter(item => item.manufacturer === selectedManufacturer);
  }, [selectedManufacturer]);

  // 过滤雷达图维度
  const filteredIndicators = useMemo(() => {
    return radarIndicators.filter(indicator => selectedDimensions.includes(indicator.key));
  }, [selectedDimensions]);

  // 过滤雷达图数据
  const filteredRadarData = useMemo(() => {
    const dimensionIndices = radarIndicators
      .map((ind, idx) => selectedDimensions.includes(ind.key) ? idx : -1)
      .filter(idx => idx !== -1);

    return currentData.radar.map((data, idx) => ({
      value: dimensionIndices.map(i => data[i]),
      name: currentData.names[idx]
    }));
  }, [currentData, selectedDimensions]);

  // 图表配置 - 使用useMemo缓存
  const option = useMemo(() => ({
    title: {
      text: currentData.title,
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: [...currentData.legend, '摩尔定律预测'],
      bottom: 10
    },
    xAxis: {
      type: 'category',
      data: ['28nm', '16/14nm', '7nm', '5nm', '3nm'],
      name: '工艺节点'
    },
    yAxis: {
      type: 'value',
      name: '晶体管密度 (MTr/mm²)'
    },
    series: [
      {
        name: currentData.legend[0],
        type: 'line',
        data: [14.8, 36.4, 91.2, currentData.line[0], 292.0],
        smooth: true,
        markPoint: {
          data: [
            { type: 'max', name: '峰值' },
            { type: 'min', name: '谷值' },
            {
              name: 'FinFET革命',
              coord: ['16/14nm', 36.4],
              itemStyle: { color: 'red' }
            },
            {
              name: 'EUV量产',
              coord: ['7nm', 91.2],
              itemStyle: { color: 'orange' }
            }
          ]
        }
      },
      {
        name: currentData.legend[1],
        type: 'line',
        data: [14.5, 37.5, 100.8, currentData.line[1], 215.0],
        smooth: true
      },
      {
        name: '摩尔定律预测',
        type: 'line',
        lineStyle: { type: 'dashed', color: '#999' },
        data: [14.8, 29.6, 59.2, 118.4, 236.8],
        smooth: true
      }
    ],
    grid: {
      left: '10%',
      right: '10%',
      bottom: '20%'
    }
  }), [currentData]);

  // 雷达图配置
  const radarOption = useMemo(() => ({
    title: { text: '工艺参数雷达图', left: 'center' },
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        let result = `<strong>${params.name}</strong><br/>`;
        params.value.forEach((val, idx) => {
          const indicator = filteredIndicators[idx];
          result += `${indicator.name}: ${val}`;
          if (indicator.source) {
            result += ` <span style="color:#999;font-size:11px">${indicator.source}</span>`;
          }
          result += '<br/>';
        });
        return result;
      }
    },
    radar: {
      indicator: filteredIndicators.map(ind => ({
        name: ind.name,
        max: ind.max
      }))
    },
    series: [{
      type: 'radar',
      data: filteredRadarData
    }]
  }), [filteredIndicators, filteredRadarData]);

  // 导出为PDF函数（带防抖）
  const exportToPDF = useDebounce(async () => {
    const { isCompatible } = checkBrowserCompatibility();
    if (!isCompatible) {
      alert('请使用 Chrome 或 Firefox 浏览器导出PDF以获得最佳效果');
      return;
    }

    setLoading(prev => ({ ...prev, pdf: true }));
    const input = document.getElementById('chart-container');

    try {
      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: true,
        logging: false,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: input.scrollWidth,
        height: input.scrollHeight
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = 210;
      const pdfHeight = 297;
      const imgWidth = pdfWidth - 20;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 10;

      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= (pdfHeight - position);

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save("工艺节点演进报告.pdf");
    } catch (error) {
      console.error('导出PDF失败:', error);
      alert('导出PDF失败，请重试');
    } finally {
      setLoading(prev => ({ ...prev, pdf: false }));
    }
  }, 1000);

  // 处理维度选择
  const handleDimensionChange = (checkedValues) => {
    setSelectedDimensions(checkedValues);
  };

  // 处理厂商筛选
  const handleManufacturerChange = (value) => {
    setSelectedManufacturer(value);
  };

  // 响应式样式
  const isMobile = window.innerWidth <= 768;

  return (
    <>
      <style>{globalStyles}</style>
      <div style={{
        padding: isMobile ? '10px' : '20px',
        fontFamily: 'Arial'
      }}>
      <Title
        level={isMobile ? 3 : 2}
        style={{
          textAlign: 'center',
          color: '#1890ff',
          marginBottom: '15px',
          margin: '0 0 15px 0',
          fontSize: isMobile ? '20px' : '30px'
        }}
      >
        芯片制造工艺节点演进可视化系统
      </Title>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: '1',
            label: '📊 工艺节点对比',
            children: (
              <div id="chart-container">
                <div style={{
                  marginBottom: '30px',
                  display: 'flex',
                  flexDirection: isMobile ? 'column' : 'row',
                  justifyContent: 'space-between',
                  alignItems: isMobile ? 'stretch' : 'center',
                  gap: '10px'
                }}>
                  <Select
                    defaultValue="tsmc_vs_intel"
                    style={{ width: isMobile ? '100%' : 300 }}
                    onChange={(value) => setSelectedComparison(value)}
                  >
                    <Select.Option value="tsmc_vs_intel">台积电 vs 英特尔</Select.Option>
                    <Select.Option value="tsmc_vs_samsung">台积电 vs 三星</Select.Option>
                    <Select.Option value="intel_vs_samsung">英特尔 vs 三星</Select.Option>
                  </Select>
                  <Button
                    type="primary"
                    onClick={exportToPDF}
                    loading={loading.pdf}
                    disabled={loading.pdf}
                    style={{ width: isMobile ? '100%' : 'auto' }}
                  >
                    {loading.pdf ? '导出中...' : '导出为PDF'}
                  </Button>
                </div>

                <Spin spinning={loading.chart} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}>
                  <ReactECharts
                    option={option}
                    style={{ height: isMobile ? '300px' : '500px', margin: '20px 0' }}
                  />
                </Spin>

                <Title level={3} style={{ textAlign: 'center', marginTop: '30px', marginBottom: '20px' }}>
                  {currentData.radarTitle}
                </Title>

                {/* 维度选择器 */}
                <div style={{
                  marginBottom: '20px',
                  padding: '15px',
                  background: '#f5f5f5',
                  borderRadius: '8px'
                }}>
                  <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>
                    选择显示维度：
                  </div>
                  <Checkbox.Group
                    options={radarIndicators.map(ind => ({
                      label: (
                        <Tooltip title={ind.source}>
                          <span>{ind.name}</span>
                        </Tooltip>
                      ),
                      value: ind.key
                    }))}
                    value={selectedDimensions}
                    onChange={handleDimensionChange}
                  />
                </div>

                <Spin spinning={loading.chart}>
                  <ReactECharts
                    option={radarOption}
                    style={{ height: isMobile ? '300px' : '500px', margin: '20px 0' }}
                  />
                </Spin>

                <Title level={3} style={{ textAlign: 'center', marginTop: '30px', marginBottom: '20px' }}>
                  主要工艺节点发布时间线
                </Title>

                {/* 厂商筛选器 */}
                <div style={{
                  marginBottom: '20px',
                  padding: '15px',
                  background: '#f5f5f5',
                  borderRadius: '8px'
                }}>
                  <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>
                    筛选厂商：
                  </div>
                  <Select
                    value={selectedManufacturer}
                    style={{ width: 200 }}
                    onChange={handleManufacturerChange}
                  >
                    {Object.entries(manufacturerConfig).map(([key, config]) => (
                      <Select.Option key={key} value={key}>
                        <Tag color={config.color}>{config.label}</Tag>
                      </Select.Option>
                    ))}
                  </Select>
                </div>

                <div className="timeline-container" style={{
                  padding: '40px 20px 320px 20px',
                  background: '#f5f5f5',
                  borderRadius: '8px',
                  overflow: 'auto',
                  width: '100%',
                  minWidth: '1600px',
                  maxWidth: '100%',
                  position: 'relative',
                  cursor: 'grab',
                  userSelect: 'none'
                }}
                onMouseDown={(e) => {
                  const container = e.currentTarget;
                  const startX = e.clientX;
                  const scrollLeft = container.scrollLeft;
                  
                  const handleMouseMove = (e) => {
                    e.preventDefault();
                    const x = e.clientX;
                    const walk = (x - startX) * 2; // 滚动速度
                    container.scrollLeft = scrollLeft - walk;
                  };
                  
                  const handleMouseUp = () => {
                    container.style.cursor = 'grab';
                    document.removeEventListener('mousemove', handleMouseMove);
                    document.removeEventListener('mouseup', handleMouseUp);
                  };
                  
                  container.style.cursor = 'grabbing';
                  document.addEventListener('mousemove', handleMouseMove);
                  document.addEventListener('mouseup', handleMouseUp);
                }}>
                
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    width: '1600px',
                    minWidth: '1600px',
                    position: 'relative',
                    paddingTop: '40px',
                    paddingLeft: '200px',
                    paddingRight: '200px'
                  }}>
                    {/* 时间线 - 渐变色 */}
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '0',
                      right: '0',
                      height: '3px',
                      background: 'linear-gradient(to right, #1890ff, #722ed1)',
                      zIndex: 0,
                      transform: 'translateY(-50%)'
                    }} />

                    {/* 时间节点 */}
                    {filteredTimelineData.map((item, index) => {
                      const manufacturerColors = {
                        tsmc: { node: '#1890ff', bg: '#e6f7ff' },
                        intel: { node: '#ff4d4f', bg: '#fff1f0' },
                        samsung: { node: '#faad14', bg: '#fffbe6' }
                      };
                      const colors = manufacturerColors[item.manufacturer] || manufacturerColors.tsmc;
                      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
                      return (
                      <div
                        key={index}
                        onClick={() => window.open(item.url, '_blank')}
                        style={{
                          position: 'relative',
                          zIndex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          cursor: 'pointer',
                          padding: isMobile ? '6px' : '10px',
                          borderRadius: '8px',
                          transition: 'all 0.3s ease',
                          flex: '1'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = colors.bg;
                          e.currentTarget.style.transform = 'translateY(-5px)';
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(24, 144, 255, 0.2)';
                          const dot = e.currentTarget.querySelector('.timeline-dot');
                          if (dot) {
                            dot.style.width = isMobile ? '14px' : '15px';
                            dot.style.height = isMobile ? '14px' : '15px';
                          }
                          const tooltip = e.currentTarget.querySelector('.timeline-tooltip');
                          if (tooltip) {
                            tooltip.style.opacity = '1';
                            tooltip.style.visibility = 'visible';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                          const dot = e.currentTarget.querySelector('.timeline-dot');
                          if (dot) {
                            dot.style.width = isMobile ? '10px' : '12px';
                            dot.style.height = isMobile ? '10px' : '12px';
                          }
                          const tooltip = e.currentTarget.querySelector('.timeline-tooltip');
                          if (tooltip) {
                            tooltip.style.opacity = '0';
                            tooltip.style.visibility = 'hidden';
                          }
                        }}
                        title={`点击访问 ${item.content.split('(')[0].trim()} 官网`}
                      >
                        {/* 时间圆点 - 圆形带动画 */}
                        <div className="timeline-dot" style={{
                          width: isMobile ? '10px' : '12px',
                          height: isMobile ? '10px' : '12px',
                          borderRadius: '50%',
                          background: item.color,
                          border: '2px solid #fff',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                          marginBottom: '10px',
                          transition: 'all 0.3s ease'
                        }} />

                        {/* 年份 */}
                        <div style={{
                          fontSize: isMobile ? '12px' : '16px',
                          fontWeight: 'bold',
                          color: '#333',
                          marginBottom: '5px'
                        }}>
                          {item.year}
                        </div>

                        {/* 内容 */}
                        <div style={{
                          fontSize: isMobile ? '10px' : '12px',
                          color: '#666',
                          textAlign: 'center',
                          maxWidth: isMobile ? '80px' : '150px',
                          lineHeight: '1.4'
                        }}>
                          {item.content}
                        </div>

                        {/* 悬停提示 - 美化样式 */}
                        <div className="timeline-tooltip" style={{
                          position: 'absolute',
                          left: index === 0 ? '0' : index === timelineData.length - 1 ? 'auto' : '50%',
                          right: index === timelineData.length - 1 ? '0' : 'auto',
                          top: '100%',
                          transform: index === 0 || index === timelineData.length - 1 ? 'none' : 'translateX(-50%)',
                          background: colors.bg,
                          color: '#333',
                          padding: '12px 16px',
                          borderRadius: '8px',
                          fontSize: '13px',
                          whiteSpace: 'normal',
                          wordWrap: 'break-word',
                          width: 'auto',
                          minWidth: '250px',
                          maxWidth: '350px',
                          minHeight: 'auto',
                          opacity: 0,
                          visibility: 'hidden',
                          transition: 'opacity 0.3s ease, visibility 0.3s ease',
                          pointerEvents: 'none',
                          zIndex: 1000,
                          boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                          textAlign: 'left',
                          lineHeight: '1.4'
                        }}>
                          <div style={{
                            fontWeight: 'bold',
                            marginBottom: '8px',
                            fontSize: '16px',
                            color: item.color,
                            borderBottom: '2px solid #d9d9d9',
                            paddingBottom: '6px'
                          }}>
                            {item.content}
                          </div>
                          <div style={{ marginBottom: '6px' }}>
                            <span style={{ color: '#52c41a', fontWeight: 'bold' }}>密度：</span>
                            {item.details.density}
                          </div>
                          <div style={{ marginBottom: '6px' }}>
                            <span style={{ color: '#1890ff', fontWeight: 'bold' }}>特性：</span>
                            {item.details.features}
                          </div>
                          <div style={{ marginBottom: '6px', lineHeight: '1.5' }}>
                            <span style={{ color: '#faad14', fontWeight: 'bold' }}>历史：</span>
                            {item.details.history}
                          </div>
                          <div style={{ marginBottom: '6px', lineHeight: '1.5' }}>
                            <span style={{ color: '#ff4d4f', fontWeight: 'bold' }}>影响：</span>
                            {item.details.impact}
                          </div>
                          <div style={{
                            marginTop: '8px',
                            paddingTop: '6px',
                            borderTop: '1px solid #d9d9d9',
                            fontSize: '12px',
                            opacity: 0.8,
                            color: item.color,
                            textAlign: 'center'
                          }}>
                            点击访问官网 →
                          </div>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>

                {/* 参考文献模块 */}
                <div style={{
                  marginTop: '30px',
                  padding: '20px',
                  background: '#f0f5ff',
                  borderRadius: '8px'
                }}>
                  <Title level={4} style={{ marginBottom: '15px' }}>
                    参考文献
                  </Title>
                  {references.map(ref => (
                    <div key={ref.id} style={{ marginBottom: '8px', fontSize: '13px' }}>
                      <span style={{ fontWeight: 'bold', color: '#1890ff' }}>[{ref.id}]</span>{' '}
                      <a href={ref.url} target="_blank" rel="noopener noreferrer" style={{ color: '#666' }}>
                        {ref.citation}
                      </a>
                    </div>
                  ))}
                </div>

                <Paragraph style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px', marginTop: '20px' }}>
                  <strong>数据来源：</strong>
                  TSMC IEDM 2020 技术报告, Intel Technology White Paper 2023, WikiChip.org 公开数据<br/>
                  <strong>注：</strong>所有数据均来自公开学术文献与行业报告，仅用于教学研究。
                </Paragraph>
              </div>
            )
          },
          {
            key: '2',
            label: '🎓 学习效果测试',
            children: <TestModule onNavigateToTimeline={(year) => {
              setActiveTab('1');
              // 可以在这里添加滚动到特定年份的逻辑
            }} />
          },
          {
            key: '3',
            label: '🎮 XR视图',
            children: <XRView />
          },
          {
            key: '4',
            label: '💬 协同标注',
            children: <CollaborativeAnnotation />
          }
        ]}
      />
    </div>
    </>
  );
}

export default App;
