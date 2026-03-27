"use client";
import { useRef, useState } from "react";

export default function VerifyPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [message, setMessage] = useState("");

  // Start camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access error:", err);
      setMessage("⚠️ Unable to access camera.");
    }
  };

  // Capture image & verify (send as file)
  const captureAndVerify = async () => {
    if (!videoRef.current) return setMessage("Camera not active.");

    // Capture current frame
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return setMessage("Error capturing image.");
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    // Convert to Blob (actual image file)
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/jpeg")
    );
    if (!blob) return setMessage("Error capturing image.");

    // Prepare FormData for upload
    const formData = new FormData();
    formData.append("file", blob, "captured.jpg");

    setMessage("Verifying face...");

    try {
      const res = await fetch("http://127.0.0.1:8000/verify-face", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Verification request failed.");

      const data = await res.json();

      if (data.verified) {
        setMessage(`✅ Verified! Welcome ${data.name} (${data.similarity}%)`);
      } else {
        setMessage("❌ Face not recognized. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Error verifying face. Check backend connection.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-gray-900 text-white">
      <h1 className="text-2xl font-semibold">Face Verification</h1>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="rounded-xl shadow-md w-[400px] h-[300px] bg-black"
      />

      <div className="flex gap-4">
        <button
          onClick={startCamera}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl"
        >
          Start Camera
        </button>

        <button
          onClick={captureAndVerify}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-xl"
        >
          Capture & Verify
        </button>
      </div>

      <p className="text-lg mt-4">{message}</p>
    </div>
  );
}
