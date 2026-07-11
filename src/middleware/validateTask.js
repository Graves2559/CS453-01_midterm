function validateTaskCreateOrReplace(req, res, next) {
	const { title, course, completed } = req.body || {};

	if (typeof title !== 'string' || title.trim() === '') {
		return res.status(400).json({ error: 'title is required' });
	}

	if (typeof course !== 'string' || course.trim() === '') {
		return res.status(400).json({ error: 'course is required' });
	}

	if (typeof completed !== 'boolean') {
		return res.status(400).json({ error: 'completed must be a boolean' });
	}

	req.body.title = title.trim();
	req.body.course = course.trim();
	next();
}

function validateTaskPatch(req, res, next) {
	const { title, course, completed } = req.body || {};

	if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
		return res.status(400).json({ error: 'title must be a non-empty string' });
	}

	if (course !== undefined && (typeof course !== 'string' || course.trim() === '')) {
		return res.status(400).json({ error: 'course must be a non-empty string' });
	}

	if (completed !== undefined && typeof completed !== 'boolean') {
		return res.status(400).json({ error: 'completed must be a boolean' });
	}

	if (title !== undefined) {
		req.body.title = title.trim();
	}

	if (course !== undefined) {
		req.body.course = course.trim();
	}

	next();
}

module.exports = {
	validateTaskCreateOrReplace,
	validateTaskPatch,
};