---
slug: "personal-tutor"
title: "Personal Tutor - A New Generation of Schools"
summary: "If every student has an AI tutor on Discord, how can a teacher tell what each student has learned to do on their own?"
author: "Tam Pham"
cowriter: "@aethery"
category: "forge"
status: "published"
cover: "./cover.png"
date: "2027-01-02"
lang: "en"
---

A friend recently asked him to build an IELTS prep app together. His friend would handle the English, and he’d do the coding. They hadn’t even sat down to talk it over yet, and he was already thinking about skipping the whole business of building a mobile app.

Back in August, when he wrote [Discord and the foundation of a new generation of apps](/en/blog/discord-foundation-ung-dung-moi/), he asked a question. If an AI tutor knows where a learner is, why should the learner open a curriculum and hunt for the next lesson?

Now it was his turn to figure out how on earth the AI would know where the learner was.

## Why Discord?

He suspects messaging will become one of the most common ways people interact with software. In an English class, the teacher hands out assignments, students turn in their work and ask about the bits they didn’t quite understand, and the two sides find a time to practice speaking. Most of that can already happen on Discord.

If he built his own app for Google Play, he’d spend part of his time rebuilding things Discord already has. Hook a bot up to his own system, though, and he could get straight to the two things he most wanted to work on. How do you get the right material to each student at the right time? And how do you keep track of what they’ve learned along the way?

```mermaid
flowchart TD
    S["Student"] <--> D["Discord"]
    D <--> B["Bot and API"]
    B <--> T["Personal Tutor"]
    G["Teacher"] --> K["Curriculum and teaching methods"]
    K --> T
    T <--> P["Student profile and progress"]
    P --> G
```

## A tutor for every student

The teacher designs the curriculum, picks the materials, sets the assessment criteria and tells the AI how to teach. Personal Tutor uses those instructions to decide whether to move on today, go back over familiar ground or spend a little longer on something left unfinished.

For such a small decision, the tutor needs to know three things. What does the curriculum ask of the student? What have they managed to do on their own since the course began? And where did the two of them leave off the last time they spoke?

```mermaid
flowchart TD
    A["Student sends a message"] --> C["Retrieve current context"]
    B["Lesson or review is due"] --> C
    C --> D["Check progress against the curriculum"]
    D --> E["Resume unfinished work"]
    D --> F["Review earlier material"]
    D --> G["Move on to new material"]
    E --> H["Send material via Discord"]
    F --> H
    G --> H
```

Students can message their tutor whenever they like. The tutor can also reach out when a review is due. Just before sending the assignment, though, it needs to check the student’s record one more time. Between the day the review was scheduled and the day it comes around, the student may well have covered that ground already.

## Does every student need a separate agent?

He once wrote about [organizing a team of AI agents in a company](/en/blog/to-chuc-ha-tang-openbot/). There’s one thing he’d do differently in a school. Each student gets a personal tutor, while behind the scenes the whole school can share a pool of agents.

```mermaid
flowchart TD
    D["Discord"] <--> G["Discord Gateway"]
    G <--> Q["Request Queue"]

    subgraph Pool["Agent Pool"]
        A1["Agent 01"]
        A2["Agent 02"]
        A3["Agent 03"]
        AN["Agent N"]
    end

    Q <--> Pool
    Pool <--> C["Context Service"]

    C <--> M[("Student Memory")]
    C <--> H[("Conversation History")]
    C <--> K[("Curriculum & Knowledge")]
    C <--> P[("Learning Progress")]

    T["Teacher Workspace"] <--> C
    T --> S["Teaching Skills & Instructions"]
    S --> Pool
```

Each message goes into a queue. The next available agent picks it up and asks the Context Service for the information it’s allowed to see for that exchange. Once it replies, the agent is free to take a message from another student.

How many agents need to be running at any given time depends on how many requests are waiting and how long each one takes. Whether the tutor remembers yesterday’s lesson comes down to how the system stores and retrieves information.

```mermaid
sequenceDiagram
    participant D as Discord Bot
    participant Q as Queue
    participant A as Agent in Pool
    participant C as Data Service
    D->>C: Identify student and save message
    D->>Q: Queue request by session
    Q->>A: Assign request
    A->>C: Request student context
    C-->>A: Return permitted data
    A->>C: Save reply and update progress
    A-->>D: Send reply to student
```

There’s a small detail here. Two consecutive messages from the same person might get replies from two different agents. If the second agent reads the student’s record before the first has had a chance to write down what just happened, the conversation loses its thread. So different sessions can run in parallel, but within each session the system handles messages in order.

## Who grades the tutor?

An essay can read a whole lot better after a tutor has gone over it. Looking at the final draft, though, he’d be hard pressed to say how much the writer had improved. Especially if the AI that corrected the essay was also the one giving it a grade.

That’s why he’d like to keep a record of every exchange between student and tutor during the course. Each submission, hint and revision would be linked to the materials, assessment criteria and version of the teaching instructions the agent used at the time. Students need to know what gets saved, how long it’s kept and which teachers can see it. The system would only keep recordings of speaking practice with the student’s consent.

Here’s where he’d bring the [self-auditing loop](/en/blog/self-auditing-loop/) into the classroom. After each session, a background task would compare the student’s work with earlier attempts, check how closely the agent followed the teacher’s instructions and look for places where several students in the class got stuck.

```mermaid
flowchart TD
    A["Student and agent interact"] --> B["Save conversation, work and context"]
    B --> C["Audit the session"]
    C --> D["Individual changes within approved limits"]
    C --> E["Feedback to review or class-wide changes"]
    D --> F["Adjust the learning plan automatically"]
    E --> G["Teacher reviews the evidence and decides"]
    F --> H["Log changes and update context"]
    G -->|Approve or revise| H
    H --> I["Check results in later sessions"]
    I --> C
```

Within limits set by the teacher, the system could adjust each student’s review schedule, the difficulty of the work and how much help the tutor offers. Before changing how the whole class is taught, the teacher could trace a recommendation back to the exact exchange that prompted it. The system would log each change so the teacher could check it against the results of later sessions.

There’s one small idea he’s still mulling over. As a conversation unfolds, the tutor could vary both the question and the way the student answers it, from picking an answer off a list to writing one from scratch. When the teacher looks back at the result, it matters how much prompting the student had along the way.

The more he thinks about it, the more he comes back to one number he’d like to track if the two of them ever get this school off the ground. Given work of comparable difficulty, do students need fewer hints from their tutor over time?

*❤️ cowriter aethery*
