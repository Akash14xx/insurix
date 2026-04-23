import React, { useState } from 'react';
import GlassCard from '../components/UI/GlassCard';
import GlowButton from '../components/UI/GlowButton';
import InputField from '../components/UI/InputField';
import { Upload, FileText, X, Calendar, Building, DollarSign, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

const SubmitClaim = () => {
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
      const isValidSize = file.size <= 10 * 1024 * 1024; // 10MB
      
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

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    const requiredFields = ['policyNumber', 'hospitalName', 'treatmentDate', 'diagnosis', 'claimAmount'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    if (documents.length === 0) {
      toast.error('Please upload at least one supporting document');
      return;
    }
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Claim submitted successfully! Your claim is being processed.');
      setLoading(false);
      // Reset form
      setFormData({
        policyNumber: '',
        hospitalName: '',
        treatmentDate: '',
        diagnosis: '',
        claimAmount: '',
        description: '',
      });
      setDocuments([]);
    }, 2000);
  };

  return (
    <div className="relative z-10 min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-4">Submit New Claim</h1>
          <p className="text-gray-400">Fill in your claim details and upload supporting documents</p>
        </div>

        <form onSubmit={handleSubmit} className="animate-slide-up">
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
          </GlassCard>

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
                <div className="p-4 rounded-full bg-neon/10">
                  <Upload className="w-12 h-12 text-neon" />
                </div>
                <div>
                  <p className="text-neon font-semibold text-lg">Click to upload</p>
                  <p className="text-gray-400 text-sm mt-1">PDF, JPG, PNG (max 10MB each)</p>
                </div>
              </label>
            </div>

            {documents.length > 0 && (
              <div className="mt-6">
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
          </GlassCard>

          <div className="flex gap-4 justify-end">
            <GlowButton variant="outline" type="button" onClick={() => {
              setFormData({
                policyNumber: '',
                hospitalName: '',
                treatmentDate: '',
                diagnosis: '',
                claimAmount: '',
                description: '',
              });
              setDocuments([]);
              toast.success('Form cleared');
            }}>
              Clear Form
            </GlowButton>
            <GlowButton variant="primary" type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Claim'}
            </GlowButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmitClaim;