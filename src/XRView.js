import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text as ThreeText, Grid, Box } from '@react-three/drei';
import { Typography, Card, Button, Space, Tag, Slider, Switch } from 'antd';
import { FullscreenOutlined, FullscreenExitOutlined, RotateRightOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

// 5nm FinFET 晶体管模型
function FinFET5nmModel({ showLabels, wireframe }) {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 硅基底 */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[3, 0.4, 2]} />
        <meshStandardMaterial 
          color="#4a5568" 
          metalness={0.3} 
          roughness={0.7}
          wireframe={wireframe}
        />
      </mesh>

      {/* Fin结构 - 5nm有3个Fin */}
      {[-0.6, 0, 0.6].map((x, i) => (
        <mesh key={i} position={[x, 0.15, 0]}>
          <boxGeometry args={[0.15, 0.5, 0.08]} />
          <meshStandardMaterial 
            color="#a0aec0" 
            metalness={0.4} 
            roughness={0.6}
            wireframe={wireframe}
          />
        </mesh>
      ))}

      {/* 栅极 - 横跨所有Fin */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[2.2, 0.2, 0.4]} />
        <meshStandardMaterial 
          color="#ed8936" 
          metalness={0.5} 
          roughness={0.5}
          wireframe={wireframe}
        />
      </mesh>

      {/* 源极 */}
      <mesh position={[-1.2, 0.1, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.3]} />
        <meshStandardMaterial 
          color="#48bb78" 
          metalness={0.4} 
          roughness={0.6}
          wireframe={wireframe}
        />
      </mesh>

      {/* 漏极 */}
      <mesh position={[1.2, 0.1, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.3]} />
        <meshStandardMaterial 
          color="#f56565" 
          metalness={0.4} 
          roughness={0.6}
          wireframe={wireframe}
        />
      </mesh>

      {/* 标注 */}
      {showLabels && (
        <>
          <ThreeText position={[0, 0.6, 0]} fontSize={0.12} color="#ed8936" anchorX="center">
            栅极 (Gate)
          </ThreeText>
          <ThreeText position={[-1.2, 0.5, 0]} fontSize={0.1} color="#48bb78" anchorX="center">
            源极 (Source)
          </ThreeText>
          <ThreeText position={[1.2, 0.5, 0]} fontSize={0.1} color="#f56565" anchorX="center">
            漏极 (Drain)
          </ThreeText>
          <ThreeText position={[0, -0.5, 0]} fontSize={0.1} color="#4a5568" anchorX="center">
            硅基底 (Substrate)
          </ThreeText>
          <ThreeText position={[0, 0.9, 0]} fontSize={0.15} color="#1890ff" anchorX="center" fontWeight="bold">
            5nm FinFET
          </ThreeText>
        </>
      )}
    </group>
  );
}

// 3nm GAA 晶体管模型
function GAA3nmModel({ showLabels, wireframe }) {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 硅基底 */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[3, 0.4, 2]} />
        <meshStandardMaterial 
          color="#4a5568" 
          metalness={0.3} 
          roughness={0.7}
          wireframe={wireframe}
        />
      </mesh>

      {/* 纳米片结构 - 3nm GAA使用堆叠纳米片 */}
      {[-0.4, 0, 0.4].map((x, i) => (
        <group key={i}>
          {/* 纳米片堆叠 */}
          {[0, 0.15, 0.3].map((y, j) => (
            <mesh key={j} position={[x, 0.1 + y, 0]}>
              <boxGeometry args={[0.12, 0.08, 0.6]} />
              <meshStandardMaterial 
                color="#9f7aea" 
                metalness={0.4} 
                roughness={0.6}
                wireframe={wireframe}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* 全环绕栅极 - 透明效果展示环绕结构 */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[1.8, 0.5, 0.8]} />
        <meshStandardMaterial 
          color="#ed8936" 
          metalness={0.5} 
          roughness={0.5}
          opacity={0.3}
          transparent
          wireframe={wireframe}
        />
      </mesh>

      {/* 栅极框架 */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[1.9, 0.55, 0.85]} />
        <meshStandardMaterial 
          color="#ed8936" 
          metalness={0.6} 
          roughness={0.4}
          opacity={0.6}
          transparent
          wireframe={true}
        />
      </mesh>

      {/* 源极 */}
      <mesh position={[-1.1, 0.15, 0]}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <meshStandardMaterial 
          color="#48bb78" 
          metalness={0.4} 
          roughness={0.6}
          wireframe={wireframe}
        />
      </mesh>

      {/* 漏极 */}
      <mesh position={[1.1, 0.15, 0]}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <meshStandardMaterial 
          color="#f56565" 
          metalness={0.4} 
          roughness={0.6}
          wireframe={wireframe}
        />
      </mesh>

      {/* 标注 */}
      {showLabels && (
        <>
          <ThreeText position={[0, 0.7, 0]} fontSize={0.12} color="#ed8936" anchorX="center">
            全环绕栅极 (GAA)
          </ThreeText>
          <ThreeText position={[-1.1, 0.6, 0]} fontSize={0.1} color="#48bb78" anchorX="center">
            源极 (Source)
          </ThreeText>
          <ThreeText position={[1.1, 0.6, 0]} fontSize={0.1} color="#f56565" anchorX="center">
            漏极 (Drain)
          </ThreeText>
          <ThreeText position={[0, -0.5, 0]} fontSize={0.1} color="#4a5568" anchorX="center">
            硅基底 (Substrate)
          </ThreeText>
          <ThreeText position={[0, 1.0, 0]} fontSize={0.15} color="#9f7aea" anchorX="center" fontWeight="bold">
            3nm GAA
          </ThreeText>
          <ThreeText position={[0, 1.2, 0]} fontSize={0.08} color="#666" anchorX="center">
            纳米片堆叠结构
          </ThreeText>
        </>
      )}
    </group>
  );
}

// 场景组件
function Scene({ modelType, showLabels, wireframe, autoRotate }) {
  return (
    <>
      {/* 环境光 */}
      <ambientLight intensity={0.8} />
      
      {/* 主光源 */}
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-5, 3, -5]} intensity={0.6} />
      
      {/* 补光 */}
      <pointLight position={[3, 3, 3]} intensity={0.8} />
      <pointLight position={[-3, -3, -3]} intensity={0.5} />

      {/* 网格 */}
      <Grid
        args={[10, 10]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#6b7280"
        sectionSize={1}
        sectionThickness={1}
        sectionColor="#9ca3af"
        fadeDistance={25}
        infiniteGrid
      />

      {/* 模型 */}
      {modelType === '5nm' ? (
        <FinFET5nmModel showLabels={showLabels} wireframe={wireframe} />
      ) : (
        <GAA3nmModel showLabels={showLabels} wireframe={wireframe} />
      )}

      {/* 控制器 */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={2}
        maxDistance={10}
        autoRotate={autoRotate}
        autoRotateSpeed={1}
      />
    </>
  );
}

const XRView = () => {
  const [modelType, setModelType] = useState('5nm');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const canvasRef = useRef(null);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (canvasRef.current) {
        canvasRef.current.requestFullscreen();
      }
    } else {
      document.exitFullscreen();
    }
    setIsFullscreen(!isFullscreen);
  };

  // 监听全屏变化
  React.useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const modelInfo = {
    '5nm': {
      name: '5nm FinFET',
      density: '171.3 MTr/mm²',
      features: ['FinFET晶体管结构', 'EUV光刻技术', '3个Fin结构'],
      advantage: '成熟的FinFET技术，良率高',
      application: 'iPhone 12 A14芯片、华为麒麟9000'
    },
    '3nm': {
      name: '3nm GAA',
      density: '292.0 MTr/mm²',
      features: ['GAA全环绕栅极', '纳米片堆叠', '四面栅极控制'],
      advantage: '更好的栅极控制，更低漏电',
      application: 'iPhone 15 A17 Pro芯片'
    }
  };

  const currentInfo = modelInfo[modelType];

  return (
    <div style={{ padding: '20px' }}>
      <Title level={3} style={{ textAlign: 'center', color: '#1890ff', marginBottom: '20px' }}>
        🎮 3D晶体管结构XR视图
      </Title>

      {/* 控制面板 */}
      <Card style={{ marginBottom: '20px' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Space wrap>
            <Button
              type={modelType === '5nm' ? 'primary' : 'default'}
              onClick={() => setModelType('5nm')}
              size="large"
            >
              5nm FinFET
            </Button>
            <Button
              type={modelType === '3nm' ? 'primary' : 'default'}
              onClick={() => setModelType('3nm')}
              size="large"
            >
              3nm GAA
            </Button>
          </Space>
          
          <Space wrap style={{ marginTop: '10px' }}>
            <Switch
              checked={showLabels}
              onChange={setShowLabels}
              checkedChildren="显示标注"
              unCheckedChildren="隐藏标注"
            />
            <Switch
              checked={wireframe}
              onChange={setWireframe}
              checkedChildren="线框模式"
              unCheckedChildren="实体模式"
            />
            <Switch
              checked={autoRotate}
              onChange={setAutoRotate}
              checkedChildren="自动旋转"
              unCheckedChildren="停止旋转"
            />
          </Space>
        </Space>
      </Card>

      {/* 3D画布 */}
      <div
        ref={canvasRef}
        style={{
          position: 'relative',
          border: '1px solid #d9d9d9',
          borderRadius: '8px',
          overflow: 'hidden',
          background: '#1a1a2e',
          height: '500px'
        }}
      >
        {/* 全屏按钮 */}
        <Button
          icon={isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
          onClick={toggleFullscreen}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            zIndex: 1000
          }}
        >
          {isFullscreen ? '退出全屏' : '全屏'}
        </Button>

        {/* 模型信息 */}
        <Card
          size="small"
          style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            zIndex: 1000,
            maxWidth: '250px',
            opacity: 0.95
          }}
        >
          <Title level={5}>{currentInfo.name}</Title>
          <Text type="secondary">晶体管密度: {currentInfo.density}</Text>
          <div style={{ marginTop: '10px' }}>
            {currentInfo.features.map((feature, idx) => (
              <Tag key={idx} color="blue" style={{ margin: '2px' }}>
                {feature}
              </Tag>
            ))}
          </div>
        </Card>

        <Canvas camera={{ position: [4, 3, 5], fov: 50 }}>
          <Scene 
            modelType={modelType} 
            showLabels={showLabels}
            wireframe={wireframe}
            autoRotate={autoRotate}
          />
        </Canvas>
      </div>

      {/* 详细信息 */}
      <Card style={{ marginTop: '20px' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Title level={4}>技术对比</Title>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <Text strong>技术优势</Text>
              <Paragraph>{currentInfo.advantage}</Paragraph>
            </div>
            <div>
              <Text strong>典型应用</Text>
              <Paragraph>{currentInfo.application}</Paragraph>
            </div>
          </div>
        </Space>
      </Card>

      {/* 操作说明 */}
      <Card style={{ marginTop: '20px', background: '#f0f5ff' }}>
        <Space direction="vertical">
          <Text strong>🖱️ 操作说明</Text>
          <Text>• 左键拖拽：旋转视角</Text>
          <Text>• 滚轮：缩放模型</Text>
          <Text>• 右键拖拽：平移视图</Text>
          <Text>• 切换模型：对比5nm FinFET和3nm GAA结构差异</Text>
        </Space>
      </Card>
    </div>
  );
};

export default XRView;
