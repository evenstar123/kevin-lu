import React from 'react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  isLoading: boolean;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, title, content, isLoading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-[#111] border border-white/10 rounded-2xl shadow-2xl shadow-purple-900/20 overflow-hidden animate-fade-in-up">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/10 bg-white/5">
          <h3 className="text-xl font-mono font-bold text-white flex items-center gap-2">
            <span className="text-purple-400">✨</span> 
            AI Analysis: {title}
          </h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors font-mono text-xl"
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="p-6 min-h-[200px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-40 space-y-4">
              <div className="w-10 h-10 border-4 border-white/20 border-t-purple-500 rounded-full animate-spin" />
              <p className="font-mono text-sm text-purple-400 animate-pulse">Querying Neural Network...</p>
            </div>
          ) : (
            <div 
              className="prose prose-invert prose-p:text-gray-300 prose-headings:font-mono max-w-none"
              dangerouslySetInnerHTML={{ __html: content }} 
            />
          )}
        </div>
        
        {/* Footer decoration */}
        <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500" />
      </div>
    </div>
  );
};

export default ProjectModal;