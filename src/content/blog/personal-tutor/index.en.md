---
slug: "personal-tutor"
title: "Personal Tutor - A New Generation of Schools"
summary: "In an IELTS prep app, students could receive assignments, ask questions, submit their work and get feedback all in the same conversation."
author: "Tam Pham"
cowriter: "@aethery"
category: "forge"
status: "published"
cover: "./cover.png"
date: "2027-01-02"
lang: "en"
---

## 1. Why choose Discord instead of building a standalone mobile app for Google Play?

I think messaging will become one of the main ways people interact with apps. In an IELTS prep app, students could receive assignments, ask questions, submit their work and get feedback all in the same conversation.

If we build a standalone mobile app, we’ll need to spend time developing and maintaining a messaging interface, syncing conversations across devices, handling notifications, supporting file transfers and enabling voice chat. Discord already provides all of this, along with user accounts, channels and permissions.

With this approach, Discord is where we share knowledge and students interact with it. We connect Discord to the learning system behind it through a bot and an API. That lets us spend most of our development time on two core aspects of the product.

- **Getting the right knowledge to each student at the right time.** Based on the teacher’s curriculum, the system determines what each student needs to learn, when to move on and when to review.
- **Tracking each student’s learning path.** The system records how students work through assignments, how much progress they make in each skill and where they still struggle. Teachers can use that information to adjust each student’s learning path.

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

## 2. Delivering knowledge to each student

The teacher develops the curriculum, prepares the learning materials, defines the assessment criteria and sets out how the agent should guide students. The system can use the same curriculum to build a different learning path for each student.

At each turn, the agent needs to retrieve three sets of information to decide what to do next.

| Scope | Context to retrieve |
|---|---|
| Course | Objectives, sequence of topics, learning materials and criteria for moving on to the next topic |
| Student | Target band score, test date, proficiency in each skill, review schedule and individual instructions from the teacher |
| Session | Current assignment, revisions, previous feedback and any unfinished work |

The agent can respond when a student sends a message or proactively send assignments according to the student’s schedule. Before sending an assignment, the agent checks the student’s latest progress to avoid assigning work they’ve just completed.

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

## 3. Personal Tutor and the agent pool

Each student interacts with a Personal Tutor. For the implementation, we can use an agent pool similar to the one in Megapunk Support.

### Agent Pool architecture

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

Each request goes into a queue. An available agent picks up the request, retrieves the context for the right student and processes it. Two consecutive messages from the same student may get responses from two different agents. The system processes requests within a session in order so that each agent has the result of the previous turn.

With this architecture, we can scale the number of agents up or down depending on how many requests we need to handle concurrently. The system stores learning records and conversation history independently of the agents, so students can pick up exactly where they left off.

### How the system handles a request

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

## 4. Storing the full history of interactions between students and agents

Much like the way Megapunk Engage manages conversations, we’ll store every exchange between students and agents in our own system. Regardless of which agent in the pool handles a request, the entire history stays linked to the right student, course and session.

We can then compare **the guidance the agent gave, what the student did in response and how their results changed in subsequent sessions**. The system can use this data to automatically audit both the student’s learning process and the quality of the agent’s guidance.

| Data | What to store |
|---|---|
| Interaction history | Messages in both directions, files, submissions, each revision, agent feedback and timestamps for sending and receiving messages |
| Context at the time of processing | Lesson objectives, progress at that point, materials used and the versions of the curriculum, model, skills and instructions in use |
| Progress by skill | Assessment results, recurring errors, how independently the student completes assignments, how often they need hints and their review schedule |

The system records interactions one turn at a time. It updates the student’s progress record from that history so the agent can quickly retrieve the context it needs for the next session. Each assessment links back to the relevant work and the corresponding part of the conversation so the teacher can review both.

Students are told what data the system stores, how long it keeps that data and what their teacher can access. For speaking practice, the system only saves recordings with the student’s consent.

## 5. Automatically auditing and adjusting the learning path

After each session, a background task compares the exchange with the lesson objectives, the teacher’s assessment criteria and the results of previous sessions. Running the audit separately from the Discord reply process lets students continue the conversation while the system evaluates the session.

We can run audits at three levels.

<div style="overflow-x: auto" tabindex="0">

| Scope | What to audit | How to adjust |
|---|---|---|
| Individual student | Which skills are improving, which errors keep recurring and whether the student can complete the work independently with fewer hints | Automatically update the review schedule, difficulty and level of prompting within the limits set by the teacher |
| Individual agent | Whether the feedback is consistent with the learning materials, grading criteria and instructions in effect at the time | Flag feedback for the teacher to review and include the supporting evidence and configuration version |
| Whole class | Whether multiple students struggle with the same material or encounter difficulties after a change in teaching methods | Aggregate results by lesson and version, then propose changes to the curriculum, skills or instructions for the teacher to approve |

</div>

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

For each adjustment, the system records the reason, the supporting data, the values before and after the change and when it took effect. In subsequent sessions, the system compares results on assignments of similar difficulty and checks how much help the student needed to complete them.

If the results are inconclusive or a student shows signs of regression, the system pauses automatic adjustments for that skill and refers the case to the teacher for review. In the Teacher Workspace, teachers can trace a decision from the class summary down to the exact exchange that led to it, then keep, revise or undo the change.

---

## Note for later discussion · Adaptive UI and Adaptive Learning

*An experimental direction. The scope and implementation are still open.*

We could break a form into a series of interactions within the Discord conversation. After each response, the agent could adjust the next step based on the student’s context and the goals set by the teacher.

- **Adaptive UI** — The agent chooses how to collect the next response, from buttons or a menu in the message itself to a form that opens when the student clicks a button.
- **Adaptive Learning** — The agent adjusts the content, difficulty and level of prompting during the session.

If we take this approach, we could store the interaction format and level of prompting alongside the student’s answer so that, during an audit, the teacher can see the conditions under which the student completed the work.
