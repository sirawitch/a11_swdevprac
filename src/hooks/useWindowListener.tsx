"use client";

import { useEffect } from "react";

export default function useWindowListener(
  eventType: string,
  listener: EventListener
) {
  useEffect(() => {
    // เพิ่ม event listener เมื่อ component ถูก render ครั้งแรก
    window.addEventListener(eventType, listener);

    // clean up function เพื่อลบ event listener เมื่อ component ถูก unmount
    return () => {
      window.removeEventListener(eventType, listener);
    };
  }, [eventType, listener]); // dependency array
}
