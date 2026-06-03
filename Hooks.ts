import {TypedUseSelectorHook,useDispatch,useSelector} from 'react-redux';
import { RootState,AppDispatch} from './storage';

export const UseAppDispatch =() => useDispatch<AppDispatch>()
export const UseAppSelector: TypedUseSelectorHook<RootState> = useSelector;