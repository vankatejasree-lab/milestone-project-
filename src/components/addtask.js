
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function AddTask({ addTask }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('Pending');
    const [priority, setPriority] = useState('Low');
    const [dueDate, setDueDate] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        const newTask = {
            title,
            description,
            status,
            priority,
            dueDate
        };

        const success = await addTask(newTask);

        if (success) {
            alert('Task added successfully!');
            navigate('/');
        }
    };

    return (
        <div className="container">
            <h1>Task Manager App</h1>
            <h2>Add New Task</h2>

            <form className="basic-form" onSubmit={handleSubmit}>

                <label>Task Title</label>
                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                /> <br></br>

                <label>Task Description</label>
                <textarea
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                /><br></br>

                <label>Task Status</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
                <br></br>

                <label>Task Priority</label>
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select><br></br>

                <label>Task Due Date</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                /><br></br>

                <button type="submit">
                    Add Task
                </button>

                <button
                    type="button"
                    onClick={() => navigate('/')}
                >
                    Back to Dashboard
                </button>

            </form>
        </div>
    );
}

export default AddTask;
