// HolographicDevice.jsx
"use client";

import { Float, Text3D } from "@react-three/drei";
import HolographicMaterial from "./HolographicMaterial";

export default function HolographicDevice(props) {
  return (
    <group {...props} dispose={null}>
      <Float
        rotationIntensity={0.15}
        floatIntensity={0.15}
        speed={0.8}
        floatingRange={[-0.01, 0.01]}
      >
        <Text3D
          font="/fonts/digital.json"
          size={0.45}
          height={0.04}
          curveSegments={12}
          bevelEnabled
          bevelSize={0.015}
          bevelThickness={0.015}
        >
          {"Thanks For Visiting"}
          <HolographicMaterial />
        </Text3D>
      </Float>
    </group>
  );
}
