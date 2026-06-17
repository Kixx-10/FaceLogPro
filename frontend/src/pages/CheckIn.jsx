import React, { useRef, useEffect, useState } from "react";
import * as faceapi from "face-api.js";
import api from "../../api";

const CheckIn = () => {
  const videoRef = useRef();
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [faceDescriptor, setFaceDescriptor] = useState(null);

  // Start webcam
  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: { width: 640, height: 480 } })
      .then((stream) => (videoRef.current.srcObject = stream))
      .catch((err) => console.error("Camera error:", err));
  };

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      try {
        await Promise.all([
          faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
        ]);
        setIsModelLoaded(true);
        startVideo();
      } catch (err) {
        console.error("Model load error:", err);
      }
    };
    loadModels();
  }, []);

// Catch user face
  const handleCaptureFace = async () => {
    if (!isModelLoaded) return alert("Models not loaded yet!");
    const detections = await faceapi
      .detectSingleFace(videoRef.current)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detections) return alert("Face not clear. Try again!");
    setFaceDescriptor(detections.descriptor);
  };

  // Send user face to database
  const handleCheckIn = async () => {
    if (!faceDescriptor) return alert("Please capture your face first!");

    try {
      const response = await api.post("/checkIn", {
        faceDescriptor: Array.from(faceDescriptor),
      });

      alert(` Welcome ${response.data.user.name}! Check-in successful.`);
      console.log("Check-in response:", response.data.user.name);
      setFaceDescriptor(null);
    } catch (err) {
      if (err.response?.status === 404) {
        alert("No matching user found. Check-in failed.");
      } else {
        //console.error(err);
        alert("You are already checked in today!!");
      }
    }
    //Check today 
    try{
      const todayCheckInResponse=await api.post("/createAttendance")
      console.log("Today's Check-Ins:", todayCheckInResponse.data.attendances);
    }
    catch(err){
      console.error("Error fetching today's check-ins:",err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-indigo-300 p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 flex flex-col items-center space-y-6">
        <h2 className="text-2xl font-bold text-indigo-700">Face Check-In</h2>
        <p className="text-sm text-indigo-500 text-center">
          Position your face clearly in the frame and capture.
        </p>

        {/* Camera preview */}
        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md border-4 border-indigo-300">
          <video
            ref={videoRef}
            autoPlay
            muted
            className="w-full h-full object-cover transform -scale-x-100"
          />
          {!isModelLoaded && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white text-sm animate-pulse">Loading AI...</span>
            </div>
          )}
          {faceDescriptor && (
            <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
              ✓ Face Captured
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col w-full space-y-4">
          <button
            onClick={handleCaptureFace}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md transition-transform active:scale-95"
          >
            {faceDescriptor ? "Retake Photo" : "Capture Face"}
          </button>
          <button
            onClick={handleCheckIn}
            className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold shadow-md transition-transform active:scale-95"
          >
            Check In
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckIn;