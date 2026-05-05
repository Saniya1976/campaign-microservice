# Whinta - Campaign Microservice 🚀

## 1. What is Whinta?

**Whinta** is an AI-powered WhatsApp CRM platform that helps businesses manage and automate customer communication at scale. Instead of handling messages manually, companies use Whinta to send bulk campaigns, automate replies, track conversations, and manage customer data in one place.

By integrating directly with the **WhatsApp Business API**, Whinta enables faster responses, better lead management, and scalable communication. It can also include AI chatbots to handle common queries automatically.

This repository houses the **Campaign Microservice**, the engine responsible for making sure thousands of these messages get delivered smoothly and efficiently.

---

## 2. Why Did We Build This Microservice?

Sending thousands of campaigns at once can break a normal server. This service fixes three major problems:

### 🚨 Problem 1: Long Wait Times (Timeouts)
*   **The Issue:** Sending 10,000 campaigns takes a long time. Normal servers give up after 30 seconds.
*   **Our Fix:** **Background Jobs.** Instead of making the user wait, we instantly say "Got it!" and send the campaign in the background.

### 🚨 Problem 2: Server Crashes
*   **The Issue:** Trying to send 10,000 campaigns at the exact same time uses up all the server's memory and crashes it.
*   **Our Fix:** **A Waiting Line (Queue).** We put all campaigns in a line and process them one by one at a safe speed using Bull and Redis, so the server stays healthy.

### 🚨 Problem 3: Losing Track on Crash
*   **The Issue:** If the server accidentally restarts while sending, we forget who already got a campaign.
*   **Our Fix:** **Saving Progress.** We save the "waiting line" safely. If the server restarts, it remembers exactly where it left off.

---

## 3. System Architecture

To ensure Whinta can process large volumes of campaigns efficiently, we designed an asynchronous, decoupled architecture.

User (Dashboard / Frontend)
        ↓
Backend (Node.js API)
        ↓
Save Campaign (Database - MySQL)
        ↓
Queue (Bull - Add Jobs)
        ↓
Redis (Stores Jobs)
        ↓
Worker (Background Processor)
        ↓
Process Job (Validate + Prepare Campaign)
        ↓
Delivery Status (Success / Failed)
        ↓
Update Database (Campaign Status)
        ↓
User receives campaign


## 4. How the Code is Organized

We organized our folders carefully so the app is easy to manage as it grows:

### 📂 `src/config/` (Settings & Connections)
*   **What it does:** Connects to the database and loads settings.
*   **Cool feature:** If our main database is down, it automatically uses a local backup so it never stops working.

### 📂 `src/models/` (Database Stuff)
*   **What it does:** Keeps all our database code (SQL) in one place.
*   **Why:** If we ever want to change databases, we only have to change files in this folder.

### 📂 `src/controllers/` (The Traffic Cop)
*   **What it does:** Receives user requests, checks if they are valid, and passes them to the right place.

### 📂 `src/services/` (The Brains)
*   **What it does:** Does the heavy lifting, like talking to other servers and managing the message queue.

### 📂 `src/workers/` (The Muscle)
*   **What it does:** A separate script that actually sends out the campaigns. We can add more "muscle" (servers) later to send campaigns even faster.

---

## 5. What We Used to Build It
*   **Node.js & Express**: The language and tool to build the server.
*   **Bull & Redis**: Creates our high-speed "waiting line" for campaigns.
*   **MySQL**: Our main database to save campaign data.
*   **WhatsApp Business API**: The core integration for message delivery.

---




























## 6. How to Try It Out
1.  **Add fake data:** Run `node seed.js`
2.  **Start the server:** Run `npx nodemon index.js`
3.  **Send campaigns:** Make a request to `POST /api/campaign/1/send`
