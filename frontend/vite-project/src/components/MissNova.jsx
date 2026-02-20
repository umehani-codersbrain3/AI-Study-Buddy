import Lottie from "lottie-react";

export default function MissNova({ animationData, size = 200 }) {
  return (
    <div style={{ width: size }}>
      <Lottie animationData={animationData} loop />
    </div>
  );
}
