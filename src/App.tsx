import { memo } from 'react';
import Lorem from './components/lorem';

const App = () => {
  return (
    <div className="App">
      <Lorem/>
    </div>
  );
};

export default memo(App);