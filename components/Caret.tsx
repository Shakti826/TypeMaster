
import React, { useState, useLayoutEffect, useRef } from 'react';

interface CaretProps {
  userInput: string;
  words: string;
}

const Caret: React.FC<CaretProps> = ({ userInput, words }) => {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const caretRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const currentCharlIndex = userInput.length;
    const charElement = document.getElementById(`char-${currentCharlIndex}`);
    const fallbackCharElement = document.getElementById(`char-${currentCharlIndex - 1}`);

    if (charElement) {
      const rect = charElement.getBoundingClientRect();
      // Need to handle potential null parent if DOM isn't ready, though unlikely in LayoutEffect
      const parent = charElement.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        // Add scrollTop to offset the scrolling of the container
        setPosition({ 
            top: rect.top - parentRect.top + parent.scrollTop, 
            left: rect.left - parentRect.left 
        });
      }
    } else if (fallbackCharElement) {
      const rect = fallbackCharElement.getBoundingClientRect();
      const parent = fallbackCharElement.parentElement;
      if (parent) {
         const parentRect = parent.getBoundingClientRect();
         setPosition({ 
             top: rect.top - parentRect.top + parent.scrollTop, 
             left: rect.right - parentRect.left 
         });
      }
    }
  }, [userInput, words]);
  
  useLayoutEffect(() => {
    if (caretRef.current && caretRef.current.parentElement) {
        const parent = caretRef.current.parentElement;
        const caretTop = position.top;
        const parentScrollTop = parent.scrollTop;
        const parentHeight = parent.clientHeight;
        const lineHeight = 40; // Approximate line height for text-3xl

        // Simple logic: if caret is below view, scroll down. If above, scroll up.
        // Note: position.top includes scrollTop, so we need to compare appropriately
        // Actually, offsetTop relative to parent content is what we have in `position.top` roughly
        
        if (caretTop < parentScrollTop) {
             // Caret is above visible area
             parent.scrollTop = caretTop;
        } 
        else if (caretTop > parentScrollTop + parentHeight - lineHeight) {
             // Caret is below visible area
             parent.scrollTop = caretTop - parentHeight + lineHeight + 10;
        }
    }
  }, [position]);

  return (
    <span
      ref={caretRef}
      style={{
        position: 'absolute',
        top: `${position.top}px`,
        left: `${position.left}px`,
        transition: 'left 0.08s ease-out, top 0.08s ease-out'
      }}
      className="pointer-events-none"
      aria-hidden="true"
    >
      <span className="block w-[2px] h-8 bg-yellow-400 animate-pulse shadow-[0_0_5px_rgba(250,204,21,0.8)]"></span>
    </span>
  );
};

export default Caret;
