import { useEffect, useRef, useState } from "react";

const useResizablePanel = (initialWidth = 42) => {
  const [leftWidth, setLeftWidth] = useState(initialWidth);

  const isDraggingRef = useRef(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDraggingRef.current || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const percentage = ((e.clientX - rect.left) / rect.width) * 100;

      if (percentage >= 28 && percentage <= 65) {
        setLeftWidth(percentage);
      }
    };

    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        document.body.style.cursor = "default";
        document.body.style.userSelect = "auto";
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);

      document.body.style.cursor = "default";
      document.body.style.userSelect = "auto";
    };
  }, []);

  const startDragging = () => {
    isDraggingRef.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };

  return {
    leftWidth,
    containerRef,
    startDragging,
  };
};

export default useResizablePanel;