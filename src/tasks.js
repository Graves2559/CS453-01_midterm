const tasks = [
	{ id: 1, title: 'Do midterm', course: 'CS453', completed: false },
	{ id: 2, title: 'Review notes', course: 'CS453', completed: true },
];
let nextId = 3;

function getTasks() {
	return tasks;
}

function findTaskById(id) {
	return tasks.find((task) => task.id === id) || null;
}

function createTask(title, course, completed) {
	const task = { id: nextId++, title, course, completed };
	tasks.push(task);
	return task;
}

function replaceTask(id, title, course, completed) {
	const index = tasks.findIndex((task) => task.id === id);
	if (index === -1) {
		return null;
	}

	tasks[index] = { id, title, course, completed };
	return tasks[index];
}

function patchTask(id, data) {
	const task = tasks.find((item) => item.id === id);
	if (!task) {
		return null;
	}

	if (data.title !== undefined) {
		task.title = data.title;
	}

	if (data.course !== undefined) {
		task.course = data.course;
	}

	if (data.completed !== undefined) {
		task.completed = data.completed;
	}

	return task;
}

function removeTask(id) {
	const index = tasks.findIndex((task) => task.id === id);
	if (index === -1) {
		return false;
	}

	tasks.splice(index, 1);
	return true;
}

module.exports = {
	getTasks,
	findTaskById,
	createTask,
	replaceTask,
	patchTask,
	removeTask,
};
