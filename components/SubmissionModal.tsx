import React, { useState } from 'react';
import { X, Upload, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Bounty } from '../types';
import { checkPhotoMatch } from '../services/geminiService';

interface SubmissionModalProps {
  bounty: Bounty;
  onClose: () => void;
  onSubmitSuccess: () => void;
}

const SubmissionModal: React.FC<SubmissionModalProps> = ({ bounty, onClose, onSubmitSuccess }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [matchResult, setMatchResult] = useState<{ score: number; reasoning: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setSelectedImage(base64);
        setMatchResult(null); // Reset previous analysis
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    const result = await checkPhotoMatch(bounty.referenceImage, selectedImage);
    setMatchResult(result);
    setIsAnalyzing(false);
  };

  const handleFinalSubmit = () => {
    // In a real app, this would POST to backend
    onSubmitSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold text-gray-800">提交线索照片</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto no-scrollbar">
          {!selectedImage ? (
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors">
              <Upload className="w-12 h-12 text-indigo-400 mb-3" />
              <p className="text-gray-600 font-medium mb-1">上传你拍到的照片</p>
              <p className="text-sm text-gray-400 mb-4">支持 JPG, PNG (最大 5MB)</p>
              <label className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full cursor-pointer transition-colors font-medium">
                选择文件
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-2 uppercase">目标人物 (参考)</p>
                  <img src={bounty.referenceImage} className="w-full h-32 object-cover rounded-lg border" alt="Ref" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-2 uppercase">你的照片</p>
                  <img src={selectedImage} className="w-full h-32 object-cover rounded-lg border" alt="Upload" />
                </div>
              </div>

              {!matchResult ? (
                <div className="text-center">
                  <button 
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                  >
                    {isAnalyzing ? (
                      <><Loader2 className="w-5 h-5 animate-spin" /> AI 比对中...</>
                    ) : (
                      <><CheckCircle className="w-5 h-5" /> 开始 AI 验证</>
                    )}
                  </button>
                  <p className="text-xs text-gray-400 mt-2">MomentHunter AI 将协助判断目标是否在照片中</p>
                </div>
              ) : (
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">AI 匹配度分析</span>
                    <span className={`text-lg font-bold ${matchResult.score > 70 ? 'text-green-600' : matchResult.score > 40 ? 'text-yellow-600' : 'text-red-500'}`}>
                      {matchResult.score}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                    <div 
                      className={`h-2 rounded-full transition-all duration-1000 ${matchResult.score > 70 ? 'bg-green-500' : 'bg-yellow-500'}`} 
                      style={{ width: `${matchResult.score}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 italic bg-white p-3 rounded border border-gray-100">
                    "{matchResult.reasoning}"
                  </p>
                  
                  {matchResult.score > 50 ? (
                     <button 
                     onClick={handleFinalSubmit}
                     className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold shadow-md"
                   >
                     确认提交照片
                   </button>
                  ) : (
                    <div className="mt-4 flex items-center justify-center gap-2 text-red-500 text-sm font-medium">
                      <AlertCircle className="w-4 h-4" />
                      匹配度过低，建议重新检查照片
                      <button onClick={() => setMatchResult(null)} className="underline ml-2">重试</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubmissionModal;