import { useState, useRef } from 'react';
import { storage } from '../lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { UploadSimple, Image as ImageIcon, CircleNotch, X, Camera, Files } from '@phosphor-icons/react';

function compressImage(file) {
  return new Promise((resolve) => {
    if (!file || !file.type.startsWith('image/')) return resolve(file);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        const maxDim = 1200;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round(height * (maxDim / width));
            width = maxDim;
          } else {
            width = Math.round(width * (maxDim / height));
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => {
          resolve(new File([blob], file.name, { type: 'image/jpeg' }));
        }, 'image/jpeg', 0.8);
      };
    };
  });
}

export default function ProductImageUploader({ productId, onUploadComplete }) {
  const [files, setFiles] = useState({ front: null, back: null, side: null, extra1: null });
  const [previews, setPreviews] = useState({ front: '', back: '', side: '', extra1: '' });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeType, setActiveType] = useState(null);

  const galleryInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleFile = (type, file) => {
    if (file) {
      setFiles(prev => ({ ...prev, [type]: file }));
      setPreviews(prev => ({ ...prev, [type]: URL.createObjectURL(file) }));
    }
    setActiveType(null); // close selection sheet
  };

  const removeFile = (type) => {
    setFiles(prev => ({ ...prev, [type]: null }));
    setPreviews(prev => ({ ...prev, [type]: '' }));
  };

  const startUpload = async () => {
    if (!files.front) {
      alert('Front image is required.');
      return;
    }
    setUploading(true);
    setProgress(10);
    const uploadedUrls = { front: '', back: '', side: '', gallery: [] };

    const uploadSingle = async (file, type) => {
      if (!file) return null;
      const compressed = await compressImage(file);
      const ext = compressed.name.split('.').pop() || 'jpg';
      const storageRef = ref(storage, `products/${productId}/${type}_${Date.now()}.${ext}`);
      const snap = await uploadBytes(storageRef, compressed);
      return await getDownloadURL(snap.ref);
    };

    try {
      uploadedUrls.front = await uploadSingle(files.front, 'front') || '';
      setProgress(40);
      uploadedUrls.back = await uploadSingle(files.back, 'back') || '';
      setProgress(60);
      uploadedUrls.side = await uploadSingle(files.side, 'side') || '';
      setProgress(80);
      const extraUrl = await uploadSingle(files.extra1, 'extra1');
      if (extraUrl) uploadedUrls.gallery.push(extraUrl);

      setProgress(100);
      onUploadComplete(uploadedUrls);
    } catch (err) {
      console.error('Upload error', err);
      alert('Failed to upload images. Check console / bucket CORS rules.');
    } {
      setUploading(false);
    }
  };

  const UploadBox = ({ type, label }) => {
    return (
      <div
        style={{
          border: '2px dashed #ddd', borderRadius: '12px', padding: '20px',
          textAlign: 'center', position: 'relative', cursor: 'pointer',
          backgroundColor: previews[type] ? '#000' : '#f9f9f9',
          overflow: 'hidden', height: '180px', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s'
        }}
        onClick={() => !previews[type] && setActiveType(type)}
      >
        {previews[type] ? (
          <>
            <img src={previews[type]} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} alt={label} />
            <button
              type="button" onClick={(e) => { e.stopPropagation(); removeFile(type); }}
              style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(255,0,0,0.8)', color: '#fff', border: 'none', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <X size={16} weight="bold" />
            </button>
            <span style={{ position: 'relative', zIndex: 1, color: '#fff', fontWeight: 600, textShadow: '0 1px 4px rgba(0,0,0,0.8)', fontSize: '13px' }}>{label}</span>
          </>
        ) : (
          <>
            <ImageIcon size={36} color="#aaa" style={{ marginBottom: '8px' }} />
            <span style={{ fontSize: '14px', color: '#444', fontWeight: 600 }}>{label}</span>
            <span style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>Add Photo</span>
          </>
        )}
      </div>
    );
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', position: 'relative' }}>
      <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px' }}>
        <UploadSimple size={22} weight="bold" color="var(--pink-dark)" /> Step 1: Upload Product Images
      </h3>
      <p style={{ color: '#666', marginBottom: '24px', fontSize: '13px', lineHeight: 1.4 }}>
        Provide clear shots of the product for automatically AI extraction. Front image is required.
      </p>

      {/* Inputs wrappers hidden */}
      <input
        type="file" ref={galleryInputRef} accept="image/*" style={{ display: 'none' }}
        onChange={(e) => handleFile(activeType, e.target.files[0])}
      />
      <input
        type="file" ref={cameraInputRef} accept="image/*" capture="environment" style={{ display: 'none' }}
        onChange={(e) => handleFile(activeType, e.target.files[0])}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        <UploadBox type="front" label="Front View *" />
        <UploadBox type="back" label="Back View" />
        <UploadBox type="side" label="Side View" />
        <UploadBox type="extra1" label="Extra Image" />
      </div>

      {uploading && (
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px', fontWeight: 600 }}>
            <span>Compressing & Uploading...</span>
            <span>{progress}%</span>
          </div>
          <div style={{ width: '100%', height: '6px', backgroundColor: '#eee', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ height: '100%', backgroundColor: 'var(--pink-dark)', width: `${progress}%`, transition: 'width 0.3s ease' }}></div>
          </div>
        </div>
      )}

      <button
        onClick={startUpload}
        disabled={uploading || !files.front}
        className="btn btn-primary"
        style={{ width: '100%', padding: '14px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', minHeight: '48px', fontSize: '15px', fontWeight: 700 }}
      >
        {uploading ? <CircleNotch size={20} className="spinner" /> : 'Process with AI ✨'}
      </button>

      {/* ─── Custom Action Sheet for Photo Upload (Mobile First) ─── */}
      {activeType && (
        <div
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)', zIndex: 9991, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
          onClick={() => setActiveType(null)}
        >
          <div
            style={{ width: '100%', maxWidth: '500px', backgroundColor: '#fff', borderTopLeftRadius: '20px', borderTopRightRadius: '20px', padding: '24px', animation: 'slideUp 0.3s ease-out', boxShadow: '0 -4px 12px rgba(0,0,0,0.08)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ width: '40px', height: '4px', backgroundColor: '#e0e0e0', borderRadius: '2px', margin: '0 auto 20px' }} />
            <h4 style={{ margin: 0, marginBottom: '6px', fontSize: '16px', fontWeight: 700 }}>Add Product Photo</h4>
            <p style={{ margin: 0, marginBottom: '20px', fontSize: '13px', color: '#666' }}>
              Choose with variant photo slot to upload for <span style={{ fontWeight: 600, color: 'var(--pink-dark)' }}>{activeType} view</span>
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', border: '1px solid #e0e0e0', borderRadius: '12px', backgroundColor: '#fff', cursor: 'pointer', textAlign: 'left' }}
                onClick={() => cameraInputRef.current.click()}
              >
                <div style={{ background: '#f5f0ff', padding: '10px', borderRadius: '10px' }}>
                  <Camera size={22} color="#a855f7" weight="bold" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14px' }}>Take Photo</div>
                  <div style={{ fontSize: '12px', color: '#888' }}>Use phone camera</div>
                </div>
              </button>

              <button
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', border: '1px solid #e0e0e0', borderRadius: '12px', backgroundColor: '#fff', cursor: 'pointer', textAlign: 'left' }}
                onClick={() => galleryInputRef.current.click()}
              >
                <div style={{ background: '#e0f2fe', padding: '10px', borderRadius: '10px' }}>
                  <Files size={22} color="#0284c7" weight="bold" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14px' }}>Choose from Gallery</div>
                  <div style={{ fontSize: '12px', color: '#888' }}>Select existing images</div>
                </div>
              </button>

              <button
                style={{ width: '100%', padding: '14px', border: 'none', background: '#f5f5f5', borderRadius: '12px', marginTop: '8px', cursor: 'pointer', fontWeight: 600, color: '#444' }}
                onClick={() => setActiveType(null)}
              >
                Cancel
              </button>
            </div>
          </div>
          <style>{`
            @keyframes slideUp {
              from { transform: translateY(100%); }
              to { transform: translateY(0); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
