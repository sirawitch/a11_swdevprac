// src/redux/hooks.ts
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// ใช้ Typed versions ของ useDispatch และ useSelector ตลอดทั้งแอปพลิเคชัน
// เพื่อให้มั่นใจว่าการเลือก State และการเรียก Dispatch มีความปลอดภัยทาง Type
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;