import React, { useState, useEffect, useRef } from 'react';
import { Card, Button, Input, message, Typography, List, Tag, Space } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

// 模拟Socket.IO连接（实际使用时需要后端服务）
const useMockSocket = () => {
  const [connected, setConnected] = useState(false);
  
  useEffect(() => {
    // 模拟连接成功
    const timer = setTimeout(() => {
      setConnected(true);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  return { connected };
};

const CollaborativeAnnotation = () => {
  const [annotations, setAnnotations] = useState([]);
  const [newAnnotation, setNewAnnotation] = useState({ x: 50, y: 50, text: '' });
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const containerRef = useRef(null);
  const { connected } = useMockSocket();

  // 处理容器点击，获取相对坐标
  const handleContainerClick = (e) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setNewAnnotation({ ...newAnnotation, x, y });
    setShowAddForm(true);
  };

  // 添加标注
  const addAnnotation = () => {
    if (!newAnnotation.text.trim()) {
      message.warning('请输入标注内容');
      return;
    }

    const annotation = {
      id: Date.now(),
      x: newAnnotation.x,
      y: newAnnotation.y,
      text: newAnnotation.text,
      user: '当前用户',
      timestamp: new Date().toLocaleString(),
      color: getRandomColor()
    };

    setAnnotations([...annotations, annotation]);
    setNewAnnotation({ x: 50, y: 50, text: '' });
    setShowAddForm(false);
    message.success('标注添加成功');
  };

  // 删除标注
  const deleteAnnotation = (id) => {
    setAnnotations(annotations.filter(anno => anno.id !== id));
    message.success('标注已删除');
  };

  // 编辑标注
  const startEdit = (annotation) => {
    setEditingId(annotation.id);
    setNewAnnotation({
      x: annotation.x,
      y: annotation.y,
      text: annotation.text
    });
    setShowAddForm(true);
  };

  // 更新标注
  const updateAnnotation = () => {
    if (!newAnnotation.text.trim()) {
      message.warning('请输入标注内容');
      return;
    }

    setAnnotations(annotations.map(anno => 
      anno.id === editingId 
        ? { ...anno, text: newAnnotation.text }
        : anno
    ));

    setNewAnnotation({ x: 50, y: 50, text: '' });
    setEditingId(null);
    setShowAddForm(false);
    message.success('标注已更新');
  };

  // 取消编辑
  const cancelEdit = () => {
    setNewAnnotation({ x: 50, y: 50, text: '' });
    setEditingId(null);
    setShowAddForm(false);
  };

  // 随机颜色
  const getRandomColor = () => {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#fd79a8', '#a29bfe'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div style={{ padding: '20px' }}>
      <Title level={3} style={{ textAlign: 'center', color: '#1890ff', marginBottom: '20px' }}>
        协同标注功能
      </Title>

      <Card style={{ marginBottom: '20px' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Text strong>连接状态：</Text>
          <Tag color={connected ? 'success' : 'default'}>
            {connected ? '已连接' : '连接中...'}
          </Tag>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {connected ? '可以与其他用户实时共享标注' : '正在建立连接...'}
          </Text>
        </Space>
      </Card>

      <div style={{ display: 'flex', gap: '20px' }}>
        {/* 标注区域 */}
        <div style={{ flex: 2 }}>
          <Card 
            title="图表标注区域" 
            extra={
              <Button 
                type="primary" 
                size="small"
                onClick={() => setShowAddForm(!showAddForm)}
              >
                {showAddForm ? '取消添加' : '添加标注'}
              </Button>
            }
          >
            <div
              ref={containerRef}
              onClick={handleContainerClick}
              style={{
                position: 'relative',
                height: '400px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '8px',
                cursor: showAddForm ? 'crosshair' : 'default',
                overflow: 'hidden'
              }}
            >
              {/* 背景装饰 */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: 'white',
                textAlign: 'center',
                fontSize: '14px',
                opacity: 0.8
              }}>
                <div>工艺节点演进图表</div>
                <div style={{ fontSize: '12px', marginTop: '10px' }}>
                  {showAddForm ? '点击任意位置添加标注' : '点击"添加标注"按钮开始'}
                </div>
              </div>

              {/* 渲染标注 */}
              {annotations.map(anno => (
                <div
                  key={anno.id}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  style={{
                    position: 'absolute',
                    left: `${anno.x}%`,
                    top: `${anno.y}%`,
                    transform: 'translate(-50%, -50%)',
                    background: anno.color,
                    padding: '8px 12px',
                    borderRadius: '4px',
                    color: 'white',
                    fontSize: '12px',
                    maxWidth: '200px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                    cursor: 'pointer',
                    zIndex: 10
                  }}
                  title={`用户：${anno.user}\n时间：${anno.timestamp}`}
                >
                  <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                    {anno.text}
                  </div>
                  <div style={{ fontSize: '10px', opacity: 0.8 }}>
                    {anno.user}
                  </div>
                </div>
              ))}

              {/* 添加标注表单 */}
              {showAddForm && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    position: 'absolute',
                    left: `${newAnnotation.x}%`,
                    top: `${newAnnotation.y}%`,
                    transform: 'translate(-50%, -100%)',
                    background: 'white',
                    padding: '15px',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    zIndex: 100,
                    minWidth: '250px'
                  }}
                >
                  <div style={{ marginBottom: '10px' }}>
                    <Text strong>添加标注</Text>
                  </div>
                  <Input
                    placeholder="输入标注内容"
                    value={newAnnotation.text}
                    onChange={(e) => setNewAnnotation({ ...newAnnotation, text: e.target.value })}
                    onPressEnter={editingId ? updateAnnotation : addAnnotation}
                    autoFocus
                    style={{ marginBottom: '10px' }}
                  />
                  <Space>
                    <Button 
                      type="primary" 
                      size="small"
                      onClick={editingId ? updateAnnotation : addAnnotation}
                    >
                      {editingId ? '更新' : '添加'}
                    </Button>
                    <Button 
                      size="small"
                      onClick={cancelEdit}
                    >
                      取消
                    </Button>
                  </Space>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* 标注列表 */}
        <div style={{ flex: 1 }}>
          <Card title="标注列表" style={{ height: '100%' }}>
            {annotations.length === 0 ? (
              <Text type="secondary">暂无标注</Text>
            ) : (
              <List
                dataSource={annotations}
                renderItem={(anno) => (
                  <List.Item
                    actions={[
                      <Button
                        type="text"
                        icon={<EditOutlined />}
                        size="small"
                        onClick={() => startEdit(anno)}
                      />,
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        size="small"
                        onClick={() => deleteAnnotation(anno.id)}
                      />
                    ]}
                  >
                    <List.Item.Meta
                      avatar={
                        <div
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '50%',
                            background: anno.color
                          }}
                        />
                      }
                      title={anno.text}
                      description={
                        <div style={{ fontSize: '12px' }}>
                          <div>{anno.user}</div>
                          <div style={{ color: '#999' }}>{anno.timestamp}</div>
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </Card>
        </div>
      </div>

      <Card style={{ marginTop: '20px', background: '#f0f5ff' }}>
        <Text type="secondary" style={{ fontSize: '12px' }}>
          <strong>使用说明：</strong>
        </Text>
        <ul style={{ fontSize: '12px', color: '#666', marginTop: '10px', paddingLeft: '20px' }}>
          <li>点击"添加标注"按钮，然后在图表区域点击任意位置添加标注</li>
          <li>标注会显示在点击位置，包含内容和用户信息</li>
          <li>可以编辑或删除已添加的标注</li>
          <li>标注列表显示所有标注，支持快速操作</li>
          <li>（注：当前为演示模式，实际协同功能需要配置Socket.IO后端服务）</li>
        </ul>
      </Card>
    </div>
  );
};

export default CollaborativeAnnotation;
