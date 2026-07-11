const baseUrl = 'http://localhost:3000';

async function readResponseBody(response) {
	if (response.status === 204) {
		return null;
	}

	return response.json();
}

async function logStep(label, response) {
	const body = await readResponseBody(response).catch(() => null);
	console.log(label);
	console.log('status:', response.status);
	console.log('ok:', response.ok);
	console.log('body:', body);
	return body;
}

async function main() {
	let response = await fetch(`${baseUrl}/health`);
	await logStep('health', response);

	response = await fetch(`${baseUrl}/api/tasks`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ title: '...', course: 'CS453', completed: false }),
	});
	const created = await logStep('create', response);
	const id = created.task.id;

	response = await fetch(`${baseUrl}/api/tasks`);
	await logStep('list', response);

	response = await fetch(`${baseUrl}/api/tasks/${id}`);
	await logStep('get one', response);

	response = await fetch(`${baseUrl}/api/tasks/${id}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ title: 'updated title', course: 'CS453', completed: true }),
	});
	await logStep('update', response);

	response = await fetch(`${baseUrl}/api/tasks/${id}`, { method: 'DELETE' });
	await logStep('delete', response);
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});