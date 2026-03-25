import { useState } from 'react';
import { ArrowRight, User, Hash, Mail, Phone, Shield, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface VerificationFormProps {
  onSubmit: (data: any) => void;
  user: any;
}

export function VerificationForm({ onSubmit, user }: VerificationFormProps) {
  const [formData, setFormData] = useState({
    hackerId: '',
    userNumber: '',
    email: user?.email || '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.hackerId.trim()) {
      newErrors.hackerId = 'Hacker ID is required';
    } else if (!/^H-\d{4}$/.test(formData.hackerId)) {
      newErrors.hackerId = 'Format: H-XXXX (e.g., H-1234)';
    }
    
    if (!formData.userNumber.trim()) {
      newErrors.userNumber = 'User number is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      onSubmit(formData);
    }
  };

  return (
    <div className="min-h-screen bg-[#05080f] flex items-center justify-center p-4">
      {/* Background */}
      <div className="fixed inset-0">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('/images/splash/splash-bg.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-[#05080f]" />
      </div>

      <div className="relative z-10 w-full max-w-lg">
        {/* Form Card */}
        <div className="glass-card-strong p-8 rounded-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-yellow-400" />
            </div>
            <h1 
              className="text-2xl font-bold text-white mb-2"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Identity Verification
            </h1>
            <p className="text-cyan-400/60">
              Complete your profile for admin review
            </p>
          </div>

          {/* Warning */}
          <div className="glass-card p-4 rounded-lg mb-6 border-yellow-500/30">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-cyan-300/80">
                <p className="font-semibold text-yellow-400 mb-1">Important Notice</p>
                <p>Your information will be reviewed by an admin before account verification. Please ensure all details are accurate.</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Hacker ID */}
            <div>
              <label className="block text-sm text-cyan-400/80 mb-2">
                Hacker ID <span className="text-yellow-400">*</span>
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-500/50" />
                <input
                  type="text"
                  value={formData.hackerId}
                  onChange={(e) => setFormData({ ...formData, hackerId: e.target.value.toUpperCase() })}
                  className="w-full cyber-input pl-10"
                  placeholder="H-XXXX"
                />
              </div>
              {errors.hackerId && (
                <p className="text-red-400 text-xs mt-1">{errors.hackerId}</p>
              )}
            </div>

            {/* User Number */}
            <div>
              <label className="block text-sm text-cyan-400/80 mb-2">
                User Number <span className="text-yellow-400">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-500/50" />
                <input
                  type="text"
                  value={formData.userNumber}
                  onChange={(e) => setFormData({ ...formData, userNumber: e.target.value })}
                  className="w-full cyber-input pl-10"
                  placeholder="Enter your user number"
                />
              </div>
              {errors.userNumber && (
                <p className="text-red-400 text-xs mt-1">{errors.userNumber}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-cyan-400/80 mb-2">
                Working Email <span className="text-yellow-400">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-500/50" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full cyber-input pl-10"
                  placeholder="your@email.com"
                />
              </div>
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm text-cyan-400/80 mb-2">
                WhatsApp Number <span className="text-yellow-400">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-500/50" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full cyber-input pl-10"
                  placeholder="+1234567890"
                />
              </div>
              {errors.phone && (
                <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Info Box */}
            <div className="glass-card p-4 rounded-lg">
              <div className="flex items-center gap-3">
                <img src="/images/logos/whatsapp-tech.jpg" alt="WhatsApp" className="w-8 h-8 rounded" />
                <div className="text-sm">
                  <p className="text-cyan-400 font-semibold">WhatsApp Connected</p>
                  <p className="text-cyan-400/60">You'll receive updates via WhatsApp</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit"
              disabled={isSubmitting}
              className="w-full glow-button text-cyan-100 py-6 text-lg font-semibold disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                  Submitting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Continue
                  <ArrowRight className="w-5 h-5" />
                </span>
              )}
            </Button>
          </form>

          {/* Note */}
          <p className="text-center mt-6 text-xs text-cyan-400/40">
            By submitting, you agree that your information will be reviewed by BON TECH administrators.
          </p>
        </div>
      </div>
    </div>
  );
}
