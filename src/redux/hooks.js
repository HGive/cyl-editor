import { useDispatch, useSelector } from 'react-redux';

// JavaScript에서는 타입 import 제거
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;