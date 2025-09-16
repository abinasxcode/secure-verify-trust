import React, { useState, useCallback } from 'react';
import { Upload, FileText, CheckCircle, XCircle, AlertTriangle, Loader } from 'lucide-react';

const UploadModule = () => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'processing' | 'valid' | 'invalid' | 'suspected'>('idle');
  const [extractedData, setExtractedData] = useState<any>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    setVerificationStatus('processing');
    
    // Simulate verification process
    setTimeout(() => {
      const mockData = {
        name: "John Doe",
        rollNumber: "CS2019001",
        certificateId: "CERT-2023-001",
        institution: "Tech University",
        degree: "Bachelor of Computer Science",
        marks: "85%",
        issueDate: "June 2023"
      };
      
      setExtractedData(mockData);
      // Random result for demo
      const results = ['valid', 'invalid', 'suspected'];
      setVerificationStatus(results[Math.floor(Math.random() * results.length)] as any);
    }, 3000);
  };

  const getStatusIcon = () => {
    switch (verificationStatus) {
      case 'processing':
        return <Loader className="w-8 h-8 text-blue-500 animate-spin" />;
      case 'valid':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'invalid':
        return <XCircle className="w-8 h-8 text-red-500" />;
      case 'suspected':
        return <AlertTriangle className="w-8 h-8 text-yellow-500" />;
      default:
        return <Upload className="w-8 h-8 text-gray-400" />;
    }
  };

  const getStatusMessage = () => {
    switch (verificationStatus) {
      case 'processing':
        return 'Processing certificate... Please wait';
      case 'valid':
        return 'Certificate is AUTHENTIC and verified';
      case 'invalid':
        return 'Certificate is INVALID or forged';
      case 'suspected':
        return 'Certificate requires manual review - Suspected forgery';
      default:
        return 'Upload a certificate to verify authenticity';
    }
  };

  const getStatusColor = () => {
    switch (verificationStatus) {
      case 'processing':
        return 'border-blue-300 bg-blue-50';
      case 'valid':
        return 'border-green-300 bg-green-50';
      case 'invalid':
        return 'border-red-300 bg-red-50';
      case 'suspected':
        return 'border-yellow-300 bg-yellow-50';
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Certificate Verification</h2>
        <p className="text-gray-600">Upload your certificate for instant authenticity validation</p>
      </div>

      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          dragActive ? 'border-blue-400 bg-blue-50' : getStatusColor()
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center space-y-4">
          {getStatusIcon()}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {getStatusMessage()}
            </h3>
            {verificationStatus === 'idle' && (
              <>
                <p className="text-gray-500 mb-4">
                  Drag and drop your certificate here, or click to browse
                </p>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
                  className="hidden"
                  id="fileInput"
                />
                <label
                  htmlFor="fileInput"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors inline-flex items-center space-x-2"
                >
                  <FileText className="w-5 h-5" />
                  <span>Choose File</span>
                </label>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Extracted Data Display */}
      {extractedData && (
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Extracted Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-600">Student Name</label>
                <p className="text-gray-800">{extractedData.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Roll Number</label>
                <p className="text-gray-800">{extractedData.rollNumber}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Certificate ID</label>
                <p className="text-gray-800">{extractedData.certificateId}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Institution</label>
                <p className="text-gray-800">{extractedData.institution}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-600">Degree</label>
                <p className="text-gray-800">{extractedData.degree}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Marks/Grade</label>
                <p className="text-gray-800">{extractedData.marks}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Issue Date</label>
                <p className="text-gray-800">{extractedData.issueDate}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reset Button */}
      {uploadedFile && (
        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setUploadedFile(null);
              setVerificationStatus('idle');
              setExtractedData(null);
            }}
            className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Verify Another Certificate
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadModule;