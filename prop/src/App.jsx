import React from 'react';
import {Bookmark} from 'lucide-react';
const App = () => {
const arr = [10,20,30,40,50];

  return (
    <div className="parent">
    {arr.map(function())
    return 'hello';}
     {arr.map(function(elem))
    return elem;}
    //yaha hum ek array par kaam kar rhe jitne values hai array ke andar utni bar hello print hoga
    
      {/* <user name='aarav'/>
      <user name={arr[0]}/> */}

    </div>
  );
};

export default App;
