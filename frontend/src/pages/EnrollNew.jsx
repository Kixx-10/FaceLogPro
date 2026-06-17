import React, { useRef, useEffect, useState } from "react";
import * as faceapi from "face-api.js";
import api from "../../api";

const EnrollNew = () => {
  const videoRef = useRef();
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [faceDescriptor, setFaceDescriptor] = useState(null);
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  const [department, setDepartment] = useState('');

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: { width: 640, height: 480 } })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Camera access error:", err));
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
      } catch (error) {
        console.error("Models loading error:", error);
      }
    };
    loadModels();
  }, []);

  const handleCaptureFace = async (e) => {
    e.preventDefault();
    if (!isModelLoaded) return;

    const detections = await faceapi
      .detectSingleFace(videoRef.current)
      .withFaceLandmarks()
      .withFaceDescriptor();
    
    if (!detections) {
      alert("Face is not clear .. Try again...");
      return;
    }
    setFaceDescriptor(detections.descriptor);
  };

  const handleEnrollEmployee = async (e) => {
    e.preventDefault();
    if (!faceDescriptor) return alert("First Enter Capture Face");
    
    // Save process here...
    //alert("Successfully Enrollment");
    //console.log(name,id,department,faceDescriptor)
    const data = {
    name,
    emp_id: id,
    department,
    faceDescriptor: Array.from(faceDescriptor) 
  };
    const response=await api.post('/enrollNew',data)
    if(response.status===201){
      alert("Successfully Enrollment");
      setName('');
      setId('');
      setDepartment('');
      setFaceDescriptor(null);
    }
    console.log(response)
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 font-sans">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Camera Section */}
        <div className="md:w-1/2 bg-indigo-700 p-8 flex flex-col justify-center items-center text-white">
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-bold">Face Enrollment</h2>
            <p className="text-indigo-200 text-sm mt-2">Position your face clearly in the frame</p>
          </div>

          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-inner bg-black border-4 border-indigo-500/30">
            <video
              ref={videoRef}
              autoPlay
              muted
              className="w-full h-full object-cover transform -scale-x-100"
            />
            
            {!isModelLoaded && (
              <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center space-y-3">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white"></div>
                <span className="text-sm">Loading AI Models...</span>
              </div>
            )}

            {faceDescriptor && (
              <div className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold animate-bounce shadow-lg">
                ✓ Face Captured
              </div>
            )}
          </div>

          <button
            onClick={handleCaptureFace}
            disabled={!isModelLoaded}
            className={`mt-8 w-full py-4 rounded-xl font-bold transition-all transform active:scale-95 flex items-center justify-center space-x-2 shadow-lg ${
              isModelLoaded ? "bg-emerald-500 hover:bg-emerald-600" : "bg-slate-500 cursor-not-allowed"
            }`}
          >
            <span>📸</span>
            <span>{faceDescriptor ? "Retake Photo" : "Capture Face"}</span>
          </button>
        </div>

        {/* Right Side: Form Section */}
        <div className="md:w-1/2 p-10 bg-white">
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-slate-800">Employee Details</h3>
            <p className="text-slate-500 text-sm">Please fill in the required information</p>
          </div>

          <form onSubmit={handleEnrollEmployee} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">Employee ID</label>
              <input
                type="text"
                placeholder="EMP-12345"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all"
                value={id}
                onChange={(e) => setId(e.target.value)}
                required
              />
            </div>

             <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">Department</label>
              <input
                type="text"
                placeholder="Customer Service"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-xl shadow-indigo-200 transition-all transform hover:-translate-y-1 active:translate-y-0"
            >
              Confirm Enrollment
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400">
            Powered by Gemini AI • FaceLog Pro 2026
          </p>
        </div>

      </div>
    </div>
  );
};

export default EnrollNew;