import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Image, useTexture, Text3D, Center, Text } from '@react-three/drei';
import * as THREE from 'three';

// 单个图片面板组件
function ImagePanel({ position, url, speed, index }) {
  const imageRef = useRef();
  const { viewport } = useThree();
  
  // 计算边界值，考虑视口宽度
  const leftBoundary = -viewport.width/2 - 2; // 左侧边界（比视口左边界再左一些）
  const rightBoundary = viewport.width/2 + 2; // 右侧边界（比视口右边界再右一些）
  
  useFrame((state, delta) => {
    // 向左移动
    imageRef.current.position.x -= speed * delta/1.4;
    
    // 如果移出左侧视野，重新放置到右侧
    if (imageRef.current.position.x < leftBoundary) {
      imageRef.current.position.x = rightBoundary;
    }
  });

  return (
    <Image 
      ref={imageRef}
      position={position}
      url={url}
      scale={[2, 2.4, 1]}
      transparent
    />
  );
}

// 画廊场景
function GalleryScene() {
  const { viewport } = useThree();
  // 图片路径数组
  const imagePaths = [
    '/gallery/site1.png',
    '/gallery/site2.png',
    '/gallery/site3.png',
    '/gallery/site4.png',
    '/gallery/site5.png',
    '/gallery/site6.png',
    '/gallery/site7.png',
    '/gallery/site8.png',
    '/gallery/site9.png',
    '/gallery/site10.png'
  ];
  
  return (
    <>
      {imagePaths.map((url, index) => {
        // 计算初始位置，使图片更加分散
        const totalWidth = viewport.width * 2; // 增加分布范围，从1.5倍扩大到3倍
        const step = totalWidth / imagePaths.length;
        const xPos = index * step - viewport.width/2 + (viewport.width * 0.8); // 调整初始位置，让大部分图片在右侧
        
        const yPos = index % 3 === 0 ? 1.2 : index % 3 === 1 ? -0.8 : 0.2; // 三层错落有致的排列
        const zPos = Math.random() < 0.5 ? -0.1 : 0.1;
        
        // 设置不同的移动速度
        const speed = 1 + (index * 0.1);
        
        return (
          <ImagePanel 
            key={index}
            position={[xPos, yPos, zPos]}
            url={url}
            speed={speed}
            index={index}
          />
        );
      })}
    </>
  );
}

export default function Gallery() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  
  useEffect(() => {
    // 初始化窗口大小
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    });
    
    // 监听窗口大小变化
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return (
    <div className="mt-24 h-[200px] w-full overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        {/* <color attach="background" args={['#000']} /> */}
        <GalleryScene />
        <Center>
          {/* <Text3D font="/fonts/open.json" size={0.5} height={0.2} position={[0, 0, 0]} >
            Make Web Amazing
            <meshBasicMaterial color="#ff9500" />
          </Text3D> */}
          <Text 
            fontSize={1}
            position={[0, 0, 0]}
            color="#000000"
            anchorX="center"
            anchorY="middle"
            font="/fonts/smile.ttf"
          //   font="/fonts/open.json"
          >
            Make Web Amazing
          </Text>
        </Center>
      </Canvas>
    </div>
  );
}