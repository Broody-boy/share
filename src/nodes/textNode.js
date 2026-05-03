import { useState, useRef, useEffect } from 'react';
import { BaseNode, NodeField, Position } from './base';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [nodeWidth, setNodeWidth] = useState(220);
  const textareaRef = useRef(null);
  const measureRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current && measureRef.current) {
      // Reset height to auto to get the correct scrollHeight
      textareaRef.current.style.height = 'auto';
      // Set height to scrollHeight to fit content (grows vertically with line breaks)
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      
      // Calculate width based on the longest line
      const lines = currText.split('\n');
      const longestLine = lines.reduce((longest, current) => 
        current.length > longest.length ? current : longest, ''
      );
      
      // Use a hidden span to measure text width
      measureRef.current.textContent = longestLine || 'A'; // Fallback to 'A' if empty
      const textWidth = measureRef.current.offsetWidth;
      
      const minWidth = 220;
      const maxWidth = 600;
      const padding = 40; // Account for padding and borders
      
      // Calculate width based on longest line
      const calculatedWidth = Math.min(maxWidth, Math.max(minWidth, textWidth + padding));
      setNodeWidth(calculatedWidth);
      
      // Enable horizontal scrollbar if content exceeds max width
      if (textWidth + padding > maxWidth) {
        textareaRef.current.style.overflowX = 'auto';
      } else {
        textareaRef.current.style.overflowX = 'hidden';
      }
    }
  }, [currText]);

  return (
    <BaseNode
      id={id}
      title="Text"
      badge="Template"
      accent="text"
      handles={[
        { type: 'source', position: Position.Right, handleId: 'output' },
      ]}
      style={{ width: `${nodeWidth}px` }}
    >
      <NodeField label="Text">
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          style={{
            minHeight: '38px',
            resize: 'none',
            overflowY: 'hidden',
            fontFamily: 'inherit',
            whiteSpace: 'pre',
          }}
        />
        {/* Hidden span for measuring text width */}
        <span
          ref={measureRef}
          style={{
            position: 'absolute',
            visibility: 'hidden',
            whiteSpace: 'pre',
            fontSize: '14px',
            fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
            padding: '7px 9px',
          }}
        />
      </NodeField>
    </BaseNode>
  );
};
