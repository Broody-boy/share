import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { BaseNode, NodeField, Position } from './base';
import { useStore } from '../store';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '');
  const [nodeWidth, setNodeWidth] = useState(220);
  const editorRef = useRef(null);
  const measureRef = useRef(null);
  const editorContainerRef = useRef(null);

  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownRect, setDropdownRect] = useState({ top: 0, left: 0 });
  const [filterText, setFilterText] = useState('');
  const [highlightIdx, setHighlightIdx] = useState(0);

  const nodes = useStore((s) => s.nodes);
  const addEdge = useStore((s) => s.addEdge);

  const inputNodes = nodes.filter((n) => n.type === 'customInput');

  const filteredNodes = filterText
    ? inputNodes.filter((n) => {
        const name = n.data?.inputName || n.id.replace('customInput-', 'input_');
        return name.toLowerCase().includes(filterText.toLowerCase());
      })
    : inputNodes;

  const getNodeName = useCallback(
    (node) => node.data?.inputName || node.id.replace('customInput-', 'input_'),
    []
  );

  useEffect(() => {
    if (editorRef.current && measureRef.current) {
      if (editorRef.current.childNodes.length === 0) {
        editorRef.current.appendChild(document.createTextNode(''));
      }

      editorRef.current.style.height = 'auto';
      editorRef.current.style.height = `${editorRef.current.scrollHeight}px`;

      const text = editorRef.current.textContent || '';
      const lines = text.split('\n');
      const longestLine = lines.reduce((longest, current) =>
        current.length > longest.length ? current : longest, ''
      );

      measureRef.current.textContent = longestLine || 'A';
      const textWidth = measureRef.current.offsetWidth;

      const minWidth = 220;
      const maxWidth = 600;
      const padding = 40;

      const calculatedWidth = Math.min(maxWidth, Math.max(minWidth, textWidth + padding));
      setNodeWidth(calculatedWidth);

      if (textWidth + padding > maxWidth) {
        editorRef.current.style.overflowX = 'auto';
      } else {
        editorRef.current.style.overflowX = 'hidden';
      }
    }
  }, [currText]);

  useEffect(() => {
    if (editorRef.current && editorRef.current.childNodes.length === 0) {
      editorRef.current.appendChild(document.createTextNode(''));
    }
  }, []);

  const getTextContent = (el) => {
    let text = '';
    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        text += node.textContent;
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.classList.contains('text-chip')) {
          text += '[' + (node.dataset.chipText || node.textContent) + ']';
        } else {
          node.childNodes.forEach(walk);
        }
      }
    };
    el.childNodes.forEach(walk);
    return text;
  };

  const handleInput = (e) => {
    const el = e.currentTarget;
    const text = getTextContent(el);
    setCurrText(text);

    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    const range = sel.getRangeAt(0);

    let textNode = range.startContainer;
    let offsetInNode = range.startOffset;

    if (textNode.nodeType !== Node.TEXT_NODE) return;

    const beforeCaret = textNode.textContent.substring(0, offsetInNode);
    const match = beforeCaret.match(/\{\{([^\}]*)$/);

    if (match) {
      setFilterText(match[1]);
      setShowDropdown(true);
      setHighlightIdx(0);

      requestAnimationFrame(() => {
        const caretRect = range.getBoundingClientRect();
        const editorRect = editorRef.current.getBoundingClientRect();
        setDropdownRect({
          top: editorRect.top + caretRect.bottom - editorRect.top + window.scrollY + 4,
          left: editorRect.left + caretRect.left - editorRect.left + window.scrollX,
        });
      });
      return;
    }

    setShowDropdown(false);
    setFilterText('');
  };

  const insertChip = useCallback(
    (inputNode) => {
      const el = editorRef.current;
      if (!el) return;

      const name = getNodeName(inputNode);

      const sel = window.getSelection();
      if (!sel.rangeCount) return;
      const range = sel.getRangeAt(0);

      let textNode = range.startContainer;
      let offsetInNode = range.startOffset;

      if (textNode.nodeType !== Node.TEXT_NODE) {
        const newTextNode = document.createTextNode('');
        if (range.startContainer === el) {
          el.appendChild(newTextNode);
        } else {
          el.insertBefore(newTextNode, range.startContainer.nextSibling);
        }
        textNode = newTextNode;
        offsetInNode = 0;
      }

      const text = textNode.textContent;
      const beforeCursor = text.substring(0, offsetInNode);
      const match = beforeCursor.match(/\{\{[^\}]*$/);

      if (match) {
        const triggerStart = offsetInNode - match[0].length;
        const beforeTrigger = text.substring(0, triggerStart);
        const afterTrigger = text.substring(offsetInNode);

        textNode.textContent = beforeTrigger;

        const chipSpan = document.createElement('span');
        chipSpan.className = 'text-chip';
        chipSpan.contentEditable = 'false';
        chipSpan.dataset.chipNodeId = inputNode.id;
        chipSpan.dataset.chipText = name;
        chipSpan.textContent = name;

        textNode.parentNode.insertBefore(chipSpan, textNode.nextSibling);

        if (afterTrigger) {
          const afterNode = document.createTextNode(afterTrigger);
          chipSpan.parentNode.insertBefore(afterNode, chipSpan.nextSibling);
          const newRange = document.createRange();
          newRange.setStart(afterNode, 0);
          newRange.collapse(true);
          sel.removeAllRanges();
          sel.addRange(newRange);
        } else {
          const newRange = document.createRange();
          newRange.setStartAfter(chipSpan);
          newRange.collapse(true);
          sel.removeAllRanges();
          sel.addRange(newRange);
        }

        setCurrText(getTextContent(el));
      }

      setShowDropdown(false);
      setFilterText('');

      const sourceHandleId = `${inputNode.id}-value`;
      const targetHandleId = `${id}-input`;
      addEdge({
        source: inputNode.id,
        sourceHandle: sourceHandleId,
        target: id,
        targetHandle: targetHandleId,
      });

      el.focus();
    },
    [id, addEdge, getNodeName]
  );

  const handleKeyDown = (e) => {
    if (showDropdown && filteredNodes.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        setHighlightIdx((prev) => (prev + 1) % filteredNodes.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        setHighlightIdx((prev) => (prev - 1 + filteredNodes.length) % filteredNodes.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        insertChip(filteredNodes[highlightIdx]);
      } else if (e.key === 'Escape') {
        e.stopPropagation();
        setShowDropdown(false);
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    document.execCommand('insertText', false, text);
  };

  const dropdown = showDropdown && filteredNodes.length > 0 ? (
    <div
      className="text-node-dropdown"
      style={{
        top: `${dropdownRect.top}px`,
        left: `${dropdownRect.left}px`,
      }}
    >
      {filteredNodes.map((node, idx) => {
        const name = getNodeName(node);
        return (
          <div
            key={node.id}
            className={`text-node-dropdown-item ${idx === highlightIdx ? 'highlighted' : ''}`}
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              insertChip(node);
            }}
            onMouseEnter={() => setHighlightIdx(idx)}
          >
            {name}
          </div>
        );
      })}
    </div>
  ) : null;

  return (
    <BaseNode
      id={id}
      title="Text"
      badge="Template"
      accent="text"
      handles={[
        { type: 'target', position: Position.Left, handleId: 'input' },
        { type: 'source', position: Position.Right, handleId: 'output' },
      ]}
      style={{ width: `${nodeWidth}px` }}
    >
      <NodeField label="Text">
        <div ref={editorContainerRef} style={{ position: 'relative' }}>
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            className="text-editor"
            style={{
              minHeight: '38px',
              overflowY: 'hidden',
              fontFamily: 'inherit',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          />
        </div>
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
        {createPortal(dropdown, document.body)}
      </NodeField>
    </BaseNode>
  );
};
