
import { Col, Row, Input, Button, Select, Tag } from 'antd';
import { useAppDispatch, useAppSelector } from '../../redux/hook';
import Todo from '../todo';
import { addTodo } from '../../redux/slice';
import { useState } from 'react';


export default function TodoList() {
  const dispatch = useAppDispatch();
  const { todos } = useAppSelector((state) => state.filter);

  const [data,setData] = useState({
    search: '',
    status: ''
  });
  const [todoList, setTodoList] = useState<Array<{name: string, priority: string}>>([]);
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     const searchValue = e.target.value;
      setData({...data, search: searchValue});
    };

    const handleSelectChange = (status:string) => {
      setData({...data, status:status});
    }

    const handleClick = ()=>{
         const newTodo = {
            name: data.search,
            priority: data.status || 'Medium'
        };
        setTodoList([...todoList, newTodo]);
        dispatch(addTodo(newTodo));
      setData({
        search: '',
        status: ''
    });
      setTodoList([]);
    };

  return (
    <Row style={{ height: 'calc(100% - 40px)' }}>
      <Col span={24} style={{ height: 'calc(100% - 40px)', overflowY: 'auto' }}>
      {todos.map((todo, key) => (
          <Todo 
            key={key}
            name={todo.name} 
            prioriry={todo.priority} 
          />
        ))}
        
        {/* Hiển thị message khi chưa có todos */}
        {todos.length === 0 && (
          <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
            No todos yet. Add one below!
          </div>
        )}
      </Col>
      <Col span={24}>
        <Input.Group style={{ display: 'flex' }} compact>
          <Input onChange={handleSearchChange} />
          <Select defaultValue="Medium" onChange={handleSelectChange}>
            <Select.Option value='High' label='High'>
              <Tag color='red'>High</Tag>
            </Select.Option>
            <Select.Option value='Medium' label='Medium'>
              <Tag color='blue'>Medium</Tag>
            </Select.Option>
            <Select.Option value='Low' label='Low'>
              <Tag color='gray'>Low</Tag>
            </Select.Option>
          </Select>
          <Button type='primary' onClick= {handleClick}>
            Add
          </Button>
        </Input.Group>
      </Col>
    </Row>
  );
}
