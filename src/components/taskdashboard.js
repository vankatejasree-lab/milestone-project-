
import { useNavigate } from 'react-router-dom';

function TaskDashboard({ tasks, deleteTask, loading, error }) {

    const navigate = useNavigate();

    return (
        <div className="container">

            <h1>Task Manager App</h1>

            <h2>Task Dashboard</h2>

            <div className="task-summary">
                <h3>Total Tasks: {tasks.length}</h3>

                <h3>
                    Completed: {
                        tasks.filter(
                            task => task.status === 'Completed'
                        ).length
                    }
                </h3>

                <h3>
                    Pending: {
                        tasks.filter(
                            task => task.status === 'Pending'
                        ).length
                    }
                </h3>
            </div>

            {loading && <p>Loading tasks...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && tasks.length === 0 && (
                <p>No tasks found. Click Add Task to create one.</p>
            )}

            {!loading && tasks.length > 0 && (

                <table border="1" cellSpacing="0" cellPadding="10">

                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Task Name</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Due Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {tasks.map((task, index) => (

                            <tr key={task._id || task.id || index}>

                                <td>{index + 1}</td>

                                <td>{task.title}</td>

                                <td>{task.description}</td>

                                <td>{task.status}</td>

                                <td>{task.priority}</td>

                                <td>
                                    {task.dueDate
                                        ? new Date(task.dueDate).toLocaleDateString()
                                        : 'Not set'}
                                </td>

                                <td>
                                    <button
                                        onClick={() => {
                                            const id = task._id || task.id;

                                            if (id) {
                                                deleteTask(id);
                                            }
                                        }}
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

            <button
                onClick={() => navigate('/addtask')}
            >
                + Add Task
            </button>

        </div>
    );
}

export default TaskDashboard;
