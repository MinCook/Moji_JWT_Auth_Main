import {  Divider } from 'antd';
import TodoList from '../components/todoList'; ;
import Filters from '../components/fillter'; ;




const todoApp = () => {
 
  return (
    <div>
       <div
      style={{
        width: 500,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white',
        padding: 20,
        boxShadow: '0 0 10px 4px #bfbfbf',
        borderRadius: 5,
        height: '90vh',
      }}
    >
       
      <Filters />
      <Divider />
      <TodoList />
    </div>
    </div>
  );
};

export default todoApp;
