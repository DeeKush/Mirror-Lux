import React, { useRef, useEffect, useState } from 'react';
import * as faceLandmarksDetection from '@tensorflow-models/face-landmarks-detection';
import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-webgl';

// MediaPipe Lips Indices
const OUTER_LIPS = [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 409, 270, 269, 267, 0, 37, 39, 40, 185];
const INNER_LIPS = [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 415, 310, 311, 312, 13, 82, 81, 80, 191];

const shadeColorMap = {
  'Porcelain Rose': '#ff7bb4', // bright cool pink
  'Ivory Gold': '#ffba94', // warm peach
  'Fair Linen': '#f2aaa2', // neutral 
  'Petal Beige': '#f56291', // medium cool pink
  'Honey Light': '#fa8d57', // warm honey
  'Soft Beige': '#ebb5ab', // neutral 
  'Golden Beige': '#d6366b', // deeper cool berry
  'Warm Sand': '#d45617', // warm orange-brick
  'Natural Beige': '#c77874', // dusty neutral rose
  'Caramel Rose': '#ab154a', // dark cool plum
  'Sun Tan': '#b33e04', // warm rust
  'Tan Neutral': '#9c3933', // neutral brick
  'Cocoa Cool': '#800029', // deep cool maroon
  'Rich Amber': '#a13000', // vibrant warm amber
  'Espresso Neutral': '#4d1e1e', // espresso neutral
  'Universal Glow': '#ff0033' // Default red
};

export default function VirtualTryOnStudio({ shadeSuggestion, isActive }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [model, setModel] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [hasStartedDetection, setHasStartedDetection] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [tryOnMode, setTryOnMode] = useState('Earrings');
  const animationRef = useRef(null);
  const shadeColor = shadeColorMap[shadeSuggestion] || '#d42a3a';
  const shadeColorRef = useRef(shadeColor);

  // Sync ref synchronously so the drawing loop gets the new color instantly
  shadeColorRef.current = shadeColor;

  useEffect(() => {
    let active = true;
    const loadModel = async () => {
      try {
        await tf.setBackend('webgl');
        await tf.ready();
        const loadedModel = await faceLandmarksDetection.createDetector(
          faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh,
          {
            runtime: 'tfjs',
            refineLandmarks: false, // Turned off iris tracking for massive performance boost
            maxFaces: 1,
          }
        );
        if (active) setModel(loadedModel);
      } catch (err) {
        console.error("Failed to load tfjs model", err);
        if (active) setErrorMsg('Failed to load face detection model.');
      }
    };
    loadModel();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let stream = null;
    const setupCamera = async () => {
      if (!isActive) return;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } });
      } catch (err1) {
        try {
          // Fallback if facingMode isn't supported or camera is picky
          stream = await navigator.mediaDevices.getUserMedia({ video: true });
        } catch (error) {
          console.error("Error accessing camera:", error);
          if (error.name === 'NotReadableError' || error.message.includes('NotReadableError')) {
             setErrorMsg('Your camera is in use by another tab or application.');
          } else {
             setErrorMsg('Please allow camera access to try on virtually.');
          }
          return;
        }
      }

      if (videoRef.current && stream) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play();
          setIsReady(true);
        };
      }
    };

    if (isActive) {
      setupCamera();
    } else {
      setIsReady(false);
      setHasStartedDetection(false);
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isActive]);

  useEffect(() => {
    if (!isReady || !model || !isActive || !shadeColor) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    let loopCount = 0;

    const drawLipstick = async () => {
      // readyState >= 2 (HAVE_CURRENT_DATA) ensures video is sufficiently loaded to process frames
      if (video.readyState >= 2) {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight || video.width !== video.videoWidth) {
          console.log(`[VirtualTryOn] Resizing element attributes to match video intrinsic: ${video.videoWidth}x${video.videoHeight}`);
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          // tfjs expects explicit width/height attributes on the video element
          video.width = video.videoWidth;
          video.height = video.videoHeight;
        }

        try {
          const faces = await model.estimateFaces(video, { flipHorizontal: false });
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          if (faces.length > 0) {
            if (!hasStartedDetection) {
                setHasStartedDetection(true);
            }
            
            const keypoints = faces[0].keypoints;
            
            // Log once every 60 frames to confirm face detection and extraction
            loopCount++;
            if (loopCount % 60 === 0) {
              console.log("[VirtualTryOn] Face detected! Extracted keypoints:", keypoints.length);
              console.log("[VirtualTryOn] Example lip coordinate:", keypoints[OUTER_LIPS[0]]);
              console.log("[VirtualTryOn] Canvas drawing executed for frame.");
            }
            
            ctx.beginPath();
            
            // Outer lips (clockwise/counter-clockwise from MediaPipe array)
            const o0 = keypoints[OUTER_LIPS[0]];
            ctx.moveTo(o0.x, o0.y);
            for (let i = 1; i < OUTER_LIPS.length; i++) {
              const pt = keypoints[OUTER_LIPS[i]];
              ctx.lineTo(pt.x, pt.y);
            }
            ctx.closePath();

            // Inner lips (opposite direction to create a hole)
            const iLast = keypoints[INNER_LIPS[INNER_LIPS.length - 1]];
            ctx.moveTo(iLast.x, iLast.y);
            for (let i = INNER_LIPS.length - 2; i >= 0; i--) {
              const pt = keypoints[INNER_LIPS[i]];
              ctx.lineTo(pt.x, pt.y);
            }
            ctx.closePath();

            ctx.fillStyle = shadeColorRef.current;
            ctx.globalAlpha = 0.55; // 0.55 alpha with Normal blend mode to ensure vibrant visibility
            ctx.fill('evenodd');
          } else {
             if (loopCount % 60 === 0) console.log("[VirtualTryOn] No faces detected in this frame.");
          }
        } catch (err) {
            console.error("[VirtualTryOn] Frame processing error:", err);
        }
      }
      animationRef.current = requestAnimationFrame(drawLipstick);
    };

    console.log("[VirtualTryOn] Starting tracking loop.");
    drawLipstick();

    return () => {
        if (animationRef.current) {
            cancelAnimationFrame(animationRef.current);
            animationRef.current = null;
        }
    };
  }, [model, isReady, isActive]);

  if (!isActive) return null;

  return (
    <div className="virtual-tryon" style={{ 
      position: 'relative', 
      width: '100%', 
      maxWidth: '400px', 
      margin: '20px auto', 
      overflow: 'hidden', 
      borderRadius: '12px',
      aspectRatio: '4/3',
      backgroundColor: '#f5f5f5'
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', padding: '10px', background: '#fff', zIndex: 11, position: 'absolute', top: 0, width: '100%' }}>
        <button 
          onClick={() => setTryOnMode('Earrings')}
          style={{ padding: '6px 12px', border: 'none', background: tryOnMode === 'Earrings' ? '#d42a3a' : '#eee', color: tryOnMode === 'Earrings' ? '#fff' : '#333', borderRadius: '16px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}
        >
          Earrings
        </button>
        <button 
          onClick={() => setTryOnMode('Necklace')}
          style={{ padding: '6px 12px', border: 'none', background: tryOnMode === 'Necklace' ? '#d42a3a' : '#eee', color: tryOnMode === 'Necklace' ? '#fff' : '#333', borderRadius: '16px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}
        >
          Necklace
        </button>
      </div>
      {errorMsg ? (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ff4d4f', padding: '20px', textAlign: 'center', zIndex: 10 }}>{errorMsg}</div>
      ) : (!isReady || !hasStartedDetection) ? (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10, flexDirection: 'column', gap: '8px', background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(2px)' }}>
            <span className="spinner" style={{ width: '24px', height: '24px', border: '3px solid #ccc', borderTopColor: '#d42a3a', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></span>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <span>{isReady ? "Initializing AI mapping..." : "Starting camera..."}</span>
        </div>
      ) : null}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        disablePictureInPicture
        disableRemotePlayback
        className="ignore-video-speed-controller"
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scaleX(-1)' }}
      />
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          transform: 'scaleX(-1)', // Match mirrored video
          objectFit: 'cover'
        }}
      />
      <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(255, 255, 255, 0.8)',
          padding: '4px 12px',
          borderRadius: '16px',
          fontSize: '12px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: shadeColor, display: 'inline-block' }}></span>
          {shadeSuggestion}
      </div>
    </div>
  );
}
