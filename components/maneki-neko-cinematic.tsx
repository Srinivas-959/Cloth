"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useMemo } from "react"
import * as THREE from "three"

const vertexShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  attribute float aScale;
  attribute float aSpeed;

  varying float vFade;

  void main() {
    vec3 pos = position;

    pos.y += mod(uTime * aSpeed + position.y + 10.0, 20.0) - 10.0;
    pos.x += sin(uTime * 0.4 + position.y) * 0.5;

    pos.x += uMouse.x * 2.0;
    pos.y += uMouse.y * 1.2;

    vFade = smoothstep(-10.0, 5.0, pos.y);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * 120.0 * (1.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = `
  uniform sampler2D uTexture;
  varying float vFade;

  void main() {
    vec4 tex = texture2D(uTexture, gl_PointCoord);
    if (tex.a < 0.1) discard;

    float glow = smoothstep(0.8, 0.2, length(gl_PointCoord - 0.5));
    vec3 color = tex.rgb + glow * 0.35;

    gl_FragColor = vec4(color, tex.a * vFade);
  }
`

function Particles() {
    const COUNT = 220

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry()
        const positions = new Float32Array(COUNT * 3)
        const scales = new Float32Array(COUNT)
        const speeds = new Float32Array(COUNT)

        for (let i = 0; i < COUNT; i++) {
            positions[i * 3 + 0] = (Math.random() - 0.5) * 20
            positions[i * 3 + 1] = Math.random() * 20 - 10
            positions[i * 3 + 2] = -Math.random() * 20

            scales[i] = 0.6 + Math.random() * 1.8
            speeds[i] = 0.4 + Math.random() * 0.9
        }

        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
        geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1))
        geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1))
        return geo
    }, [])

    const material = useMemo(
        () =>
            new THREE.ShaderMaterial({
                uniforms: {
                    uTime: { value: 0 },
                    uMouse: { value: new THREE.Vector2() },
                    uTexture: {
                        value: new THREE.TextureLoader().load("/lucky-cats/white.png"),
                    },
                },
                vertexShader,
                fragmentShader,
                transparent: true,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            }),
        []
    )

    useFrame((state) => {
        material.uniforms.uTime.value = state.clock.elapsedTime
        material.uniforms.uMouse.value.set(state.mouse.x, state.mouse.y)
    })

    return <points geometry={geometry} material={material} />
}

export default function ManekiNekoCinematic() {
    return (
        <div className="fixed inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 10], fov: 65 }} gl={{ alpha: true }}>
                <Particles />
            </Canvas>
        </div>
    )
}
