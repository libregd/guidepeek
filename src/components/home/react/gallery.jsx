import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Image, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// 单个图片面板组件
function ImagePanel({ position, url, speed, index }) {
  const imageRef = useRef();
  
  useFrame((state, delta) => {
    // 向左移动
    imageRef.current.position.x -= speed * delta;
    
    // 如果移出视野，重新放置到右侧
    if (imageRef.current.position.x < -10) {
      imageRef.current.position.x = 15;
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
        // 计算初始位置，使图片均匀分布
        const xPos = index * 4 - 8;
        const yPos = index % 2 === 0 ? 0.5 : -0.5; // 交错排列
        const zPos = 0;
        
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
  return (
    <div className="mt-24 h-[300px] w-full overflow-hidden border">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        {/* <color attach="background" args={['#000']} /> */}
        <GalleryScene />
      </Canvas>
    
    </div>
  );
}