import { useEffect, useRef, useState } from "react";
import { detectOnce, init } from "../utils/utils";

export default function FaceExpression({onClick=()=>{}}) {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);

  const [expression, setExpression] = useState("Click Detect");

  useEffect(() => {

    init({ landmarkerRef, videoRef, streamRef });

    return () => {
      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }

      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject
          .getTracks()
          .forEach((track) => track.stop());
      }
    };
  }, []);

  const handleClick = async ()=>{
    const expression = detectOnce({landmarkerRef, videoRef, setExpression})
    onClick(expression)
  }

  return (
    <div style={{ textAlign: "center" }}>
      <video
        ref={videoRef}
        style={{ width: "400px", borderRadius: "12px" }}
        playsInline
      />
      <h2>{expression}</h2>
      <button onClick={handleClick}>
        Detect Expression
      </button>
    </div>
  );
}