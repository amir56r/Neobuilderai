
import React, { useEffect, useRef } from 'react';

interface CanvasProps {
  html: string;
  device: 'desktop' | 'tablet' | 'mobile';
}

export const Canvas: React.FC<CanvasProps> = ({ html, device }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1">
              <script src="https://cdn.tailwindcss.com"></script>
              <style>
                body { margin: 0; padding: 0; min-height: 100vh; background: #fff; }
                ::-webkit-scrollbar { width: 6px; }
                ::-webkit-scrollbar-track { background: #f1f1f1; }
                ::-webkit-scrollbar-thumb { background: #888; border-radius: 10px; }
                ::-webkit-scrollbar-thumb:hover { background: #555; }
              </style>
            </head>
            <body>
              ${html || '<div class="h-screen flex items-center justify-center text-gray-400 font-medium font-sans">Your design will appear here</div>'}
            </body>
          </html>
        `);
        doc.close();
      }
    }
  }, [html]);

  const widthMap = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px'
  };

  return (
    <div className="flex-1 bg-slate-100 flex items-center justify-center overflow-hidden relative">
      <div 
        className="h-full transition-all duration-300 shadow-2xl bg-white overflow-hidden"
        style={{ width: widthMap[device] }}
      >
        <iframe
          ref={iframeRef}
          className="w-full h-full border-none"
          title="Preview"
        />
      </div>
    </div>
  );
};
