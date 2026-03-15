import React, { useState } from 'react';
import { Card, Button, Radio, Progress, Typography, Tag, Space, Alert } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, EyeOutlined, ReloadOutlined } from '@ant-design/icons';
import { quizQuestions } from './data/processNodeData';

const { Title, Text, Paragraph } = Typography;

const TestModule = ({ onNavigateToTimeline }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showExplanation, setShowExplanation] = useState({});

  const handleAnswerSelect = (questionId, optionIndex) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    quizQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return {
      correct,
      total: quizQuestions.length,
      percentage: Math.round((correct / quizQuestions.length) * 100)
    };
  };

  const submitTest = () => {
    if (Object.keys(selectedAnswers).length < quizQuestions.length) {
      return;
    }
    setShowResults(true);
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
    setShowExplanation({});
  };

  const toggleExplanation = (questionId) => {
    setShowExplanation(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const navigateToTimeline = (year) => {
    if (onNavigateToTimeline) {
      onNavigateToTimeline(year);
    }
  };

  const score = showResults ? calculateScore() : null;

  const getScoreLevel = (percentage) => {
    if (percentage >= 100) return { level: 'excellent', text: '完美！', color: '#1890ff' };
    if (percentage >= 80) return { level: 'good', text: '优秀！', color: '#52c41a' };
    if (percentage >= 60) return { level: 'pass', text: '及格', color: '#faad14' };
    return { level: 'fail', text: '需努力', color: '#ff4d4f' };
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Title level={3} style={{ textAlign: 'center', color: '#1890ff', marginBottom: '30px' }}>
        🎓 半导体工艺节点知识测试
      </Title>

      {!showResults ? (
        <>
          <Card style={{ marginBottom: '20px', background: '#f0f5ff' }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Text strong>📋 测试说明</Text>
              <Text type="secondary">
                共 {quizQuestions.length} 道选择题，每题只有一个正确答案。
                测试完成后可查看答案解析和相关时间线节点。
              </Text>
              <Progress
                percent={Math.round((Object.keys(selectedAnswers).length / quizQuestions.length) * 100)}
                status="active"
                format={() => `${Object.keys(selectedAnswers).length}/${quizQuestions.length}`}
              />
            </Space>
          </Card>

          {quizQuestions.map((question, index) => (
            <Card
              key={question.id}
              style={{ marginBottom: '20px' }}
              title={
                <Space>
                  <Tag color="blue">第 {index + 1} 题</Tag>
                  <Text strong>{question.question}</Text>
                </Space>
              }
            >
              <Radio.Group
                value={selectedAnswers[question.id]}
                onChange={(e) => handleAnswerSelect(question.id, e.target.value)}
                style={{ width: '100%' }}
              >
                <Space direction="vertical" style={{ width: '100%' }}>
                  {question.options.map((option, optIndex) => (
                    <Radio key={optIndex} value={optIndex} style={{ width: '100%' }}>
                      <Text>{String.fromCharCode(65 + optIndex)}. {option}</Text>
                    </Radio>
                  ))}
                </Space>
              </Radio.Group>
            </Card>
          ))}

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Button
              type="primary"
              size="large"
              onClick={submitTest}
              disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
            >
              提交测试
            </Button>
            {Object.keys(selectedAnswers).length < quizQuestions.length && (
              <Text type="warning" style={{ display: 'block', marginTop: '10px' }}>
                还有 {quizQuestions.length - Object.keys(selectedAnswers).length} 道题未作答
              </Text>
            )}
          </div>
        </>
      ) : (
        <>
          {/* 成绩展示 */}
          <Card style={{ marginBottom: '30px', textAlign: 'center' }}>
            <Title level={4}>🎯 测试结果</Title>
            <Progress
              type="circle"
              percent={score.percentage}
              strokeColor={getScoreLevel(score.percentage).color}
              format={() => `${score.percentage}%`}
              style={{ margin: '20px 0' }}
            />
            <div style={{ marginBottom: '15px' }}>
              <Tag color={getScoreLevel(score.percentage).color} style={{ fontSize: '16px', padding: '5px 15px' }}>
                {getScoreLevel(score.percentage).text}
              </Tag>
            </div>
            <Text type="secondary">
              答对 {score.correct} / {score.total} 题
            </Text>
          </Card>

          {/* 答案解析 */}
          <Title level={4} style={{ marginBottom: '20px' }}>
            📖 答案解析
          </Title>

          {quizQuestions.map((question, index) => {
            const isCorrect = selectedAnswers[question.id] === question.correctAnswer;
            const userAnswer = question.options[selectedAnswers[question.id]];
            const correctAnswer = question.options[question.correctAnswer];

            return (
              <Card
                key={question.id}
                style={{
                  marginBottom: '15px',
                  borderLeft: `4px solid ${isCorrect ? '#52c41a' : '#ff4d4f'}`
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Space direction="vertical" style={{ flex: 1 }}>
                    <Space>
                      <Text strong>第 {index + 1} 题</Text>
                      {isCorrect ? (
                        <Tag icon={<CheckCircleOutlined />} color="success">正确</Tag>
                      ) : (
                        <Tag icon={<CloseCircleOutlined />} color="error">错误</Tag>
                      )}
                    </Space>
                    <Text>{question.question}</Text>
                    <Space direction="vertical" style={{ marginTop: '10px' }}>
                      <Text type="secondary">
                        你的答案：{selectedAnswers[question.id] !== undefined ? userAnswer : '未作答'}
                      </Text>
                      {!isCorrect && (
                        <Text type="success">
                          正确答案：{correctAnswer}
                        </Text>
                      )}
                    </Space>
                  </Space>
                  <Button
                    type="link"
                    icon={<EyeOutlined />}
                    onClick={() => toggleExplanation(question.id)}
                  >
                    {showExplanation[question.id] ? '隐藏解析' : '查看解析'}
                  </Button>
                </div>

                {showExplanation[question.id] && (
                  <Alert
                    style={{ marginTop: '15px' }}
                    message="答案解析"
                    description={
                      <Space direction="vertical">
                        <Text>{question.explanation}</Text>
                        {question.relatedTimelineYear && (
                          <Button
                            type="link"
                            onClick={() => navigateToTimeline(question.relatedTimelineYear)}
                            style={{ padding: 0 }}
                          >
                            查看 {question.relatedTimelineYear} 年时间线节点 →
                          </Button>
                        )}
                      </Space>
                    }
                    type="info"
                    showIcon
                  />
                )}
              </Card>
            );
          })}

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Button
              type="primary"
              size="large"
              icon={<ReloadOutlined />}
              onClick={resetTest}
            >
              重新测试
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default TestModule;
