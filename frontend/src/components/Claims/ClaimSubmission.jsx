import React, { useState } from 'react';
import GlassCard from '../UI/GlassCard';
import GlowButton from '../UI/GlowButton';
import InputField from '../UI/InputField';
import { Upload, FileText, X, Calendar, Building, DollarSign, Activity, Send, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const ClaimSubmission = () => {
  const [formData, setFormData] = useState({
    policyNumber: '',
    hospitalName: '',
    treatmentDate: '',
    diagnosis: '',
    claimAmount: '',
    description: '',
  });
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      const isValidType = validTypes.includes(file.type);
      const isValidSize = file.size <= 10 * 1024 * 1024;
      
      if (!isValidType) {
        toast.error(`${file.name}: Invalid file type. Only PDF, JPG, PNG allowed.`);
        return false;
      }
      if (!isValidSize) {
        toast.error(`${file.name}: File size exceeds 10MB limit.`);
        return false;
      }
      return true;
    });
    
    setDocuments([...documents, ...validFiles]);
    if (validFiles.length > 0) {
      toast.success(`${validFiles.length} file(s) added successfully`);
    }
  };

  const removeDocument = (index) => {
    setDocuments(documents.filter((_, i) => i !== index));
    toast.success('File removed');
  };

  const nextStep = () => {
    const requiredFields = ['policyNumber', 'hospitalName', 'treatmentDate', 'diagnosis', 'claimAmount'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      toast.error('Please fill in all required fields before proceeding');
      return;
    }
    setCurrentStep(2);
  };

  const prevStep = () => {
    setCurrentStep(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (documents.length === 0) {
      toast.error('Please upload at least one supporting document');
      return;
    }
    
    setLoading(true);
    
    setTimeout(() => {
      toast.success('Claim submitted successfully! Your claim is being processed.');
      setLoading(false);
      setFormData({
        policyNumber: '',
        hospitalName: '',
        treatmentDate: '',
        diagnosis: '',
        claimAmount: '',
        description: '',
      });
      setDocuments([]);
      setCurrentStep(1);
    }, 2000);
  };

  const saveDraft = () => {
    localStorage.setItem('claimDraft', JSON.stringify({ formData, documents }));
    toast.success('Claim draft saved successfully!');
  };

  return (
    <div className="relative z-10">
      {/* Progress Steps */}
      <div className="mb-8 flex justify-center">
        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-neon' : 'text-gray-500'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-neon/20 border border-neon' : 'bg-white/10'}`}>
              1
            </div>
            <span>Claim Details</span>
          </div>
          <div className="w-12 h-px bg-white/20" />
          <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-neon' : 'text-gray-500'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-neon/20 border border-neon' : 'bg-white/10'}`}>
              2
            </div>
            <span>Documents</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="animate-fade-in">
        {currentStep === 1 && (
          <GlassCard className="mb-6">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <FileText className="text-neon" />
              Claim Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <InputField
                label="Policy Number"
                name="policyNumber"
                value={formData.policyNumber}
                onChange={handleInputChange}
                placeholder="Enter your policy number"
                required
              />
              <InputField
                label="Hospital Name"
                name="hospitalName"
                value={formData.hospitalName}
                onChange={handleInputChange}
                placeholder="Enter hospital name"
                required
                icon={<Building className="w-4 h-4" />}
              />
              <InputField
                label="Treatment Date"
                name="treatmentDate"
                type="date"
                value={formData.treatmentDate}
                onChange={handleInputChange}
                required
                icon={<Calendar className="w-4 h-4" />}
              />
              <InputField
                label="Claim Amount ($)"
                name="claimAmount"
                type="number"
                value={formData.claimAmount}
                onChange={handleInputChange}
                placeholder="Enter claim amount"
                required
                icon={<DollarSign className="w-4 h-4" />}
              />
              <div className="md:col-span-2">
                <InputField
                  label="Diagnosis"
                  name="diagnosis"
                  value={formData.diagnosis}
                  onChange={handleInputChange}
                  placeholder="Enter diagnosis details"
                  required
                  icon={<Activity className="w-4 h-4" />}
                />
              </div>
              <div className="md:col-span-2">
                <InputField
                  label="Additional Description"
                  name="description"
                  type="textarea"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Any additional information about your claim"
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <GlowButton type="button" onClick={nextStep} variant="primary">
                Next: Upload Documents →
              </GlowButton>
            </div>
          </GlassCard>
        )}

        {currentStep === 2 && (
          <GlassCard className="mb-6">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Upload className="text-neon" />
              Supporting Documents
            </h2>
            
            <div className="border-2 border-dashed border-neon/30 rounded-xl p-8 text-center hover:border-neon/60 transition-all hover:bg-white/5">
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
                accept=".pdf,.jpg,.jpeg,.png"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center gap-3"
              >
                <div className="p-4 rounded-full bg-neon/10 animate-pulse">
                  <Upload className="w-12 h-12 text-neon" />
                </div>
                <div>
                  <p className="text-neon font-semibold text-lg">Click to upload</p>
                  <p className="text-gray-400 text-sm mt-1">PDF, JPG, PNG (max 10MB each)</p>
                </div>
              </label>
            </div>

            {documents.length > 0 && (
              <div className="mt-6 animate-fade-in">
                <h3 className="text-lg font-semibold mb-3">Uploaded Files ({documents.length})</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {documents.map((doc, index) => (
                    <div
                      key={index}
                      className="glass-effect p-3 flex justify-between items-center hover:bg-white/10 transition"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <FileText className="w-4 h-4 text-neon" />
                        <span className="text-sm truncate">{doc.name}</span>
                        <span className="text-xs text-gray-500">
                          {(doc.size / 1024 / 1024).toFixed(2)} MB
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeDocument(index)}
                        className="text-red-400 hover:text-red-300 transition p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4 justify-between mt-6">
              <GlowButton type="button" onClick={prevStep} variant="outline">
                ← Back
              </GlowButton>
              <div className="flex gap-3">
                <GlowButton type="button" onClick={saveDraft} variant="secondary">
                  <Save className="w-4 h-4 mr-2" />
                  Save Draft
                </GlowButton>
                <GlowButton type="submit" variant="primary" disabled={loading}>
                  <Send className="w-4 h-4 mr-2" />
                  {loading ? 'Submitting...' : 'Submit Claim'}
                </GlowButton>
              </div>
            </div>
          </GlassCard>
        )}
      </form>
    </div>
  );
};

export default ClaimSubmission;