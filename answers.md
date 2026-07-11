# CS-453 Midterm — answers.md

# Part 1 — Conceptual Foundations

## 1. Sockets vs. HTTP

1)TCP sends a byte stream and guarentees that it is delivered. It does not clarify how it will be formatted, structured, or how errors will be handled, includuding no deliniation between messages.

2)HTTP adds standardized methods like PUT and POST to guarantee intent is understood. It adds status codes that gives feedback to the client and it provides structure to the messages.

3)It would make it so that existing tools wouldn't work, like curl and so that every client needs a custom library made for Github.

## 2. Request/Response

1)The request response pattern is the enforced rule that for every one request by the client, there is one response sent by the server. The client always initiates this exchange.

2)TCP command server: A client sends some bytes, the bytes are interpreted by the server using rules created by the programmer and then sends some bytes back.

3)HTTP API: A request, constructed of a method, path, headers, and optionally a body, is sent to the server. The server sends a status code, headers and body in response.

4)Express route handler: The client sends a message to the server. The server uses req to parse the object and then gives a res based on the clients request.

## 3. Statelessness

1)A stateless API is defined as a server that doesn't keep a client conversation state. Any data the client has is received in the request or from a database.

2)One advantage is that any server can handle the client's requests since they don't have to have the clients data. A disadvantage is that every request the client sends must have all of the important data for the server, making requests lengthy and more complex to implement.

## 4. HTTP Status Codes

| Situation                                    | Code| Justification                                                           |
|----------------------------------------------|-----|-------------------------------------------------------------------------|
| New resource successfully created            | 201 | it is more specific in identifying an object being successfully created |
| Client requested an item that does not exist | 404 | The request was valid but the target does not exist.                    |
| Client sent JSON missing a required field    | 400 | The client has sent a invalid request                                   |
| Server had an unexpected error               | 500 | the server is responsible for the error                                 |
| Successful request returns JSON data         | 200 | it is a success, and not specifically a object being created or deleted |

# Part 2 — API Design

## 1. Resource URIs
1)
POST, PUT, PATCH, DELETE, GET, GET 1
GET one task: /api/tasks/:id
POST create task: /api/tasks
PUT replace task: /api/tasks/:id
PATCH partial update: /api/tasks/:id
DELETE task: /api/tasks/:id

## 2. Method Semantics
1)
GET /api/tasks - safe, idempotent: it only reads the collection and does not change server state.
GET /api/tasks/:id - safe, idempotent: it only reads one task and repeated requests return the same data unless the task changes elsewhere.
POST /api/tasks - neither: it creates a new task and usually changes state on every request.
PUT /api/tasks/:id - idempotent: it replaces the task with the same final values each time.
PATCH /api/tasks/:id - idempotent in this implementation, but not safe: it updates fields without creating a new resource.
DELETE /api/tasks/:id - idempotent: deleting the same task again has the same end result, even if the second call finds nothing to delete.

2)Safe means that every time a request is processed the server will not change, idempotent means that after the first call the server will be in the same state on subsequent calls. So safe requests are idempotent because they will have the same effect every time.

## 3. JSON Representation
1)
{
  "title": "Read chapter 1",
  "course": "CS453",
  "completed": false
}

# Part 4 — Middleware

1)Middleware is useful because it combines all validation that all functions need so that when updating it you don't miss any instances. It also makes it so that each handler is much easier to read.

# Part 7 — Reflection

## 1. Code vs. Contract

The spec is much easier for a human and machine to quickly parse while the actual express route can be difficult and time consuming to parse.

## 2. Drift

1) The spec declares completed as a boolean, but the code silently accepts/coerces strings — behavior diverges from the documented contract.
2) As the code is updated a developer may miss some documentation.

## 3. Client Impact

Inaccurate API documentation can lead to developers being unprepared for error codes. It also leads to developers wasting time having to do debugging.
