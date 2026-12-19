import { Html, useProgress } from "@react-three/drei";

export default function CanvasLoader() {
  const { progress } = useProgress();

  return (
    <Html as="div" center>
      <div className="flex flex-col items-center justify-center" role="status">
        <span className="spinner" aria-hidden="true" />
        <p className="text-sm text-[#F4F4F4] font-semibold mt-4">{progress.toFixed(0)}%</p>
        <span className="sr-only">Loading 3D model</span>
      </div>
    </Html>
  );
}
