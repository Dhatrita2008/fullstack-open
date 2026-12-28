# Part 0 — Web application diagrams

Based on [Full Stack Open Part 0](https://fullstackopen.com/en/part0/fundamentals_of_web_apps/).

## 0.4 — Creating a note

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    B->>S: POST /new_note (form data)
    S->>S: Append note with timestamp
    S-->>B: 302 redirect to /notes
    B->>S: GET /notes
    S-->>B: HTML
    B->>S: GET /main.css
    S-->>B: Stylesheet
    B->>S: GET /main.js
    S-->>B: JavaScript
    B->>S: GET /data.json
    S-->>B: Notes as JSON
    B->>B: Render notes
```

## 0.5 — Opening the single-page app

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    B->>S: GET /spa
    S-->>B: HTML
    B->>S: GET /main.css
    S-->>B: Stylesheet
    B->>S: GET /spa.js
    S-->>B: JavaScript
    B->>S: GET /data.json
    S-->>B: Notes as JSON
    B->>B: Render notes and register form handler
```

## 0.6 — Creating a note in the single-page app

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    B->>B: Handle form submission and prevent navigation
    B->>B: Add note and timestamp, update displayed list
    B->>S: POST /new_note_spa (JSON)
    S->>S: Store note
    S-->>B: 201 Created
```

