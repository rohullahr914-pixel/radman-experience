import { Canvas } from "@react-three/fiber";
import Experience from "./Experience";
export default function RadmanCanvas(props) {
  return (
    <Canvas
      frameloop={props.reduced ? "demand" : "always"}
      camera={{ position: [13, 10, 20], fov: 43, near: 0.1, far: 100 }}
      dpr={[1, Math.min(devicePixelRatio, innerWidth < 768 ? 1.25 : 1.75)]}
      gl={{ antialias: true, powerPreference: "low-power" }}
      fallback={
        <div className="scene-fallback">
          3D is unavailable. Open Quick View to explore.
        </div>
      }
    >
      <Experience {...props} />
    </Canvas>
  );
}
