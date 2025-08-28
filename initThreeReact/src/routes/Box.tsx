import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import { Physics, useBox, usePlane } from '@react-three/cannon'
import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useThree } from '@react-three/fiber'

export function Box() {
    const [ref, api] = useBox(() => ({ 
        mass: 1,                    
        position: [0, 5, 0],        
        rotation: [0.4, 0.2, 0.1]   
    }))

    const { camera } = useThree()
    const boxPosition = useRef([0, 5, 0])

    // Box 위치 추적
    useEffect(() => {
        const unsubscribe = api.position.subscribe((position) => {
            boxPosition.current = position
        })
        return unsubscribe
    }, [api])

    // 카메라가 Box를 따라가도록
    useFrame(() => {
        const [x, y, z] = boxPosition.current
        
        // 카메라를 Box 뒤쪽 위에 위치
        camera.position.x = x
        camera.position.y = y + 5  // Box 위쪽
        camera.position.z = z + 8  // Box 뒤쪽
        
        // 카메라가 Box를 바라보도록
        camera.lookAt(x, y, z)
    })

    // 기존 키보드 이벤트 코드...
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            console.log(event.key);
            switch(event.key.toLowerCase()) {
                case 'w':
                    api.velocity.set(0, 0, -10)  // 앞으로
                    break
                case 's':
                    api.velocity.set(0, 0, 10)   // 뒤로
                    break
                case 'a':
                    api.velocity.set(-10, 0, 0)  // 왼쪽
                    break
                case 'd':
                    api.velocity.set(10, 0, 0)   // 오른쪽
                    break
                case ' ':
                    api.velocity.set(0, 10, 0)   // 점프
                    break
            }
        }
    
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [api])
      
    return (
        <mesh 
            ref={ref} 
            onClick={() => api.velocity.set(0, 10, 0)}
            castShadow
            receiveShadow
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="orange" />
        </mesh>
    )
}

export function Plane() {
    const [ref] = usePlane(() => ({ 
      rotation: [-Math.PI / 2, 0, 0],  // 바닥으로 회전
      position: [0, -5, 0]             // 아래쪽에 위치
    }))
    
    return (
      <mesh ref={ref} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="lightblue" />
      </mesh>
    )
}
export function Lighting() {
    return (
      <>
        {/* 주광원 - 태양같은 느낌 */}
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
      </>
    )
}
export function WebPageIn3D() {
    return (
      <Html
        position={[0, 3, 0]}  // 3D 공간 위치
        transform           // 3D 변환 적용
        occlude            // 다른 객체에 가려짐
        style={{
          width: '400px',
          height: '300px',
          background: 'white',
          borderRadius: '10px',
          padding: '20px'
        }}
      >
        <div>
          <h2>3D 공간 속 웹페이지!</h2>
          <p>이것은 실제 HTML이에요</p>
          <button onClick={() => alert('클릭됨!')}>
            버튼 클릭
          </button>
          <input type="text" placeholder="텍스트 입력" />
        </div>
      </Html>
    )
}

function EmbeddedWebsite() {
    return (
      <Html
        position={[5, 5, 5]}
        rotation={[0, -Math.PI / 4, 0]}  // 약간 회전
        transform
        occlude
      >
        <iframe
          src="https://ainewt.ai"
          width="600"
          height="400"
          style={{
            border: '2px solid #333',
            borderRadius: '10px'
          }}
        />
      </Html>
    )
}

export function App() {
  return (
    <div style={{width: '100vw', height: '100vh'}}>    
        <Canvas 
            camera={{ 
                fov: 75, 
                position: [5, 5, 8] 
            }}
            shadows
            gl={{antialias: true}}
        >
            <OrbitControls />
            <Lighting />
            <Physics gravity={[0, -30, 0]}>  {/* 중력 설정 */}
                <Box />
                <Plane />
                {/* <WebPageIn3D /> */}
                <EmbeddedWebsite />
            </Physics>
        </Canvas>
    </div>
  )
}