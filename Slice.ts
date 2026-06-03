import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import { RootState } from './storage';

export interface Note {
    title: string;
    description: string;
}


const initialState:Array<Note> = [];


export const noteSlice = createSlice({
    name: 'notes',
    initialState,
    reducers: {
        addNote: (state, action: PayloadAction<Note>) => {
            state.push(action.payload);
        },
    }
});

export const { addNote } = noteSlice.actions;

export const selectNotes = (state: RootState) => state.notes;   
export default noteSlice.reducer;



