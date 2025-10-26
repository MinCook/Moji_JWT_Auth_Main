import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Hook này thay thế useDispatch
export const useAppDispatch: () => AppDispatch = useDispatch;

// Hook này thay thế useSelector
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;