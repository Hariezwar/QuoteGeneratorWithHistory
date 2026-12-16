# 💬 QuoteSphere – Words That Inspire

\<p align="center">   \<img src="[https://img.shields.io/badge/VirtualWorks-Internship-6C4CE4?style=for-the-badge](https://img.shields.io/badge/VirtualWorks-Internship-6C4CE4?style=for-the-badge)" alt="VirtualWorks Internship">   \<img src="[https://img.shields.io/badge/Task-04-2026?style=for-the-badge](https://img.shields.io/badge/Task-04-2026?style=for-the-badge)" alt="Task 4">   \<img src="[https://img.shields.io/badge/Python-Flask-blue?style=for-the-badge&logo=python&logoColor=white](https://img.shields.io/badge/Python-Flask-blue?style=for-the-badge\&logo=python\&logoColor=white)" alt="Python Flask">   \<img src="[https://img.shields.io/badge/Database-SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white](https://img.shields.io/badge/Database-SQLite-003B57?style=for-the-badge\&logo=sqlite\&logoColor=white)" alt="SQLite"> \</p>

\<p align="center">   \<strong>Discover timeless wisdom. Save your favourite inspiration.\</strong> \</p>

\<p align="center">   A beautifully designed Quote Generator that brings inspirational thoughts to life. \</p>

\<p align="center">
&#x20; \<a href="[https://quotegeneratorwithhistory.onrender.com](https://quotegeneratorwithhistory.onrender.com)">
&#x20;   \<img src="[https://img.shields.io/badge/🚀\_EXPLORE_LIVE_DEMO-Visit_QuoteSphere-6C4CE4?style=for-the-badge](https://img.shields.io/badge/🚀_EXPLORE_LIVE_DEMO-Visit_QuoteSphere-6C4CE4?style=for-the-badge)" alt="Explore QuoteSphere">
&#x20; \</a>
\</p>

---

## 🌐 Live Demo

\<p align="center">
&#x20; \<a href="[https://quotegeneratorwithhistory.onrender.com](https://quotegeneratorwithhistory.onrender.com)">
&#x20;   \<img src="[https://img.shields.io/badge/QuoteSphere-Words_That_Inspire-7B61FF?style=for-the-badge&logo=googlechrome&logoColor=white](https://img.shields.io/badge/QuoteSphere-Words_That_Inspire-7B61FF?style=for-the-badge\&logo=googlechrome\&logoColor=white)" alt="QuoteSphere Live">
&#x20; \</a>
\</p>

\<p align="center">
&#x20; \<strong>🔗 [https://quotegeneratorwithhistory.onrender.com](https://quotegeneratorwithhistory.onrender.com)\</strong>
\</p>

Experience QuoteSphere by generating random quotes, discovering inspiring thoughts, and viewing your recently saved quote history.

---

## 📌 About the Project

**QuoteSphere – Words That Inspire** is a web-based Quote Generator application developed as part of the **VirtualWorks Full Stack Development Internship – Task 4**.

The application fetches random inspirational quotes from an external API through a Python Flask backend. Every newly generated quote is stored in an SQLite database, allowing users to view their recent quote history.

With a clean interface and simple interactions, QuoteSphere makes discovering and keeping inspirational thoughts easy.

## 🎯 Project Objectives

- Fetch random quotes from an external API.
- Display quotes along with their authors.
- Store generated quotes in an SQLite database.
- Display the latest 10 quotes in a history section.
- Prevent duplicate quotes from being saved.
- Handle API failures with friendly messages.
- Preserve quote history across application restarts when persistent storage is available.

## ⭐ Key Features

| Feature                 | Description                                            |
| ----------------------- | ------------------------------------------------------ |
| 🎲 Random Quotes        | Fetch fresh inspirational quotes from an external API. |
| 📚 Quote History        | View the latest 10 saved quotes.                       |
| 💾 SQLite Storage       | Store quote text, author, and retrieval timestamp.     |
| 🔄 Duplicate Prevention | Avoid saving the same quote more than once.            |
| 📋 Copy to Clipboard    | Copy the displayed quote with one click.               |
| ⚠️ Error Handling       | Show friendly messages when the external API fails.    |
| 📱 Responsive Design    | Enjoy a clean interface across different screen sizes. |
| 🕒 Saved Timestamps     | Keep track of when quotes were retrieved.              |

## 🛠️ Technologies Used

\<p align="center">   \<img src="[https://skillicons.dev/icons?i=python,flask,html,css,js,sqlite](https://skillicons.dev/icons?i=python,flask,html,css,js,sqlite)" alt="Technologies Used"> \</p>

| Technology | Purpose                       |
| ---------- | ----------------------------- |
| Python     | Backend programming           |
| Flask      | Backend web framework         |
| SQLite     | Database management           |
| HTML5      | Webpage structure             |
| CSS3       | Styling and responsive layout |
| JavaScript | Frontend interactions         |
| Requests   | External API communication    |
| Render     | Application deployment        |

## ⚙️ Application Workflow

```text
        User Opens QuoteSphere
                 |
                 v
        Clicks "New Quote"
                 |
                 v
       Flask Backend Receives Request
                 |
                 v
       Fetches Quote from External API
                 |
                 v
       Checks for Duplicate Quote
                 |
                 v
       Saves New Quote in SQLite
                 |
                 v
       Displays Quote and Author
                 |
                 v
       Updates Recent 10 Quote History
```

**Additional functionality:** Users can copy the displayed quote using the Copy button. If the external API is unavailable, the application displays a friendly message instead of an error page.

## 📂 Project Structure

```text
QuoteSphere/
│
├── app.py
├── requirements.txt
├── README.md
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── quotes.db
```

*Note: This is an illustrative project structure. Update the filenames to match your actual repository.*

## 🚀 Installation and Setup

Follow these steps to run QuoteSphere on your local machine.

**1. Clone the repository**

```bash
git clone https://github.com/Hariezwar/QuoteGeneratorWithHistory.git
```

**2. Navigate to the project directory**

```bash
cd QuoteGeneratorWithHistory
```

**3. Create a virtual environment (optional)**

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

**4. Install the required dependencies**

```bash
pip install -r requirements.txt
```

**5. Start the Flask application**

```bash
python app.py
```

**6. Open the application**

Visit the following address in your browser:

```text
http://127.0.0.1:5000
```

\<p align="center">
&#x20; \<strong>🎉 QuoteSphere is ready to use!\</strong>
\</p>

## 🗄️ Database Design

QuoteSphere uses **SQLite** to store the generated quote history.

| Field      | Description                           |
| ---------- | ------------------------------------- |
| ID         | Unique identifier for each quote      |
| Quote      | Stores the generated quote            |
| Author     | Stores the author's name              |
| Fetched At | Stores the date and time of retrieval |

The application checks whether a quote already exists before inserting it into the database, helping prevent duplicate records.

## 🧪 Testing and Verification

The following checks help verify the main project requirements:

- [ ] Generate a new random quote successfully.
- [ ] Display the quote and its author.
- [ ] Save generated quotes in SQLite.
- [ ] Display the latest 10 saved quotes.
- [ ] Prevent duplicate quotes from being saved.
- [ ] Display a friendly message when the API fails.
- [ ] Keep the application working during API failure.
- [ ] Verify history persistence after restarting the application.
- [ ] Verify the Copy button functionality.

## 📸 Project Screenshots

\<p align="center">
&#x20; \<strong>Take a look at QuoteSphere in action!\</strong>
\</p>

### 1. 🏠 Home Page

\<p align="center">   \<img src="screenshots/homepage.png" alt="QuoteSphere Homepage" width="85%"> \</p>

\<p align="center">   \<em>The QuoteSphere landing page with its clean and elegant interface.\</em> \</p>

### 2. ✨ Random Quote Generation

\<p align="center">   \<img src="screenshots/random-quote.png" alt="Random Quote Generation" width="85%"> \</p>

\<p align="center">   \<em>A fresh inspirational quote displayed with its author's name.\</em> \</p>

### 3. 📚 Recent Quote History

\<p align="center">   \<img src="screenshots/quote-history.png" alt="Recent Quote History" width="85%"> \</p>

\<p align="center">   \<em>The application displays recently generated and saved quotes.\</em> \</p>

### 4. 🔄 Multiple Quotes Saved

\<p align="center">   \<img src="screenshots/multiple-quotes.png" alt="Multiple Quotes Saved" width="85%"> \</p>

\<p align="center">   \<em>Quote history updates as new quotes are generated.\</em> \</p>

### 5. 📋 Copy to Clipboard

\<p align="center">   \<img src="screenshots/copy-quote.png" alt="Copy Quote" width="85%"> \</p>

\<p align="center">   \<em>Copy a favourite quote with a single click.\</em> \</p>

### 6. ☁️ Live Application

\<p align="center">
&#x20; \<img src="screenshots/live-demo.png" alt="QuoteSphere Deployed Application" width="85%">
\</p>

\<p align="center">
&#x20; \<em>QuoteSphere deployed and accessible through Render.\</em>
\</p>

> **To add your screenshots:** Create a folder named `screenshots` in your GitHub repository. Upload your images using the filenames shown above, or replace the image paths with the corresponding GitHub image URLs.

## ☁️ Deployment

QuoteSphere is deployed using **Render**.

\<p align="center">   \<a href="[https://quotegeneratorwithhistory.onrender.com](https://quotegeneratorwithhistory.onrender.com)">     \<img src="[https://img.shields.io/badge/🌍\_OPEN_QUOTESPHERe-Live_Application-6C4CE4?style=for-the-badge](https://img.shields.io/badge/🌍_OPEN_QUOTESPHERe-Live_Application-6C4CE4?style=for-the-badge)" alt="Open Live Application">   \</a> \</p>

The deployed application allows users to generate and explore quotes directly through a web browser without setting up the project locally.

## 🔮 Future Enhancements

- Add quote categories such as Motivation, Success, Life, and Wisdom.
- Allow users to mark quotes as favourites.
- Add search functionality for saved quotes.
- Introduce social media sharing options.
- Add a daily inspirational quote feature.

## 👨‍💻 Internship Information

\<p align="center">
&#x20; \<strong>VirtualWorks – Full Stack Development Internship\</strong>
\</p>

| Detail           | Information                      |
| ---------------- | -------------------------------- |
| Internship       | Full Stack Development           |
| Organization     | VirtualWorks                     |
| Task Number      | Task 4                           |
| Project Title    | Quote Generator with History     |
| Application Name | QuoteSphere – Words That Inspire |
| Developer        | Hariezwar U                      |

## 📌 Conclusion

QuoteSphere demonstrates the practical integration of a Python Flask backend, external API communication, SQLite database storage, and an interactive frontend.

The project provides a simple and user-friendly platform for discovering inspirational quotes while maintaining a history of previously generated thoughts.

---

\<p align="center">
&#x20; \<strong>✨ Discover. Inspire. Repeat. ✨\</strong>
\</p>

\<p align="center">
&#x20; Made with ❤️ as part of the VirtualWorks Full Stack Development Internship.
\</p>
