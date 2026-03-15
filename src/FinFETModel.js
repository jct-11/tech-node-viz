import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';

// FinFET 3D模型组件
function FinFETStructure() {
  return (
    <group>
      {/* 硅基底 */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[4, 1, 4]} />
        <meshStandardMaterial color="#4a5568" />
      </mesh>
      
      {/* Fin结构 - 多个鳍片 */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[-1.5 + i * 0.75, 0.5, 0]}>
          <boxGeometry args={[0.2, 1.5, 2]} />
          <meshStandardMaterial color="#48bb78" />
        </mesh>
      ))}
      
      {/* 栅极 */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[4.5, 0.3, 2.5]} />
        <meshStandardMaterial color="#ed8936" />
      </mesh>
      
      {/* 源极和漏极 */}
      <mesh position={[-2, 0.5, 0]}>
        <boxGeometry args={[0.5, 1.5, 2]} />
        <meshStandardMaterial color="#4299e1" />
      </mesh>
      <mesh position={[2, 0.5, 0]}>
        <boxGeometry args={[0.5, 1.5, 2]} />
        <meshStandardMaterial color="#4299e1" />
      </mesh>
    </group>
  );
}

// 3D场景容器
export default function FinFETModel() {
  return (
    <div style={{ width: '100%', height: '500px', margin: '20px 0' }}>
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <OrbitControls enableZoom={true} />
        
        <FinFETStructure />
        
        {/* 标注文字 */}
        <Text position={[0, 2.2, 0]} fontSize={0.3} color="#ed8936">
          栅极 (Gate)
        </Text>
        <Text position={[0, 0, 2.5]} fontSize={0.2} color="#48bb78">
          Fin结构
        </Text>
        <Text position={[-2.5, 0.5, 0]} fontSize={0.2} color="#4299e1">
          源极
        </Text>
        <Text position={[2.5, 0.5, 0]} fontSize={0.2} color="#4299e1">
          漏极
        </Text>
      </Canvas>
    </div>
  );
}
