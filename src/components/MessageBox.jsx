import React from 'react';

const MessageBox = ({ message, onClose, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="message-box bg-white p-6 rounded-xl shadow-2xl text-center w-80">
        <p className="text-lg font-semibold text-gray-700">{message}</p>
        <button 
          onClick={onClose} 
          className="mt-4 px-6 py-2 bg-primary text-white rounded-md hover:bg-indigo-600 transition-colors"
        >
          OK
        </button>
      </div>
    </div>
  );
};

export default MessageBox;