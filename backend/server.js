const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 7000;

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: 'project task', status: 'pending' },
  { id: 2, title: 'backend side', status: 'completed' }
];
let nextId = 3;

app.get('/tasks', async (req, res) => {
    try {
        return res.status(200).json(tasks);
    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: error.message });
    }
});

app.post('/tasks', async (req, res) => {
    try {
        let reqParams = req.body;
        let title = reqParams.title,
            status = reqParams.status;

        if (title == '' || title == undefined) {
            return res.status(400).send({ message: 'Title is required' });
        }

        let newTask = {
            id: nextId++,
            title: title,
            status: (status == 'completed') ? 'completed' : 'pending'
        };
        tasks.push(newTask);
        return res.status(201).json(newTask);
    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: error.message });
    }
});

app.put('/tasks/:id', async (req, res) => {
    try {
        let reqParams = req.body;
        let id = parseInt(req.params.id),
            status = reqParams.status,
            title = reqParams.title;

        let task = tasks.find(t => t.id === id);
        if (task == undefined || task == null) {
            return res.status(404).send({ message: 'Task not found' });
        }

        if (status != '' && status != undefined) {
            task.status = status;
        }
        if (title != '' && title != undefined) {
            task.title = title;
        }
        return res.status(200).json(task);
    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: error.message });
    }
});

app.delete('/tasks/:id', async (req, res) => {
    try {
        let id = parseInt(req.params.id);

        let index = tasks.findIndex(t => t.id === id);
        if (index == -1) {
            return res.status(404).send({ message: 'Task not found' });
        }

        tasks.splice(index, 1);
        return res.status(204).send();
    } catch (error) {
        console.log(error);
        return res.status(500).send({ message: error.message });
    }
});

app.listen(PORT, () => {
  console.log('Server running on http://localhost:' + PORT);
});
