import React from 'react';
import { Provider } from 'react-redux';
import { store } from './storage'; // apne store ka correct path lagao
import Note from './Note'; // Note component ka correct path lagao

const App = () => {
  return (
    <Provider store={store}>
      <Note />
    </Provider>
  );
};

export default App;