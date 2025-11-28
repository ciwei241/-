import React, { useState } from 'react';
import { Camera, Sparkles, MapPin, Loader2 } from 'lucide-react';
import { Bounty, BountyType, User } from '../types';
import { analyzeReferencePhoto } from '../services/geminiService';

interface CreateBountyProps {
  currentUser: User;
  onCreate: (bounty: Bounty) => void;
  onCancel: () => void;
}

const CreateBounty: React.FC<CreateBountyProps> = ({ currentUser, onCreate, onCancel }) => {
  const [step, setStep] = useState(1);
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const [formData, setFormData] = useState({
    location: '',
    date: '',
    description: '',
    rewardType: BountyType.NONE as BountyType,
    rewardValue: ''
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setImage(base64);
        
        // Auto-analyze with AI
        setIsAnalyzing(true);
        const description = await analyzeReferencePhoto(base64);
        setFormData(prev => ({ ...prev, description }));
        setIsAnalyzing(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) return;

    const newBounty: Bounty = {
      id: Date.now().toString(),
      userId: currentUser.id,
      user: currentUser,
      referenceImage: image,
      location: formData.location,
      date: formData.date,
      description: formData.description,
      rewardType: formData.rewardType,
      rewardValue: formData.rewardValue,
      status: 'OPEN',
      createdAt: Date.now()
    };
    onCreate(newBounty);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden my-8 border border-gray-100">
      <div className="bg-indigo-600 px-6 py-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <Camera className="mr-2" /> 发布寻人悬赏
        </h2>
        <p className="text-indigo-100 text-sm mt-1">上传你的自拍，让大家帮你找回遗失的瞬间</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Image Section */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">1. 上传参考自拍 (必须)</label>
          <div className="flex items-start gap-4">
            <div className="relative w-32 h-32 bg-gray-100 rounded-lg overflow-hidden border-2 border-dashed border-gray-300 flex-shrink-0">
              {image ? (
                <img src={image} alt="Ref" className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <Camera className="w-8 h-8" />
                </div>
              )}
              <input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                accept="image/*"
                onChange={handleImageUpload}
                required
              />
            </div>
            <div className="flex-grow text-sm text-gray-500 pt-2">
              <p>请上传一张清晰的正面照片。</p>
              <p className="mt-1 flex items-center text-indigo-600">
                <Sparkles className="w-4 h-4 mr-1" />
                AI 将自动分析你的外貌特征以生成描述。
              </p>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">大概地点</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="例如：上海迪士尼, 外滩..." 
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">日期</label>
            <input 
              type="date" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex justify-between">
            <span>外貌描述 & 情境</span>
            {isAnalyzing && <span className="text-indigo-600 flex items-center text-xs"><Loader2 className="w-3 h-3 animate-spin mr-1"/> AI 生成中...</span>}
          </label>
          <textarea 
            rows={3}
            placeholder="AI 会自动填写，你也可以补充。例如：穿着蓝色羽绒服，在旋转木马附近..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
            required
          />
        </div>

        {/* Reward Section */}
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">悬赏类型</label>
          <div className="flex gap-4 mb-3">
            {[
              { type: BountyType.NONE, label: '无偿/感谢' },
              { type: BountyType.EXCHANGE, label: '照片互换' },
              { type: BountyType.CASH, label: '现金红包' },
            ].map(opt => (
              <label key={opt.type} className="flex items-center cursor-pointer">
                <input 
                  type="radio" 
                  name="rewardType"
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                  checked={formData.rewardType === opt.type}
                  onChange={() => setFormData({...formData, rewardType: opt.type})}
                />
                <span className="ml-2 text-sm text-gray-700">{opt.label}</span>
              </label>
            ))}
          </div>
          {formData.rewardType !== BountyType.NONE && (
             <input 
             type="text" 
             placeholder={formData.rewardType === BountyType.CASH ? "输入金额 (如 ¥50)" : "描述交换条件"} 
             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
             value={formData.rewardValue}
             onChange={e => setFormData({...formData, rewardValue: e.target.value})}
             required
           />
          )}
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button 
            type="button" 
            onClick={onCancel}
            className="px-6 py-2 rounded-lg text-gray-600 font-medium hover:bg-gray-100 transition-colors"
          >
            取消
          </button>
          <button 
            type="submit" 
            disabled={!image}
            className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            发布悬赏
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBounty;