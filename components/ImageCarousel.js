"use client";

import React, { useMemo } from 'react';
import Image from 'next/image';

const ImageCarousel = ({ images }) => {
  const numImages = images.length;
  const angle = 360 / numImages;
  const radius = 200; // Adjust for desired carousel size

  const carouselStyle = useMemo(() => ({
    transformStyle: 'preserve-3d',
    animation: `rotate ${70 / (numImages / 8)}s linear infinite`,
  }), [numImages]);

  const getTransform = (index) => {
    return `rotateY(${index * angle}deg) translateZ(${radius}px)`;
  };

  return (
    <div className="w-full h-[500px] flex items-center justify-center">
      <div
        className="relative w-[300px] h-[300px]"
        style={carouselStyle}
      >
        {images.map((imgSrc, index) => (
          <div
            key={index}
            className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
            style={{
              transform: getTransform(index),
            }}
          >
            <div className="absolute w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg animate-spin-slow">
              <Image
                src={imgSrc}
                alt={`Skill icon ${index + 1}`}
                width={64}
                height={64}
                className="object-contain p-2"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;