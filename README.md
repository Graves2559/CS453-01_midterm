# Course Task Tracker

## Setup

Install dependencies:

```bash
npm install
```

## Run

Start the server:

```bash
node src/server.js
```

## Test

Run the client script:

```bash
node client.js
```

Sample curls:

```bash
curl http://localhost:3000/health
```

```bash
curl http://localhost:3000/api/tasks
```

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Read chapter 1\",\"course\":\"CS453\",\"completed\":false}"
```

```bash
curl -X DELETE http://localhost:3000/api/tasks/1
```
