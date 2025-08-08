// HolographicMaterial.jsx
"use client"

import React, { useRef, useMemo } from "react";
import { shaderMaterial } from "@react-three/drei";
import { extend, useFrame } from "@react-three/fiber";
import {
  Color,
  FrontSide,
  BackSide,
  DoubleSide,
  AdditiveBlending,
  NormalBlending
} from "three";

/**
 * Tuned defaults:
 * - fresnelAmount: subtle fresnel
 * - hologramBrightness: small (1.2) — previously 50 which is too bright
 * - scanlineSize: smaller -> finer lines
 * - signalSpeed: slower
 * - enableAdditive: false by default (additive can blow out brightness)
 */

export default function HolographicMaterial({
  fresnelAmount = 0.18,
  fresnelOpacity = 0.95,
  scanlineSize = 6.0,
  hologramBrightness = 1.2,
  signalSpeed = 0.8,
  hologramColor = "#51a4de",
  enableBlinking = true,
  blinkFresnelOnly = true,
  enableAdditive = false,
  hologramOpacity = 0.9,
  side = "FrontSide"
}) {
  const ref = useRef();

  const HolographicMaterial = useMemo(() => {
    return shaderMaterial(
      {
        time: 0,
        fresnelOpacity: fresnelOpacity,
        fresnelAmount: fresnelAmount,
        scanlineSize: scanlineSize,
        hologramBrightness: hologramBrightness,
        signalSpeed: signalSpeed,
        uHologramColor: new Color(hologramColor), // renamed uniform
        enableBlinking: enableBlinking,
        blinkFresnelOnly: blinkFresnelOnly,
        hologramOpacity: hologramOpacity
      },
      // vertex
      `
      varying vec2 vUv;
      varying vec4 vPos;
      varying vec3 vNormalW;
      varying vec3 vPositionW;

      #include <common>
      #include <uv_pars_vertex>
      #include <envmap_pars_vertex>
      #include <color_pars_vertex>
      #include <fog_pars_vertex>
      #include <morphtarget_pars_vertex>
      #include <skinning_pars_vertex>
      #include <logdepthbuf_pars_vertex>
      #include <clipping_planes_pars_vertex>

      void main() {
        #include <uv_vertex>
        #include <color_vertex>
        #include <morphcolor_vertex>

        #if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
          #include <beginnormal_vertex>
          #include <morphnormal_vertex>
          #include <skinbase_vertex>
          #include <skinnormal_vertex>
          #include <defaultnormal_vertex>
        #endif

        #include <begin_vertex>
        #include <morphtarget_vertex>
        #include <skinning_vertex>
        #include <project_vertex>
        #include <logdepthbuf_vertex>
        #include <clipping_planes_vertex>

        #include <worldpos_vertex>
        #include <envmap_vertex>
        #include <fog_vertex>

        mat4 modelViewProjectionMatrix = projectionMatrix * modelViewMatrix;

        vUv = uv;
        vPos = projectionMatrix * modelViewMatrix * vec4( transformed, 1.0 );
        // correct multiplication order
        vPositionW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vNormalW = normalize( vec3( vec4( normal, 0.0 ) * modelMatrix ) );

        gl_Position = modelViewProjectionMatrix * vec4( transformed, 1.0 );
      }`,
      // fragment
      `
      varying vec2 vUv;
      varying vec3 vPositionW;
      varying vec4 vPos;
      varying vec3 vNormalW;

      uniform float time;
      uniform float fresnelOpacity;
      uniform float scanlineSize;
      uniform float fresnelAmount;
      uniform float signalSpeed;
      uniform float hologramBrightness;
      uniform float hologramOpacity;
      uniform bool blinkFresnelOnly;
      uniform bool enableBlinking;
      uniform vec3 uHologramColor;

      float flicker( float amt, float t ) {
        return clamp( fract( cos( t ) * 43758.5453123 ), amt, 1.0 );
      }
      float random(in float a, in float b) {
        return fract((cos(dot(vec2(a,b) ,vec2(12.9898,78.233))) * 43758.5453));
      }

      void main() {
        vec2 vCoords = vPos.xy;
        vCoords /= vPos.w;
        vCoords = vCoords * 0.5 + 0.5;
        vec2 myUV = fract( vCoords );

        // defines hologram main color into a vec4
        vec4 holoCol = vec4(uHologramColor, mix(hologramBrightness, vUv.y, 0.5));

        // add scanlines
        float scanlines = 6.0;
        scanlines += 10.0 * sin(time * signalSpeed * 20.0 - myUV.y * 60.0 * scanlineSize);
        scanlines *= smoothstep(1.3 * cos(time * signalSpeed + myUV.y * scanlineSize), 0.78, 0.9);
        scanlines *= max(0.12, sin(time * signalSpeed) * 0.9);

        // scanline offsets
        float r = random(vUv.x, vUv.y);
        float g = random(vUv.y * 20.2, vUv.y * .2);
        float b = random(vUv.y * .9, vUv.y * .2);

        // scanline composition (very subtle)
        holoCol += vec4(r * scanlines, b * scanlines, r, 1.0) / 160.0;
        vec4 scanlineMix = mix(vec4(0.0), holoCol, holoCol.a);

        // fresnel
        vec3 viewDirectionW = normalize(cameraPosition - vPositionW);
        float fresnelEffect = dot(viewDirectionW, vNormalW) * (1.6 - fresnelOpacity / 2.0);
        fresnelEffect = clamp(fresnelAmount - fresnelEffect, 0.0, fresnelOpacity);

        // blinking effect
        float blinkValue = enableBlinking ? 0.6 - signalSpeed * 0.08 : 1.0;
        float blink = enableBlinking ? flicker(blinkValue, time * signalSpeed * 0.02) : 1.0;

        vec3 finalColor;
        if (blinkFresnelOnly) {
          finalColor = scanlineMix.rgb + fresnelEffect * blink;
        } else {
          finalColor = scanlineMix.rgb * blink + fresnelEffect;
        }

        gl_FragColor = vec4(finalColor, hologramOpacity);
      }`
    );
  }, [
    fresnelAmount,
    fresnelOpacity,
    scanlineSize,
    hologramBrightness,
    signalSpeed,
    hologramColor,
    enableBlinking,
    blinkFresnelOnly,
    enableAdditive,
    hologramOpacity,
    side
  ]);
  
  extend({ HolographicMaterial });

  // update time
  useFrame((state, delta) => {
    if (ref.current) ref.current.time += delta;
  });

  // decide blending mode
  const blending = enableAdditive ? AdditiveBlending : NormalBlending;

  return (
    // toneMapped false to avoid overbrightening via renderer tonemapping +
    // postprocessing (gives you more manual control via effects)
    <holographicMaterial
      key={HolographicMaterial.key}
      side={
        side === "DoubleSide" ? DoubleSide : side === "BackSide" ? BackSide : FrontSide
      }
      transparent={true}
      blending={blending}
      ref={ref}
      toneMapped={false}
    />
  );
}
