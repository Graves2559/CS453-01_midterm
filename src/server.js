const express = require('express');

const {
	getTasks,
	findTaskById,
	createTask,
	replaceTask,
	patchTask,
	removeTask,
} = require('./tasks');
const logger = require('./middleware/logger');
const { validateTaskCreateOrReplace, validateTaskPatch } = require('./middleware/validateTask');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get('/health', (req, res) => {
	res.status(200).json({ status: 'OK' });
});

app.get('/api/tasks', (req, res) => {
	res.status(200).json({ tasks: getTasks() });
});

app.get('/api/tasks/:id', (req, res) => {
	const id = Number.parseInt(req.params.id, 10);

	if (Number.isNaN(id)) {
		return res.status(400).json({ error: 'Task id must be a number' });
	}

	const task = findTaskById(id);

	if (!task) {
		return res.status(404).json({ error: 'Task not found' });
	}

	return res.status(200).json({ task });
});

app.post('/api/tasks', validateTaskCreateOrReplace, (req, res) => {
	const task = createTask(req.body.title, req.body.course, req.body.completed);

	return res.status(201).json({ task });
});

app.put('/api/tasks/:id', validateTaskCreateOrReplace, (req, res) => {
	const id = Number.parseInt(req.params.id, 10);

	if (Number.isNaN(id)) {
		return res.status(400).json({ error: 'Task id must be a number' });
	}

	const task = replaceTask(id, req.body.title, req.body.course, req.body.completed);

	if (!task) {
		return res.status(404).json({ error: 'Task not found' });
	}

	return res.status(200).json({ task });
});

app.patch('/api/tasks/:id', validateTaskPatch, (req, res) => {
	const id = Number.parseInt(req.params.id, 10);

	if (Number.isNaN(id)) {
		return res.status(400).json({ error: 'Task id must be a number' });
	}

	const task = patchTask(id, req.body);

	if (!task) {
		return res.status(404).json({ error: 'Task not found' });
	}

	return res.status(200).json({ task });
});

app.delete('/api/tasks/:id', (req, res) => {
	const id = Number.parseInt(req.params.id, 10);

	if (Number.isNaN(id)) {
		return res.status(400).json({ error: 'Task id must be a number' });
	}

	const removed = removeTask(id);

	if (!removed) {
		return res.status(404).json({ error: 'Task not found' });
	}

	return res.status(204).send();
});

app.use((req, res) => {
	res.status(404).json({ error: 'Route not found' });
});

app.use(errorHandler);

app.listen(port, () => {
	console.log(`Server listening on port ${port}`);
});
