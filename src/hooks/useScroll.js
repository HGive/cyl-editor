// hooks/useScroll.ts
import { useCallback, useState, useRef } from "react";

const useScroll = (direction = "h") => {
  const isDragging = useRef(false);
  const startCoord = useRef(0);
  const scrollStart = useRef(0);
  const [cursor, setCursor] = useState("grab");

  const ref = useCallback((node) => {
    if (!node) return;
    const el = node;
    const isHorizontal = direction === "h";

    const handleWheel = (e) => {
      if (isHorizontal && e.deltaY !== 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      } else if (!isHorizontal && e.deltaX !== 0) {
        e.preventDefault();
        el.scrollTop += e.deltaX;
      }
    };

    const handleMouseDown = (e) => {
      isDragging.current = true;
      setCursor("grabbing");
      startCoord.current = isHorizontal
        ? e.pageX - el.offsetLeft
        : e.pageY - el.offsetTop;
      scrollStart.current = isHorizontal ? el.scrollLeft : el.scrollTop;
    };

    const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      const coord = isHorizontal
        ? e.pageX - el.offsetLeft
        : e.pageY - el.offsetTop;
      const walk = coord - startCoord.current;
      if (isHorizontal) {
        el.scrollLeft = scrollStart.current - walk;
      } else {
        el.scrollTop = scrollStart.current - walk;
      }
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      setCursor("grab");
    };

    const handleTouchStart = (e) => {
      isDragging.current = true;
      setCursor("grabbing");
      startCoord.current = isHorizontal
        ? e.touches[0].pageX - el.offsetLeft
        : e.touches[0].pageY - el.offsetTop;
      scrollStart.current = isHorizontal ? el.scrollLeft : el.scrollTop;
    };

    const handleTouchMove = (e) => {
      if (!isDragging.current) return;
      const coord = isHorizontal
        ? e.touches[0].pageX - el.offsetLeft
        : e.touches[0].pageY - el.offsetTop;
      const walk = coord - startCoord.current;
      if (isHorizontal) {
        el.scrollLeft = scrollStart.current - walk;
      } else {
        el.scrollTop = scrollStart.current - walk;
      }
    };

    const handleTouchEnd = () => {
      isDragging.current = false;
      setCursor("grab");
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    el.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    el.addEventListener("touchstart", handleTouchStart);
    el.addEventListener("touchmove", handleTouchMove);
    el.addEventListener("touchend", handleTouchEnd);

    return () => {
      el.removeEventListener("wheel", handleWheel);
      el.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
      el.removeEventListener("touchend", handleTouchEnd);
    };
  }, [direction]);

  return { ref, cursor };
};

export default useScroll;
