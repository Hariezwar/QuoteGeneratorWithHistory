# ✨ QuoteSphere – Words That Inspire

\<p align="center">   \<strong>Discover timeless wisdom. Save your favourite inspiration.\</strong> \</p>

\<p align="center">   A simple and elegant Quote Generator application built using Python Flask, SQLite, HTML, CSS, and JavaScript. \</p>

\<p align="center">   \<a href="[https://quotegeneratorwithhistory.onrender.com](https://quotegeneratorwithhistory.onrender.com)">     \<img src="[https://img.shields.io/badge/🚀\_Live_Demo-Visit_QuoteSphere-6C4CE4?style=for-the-badge](https://img.shields.io/badge/🚀_Live_Demo-Visit_QuoteSphere-6C4CE4?style=for-the-badge)" alt="Live Demo">   \</a> \</p>

---

## 🌐 Live Demo

**Try QuoteSphere here:**

🔗 [https://quotegeneratorwithhistory.onrender.com](https://quotegeneratorwithhistory.onrender.com)

Generate random inspirational quotes, explore new thoughts, and keep track of your recent favourites.

---

## 📌 Project Overview

QuoteSphere is a web-based Quote Generator application developed as part of the **VirtualWorks Full Stack Development Internship – Task 4**.

The application fetches random quotes from an external API through a Python Flask backend, displays them on the webpage, and automatically saves each newly generated quote in an SQLite database.

Users can view their recently generated quotes in a history section, copy quotes to the clipboard, and continue using the application even when the external API is temporarily unavailable.

## 🎯 Objectives

- Fetch random quotes from an external API.
- Display quotes and their respective authors.
- Store generated quotes permanently using SQLite.
- Display the latest 10 quotes in the history section.
- Prevent duplicate quotes from being saved.
- Handle API failures with friendly error messages.
- Maintain quote history even after restarting the application.

## ⭐ Features

- **Random Quote Generation:** Fetches fresh quotes from an external API.
- **Quote History:** Displays the 10 most recently saved quotes.
- **SQLite Database:** Stores quote text, author, and fetched timestamp.
- **Duplicate Prevention:** Prevents the same quote from being saved more than once.
- **Copy to Clipboard:** Allows users to copy their favourite quotes.
- **Error Handling:** Displays a friendly message when the external API is unavailable.
- **Responsive Interface:** Provides a clean layout across different screen sizes.
- **Persistent Storage:** Previously saved quotes remain available after restarting the application, provided the deployed database storage is persistent.

## 🛠️ Technologies Used

| Technology | Purpose                              |
| ---------- | ------------------------------------ |
| Python     | Backend programming                  |
| Flask      | Web framework and API handling       |
| SQLite     | Database for quote history           |
| HTML5      | Webpage structure                    |
| CSS3       | Styling and responsive design        |
| JavaScript | Frontend interactions                |
| Requests   | Fetching quotes from an external API |
| Render     | Application deployment               |

## ⚙️ How It Works

1. The user opens the QuoteSphere application.
2. The user clicks the **New Quote** button.
3. The Flask backend sends a request to an external random quote API.
4. The API returns the quote and author information.
5. The backend stores the quote in the SQLite database.
6. Duplicate quotes are prevented from being saved.
7. The newly fetched quote is displayed on the webpage.
8. The latest 10 saved quotes are displayed in the history section.
9. Users can copy the displayed quote using the Copy button.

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

*Note: The structure above is illustrative. Adjust the filenames to match your actual GitHub repository.*

## 🚀 Installation and Setup

Follow these steps to run QuoteSphere locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Hariezwar/QuoteGeneratorWithHistory.git
```

### 2. Navigate to the Project Folder

```bash
cd QuoteGeneratorWithHistory
```

### 3. Create a Virtual Environment (Optional)

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the Application

```bash
python app.py
```

### 6. Open in Browser

Visit:

```text
http://127.0.0.1:5000
```

The QuoteSphere application will now be available locally.

## 🗄️ Database Details

QuoteSphere uses SQLite to maintain the quote history.

The history table stores the following information:

| Field      | Description                           |
| ---------- | ------------------------------------- |
| ID         | Unique identifier for each record     |
| Quote      | Stores the generated quote            |
| Author     | Stores the quote author's name        |
| Fetched At | Stores the date and time of retrieval |

The application checks for existing quotes before inserting new records to avoid duplicates.

## 🧪 Testing and Verification

The following requirements should be checked before submission:

- [ ] A new quote is fetched when the New Quote button is clicked.
- [ ] The quote and author are displayed correctly.
- [ ] Each quote is saved in the SQLite database.
- [ ] The latest 10 quotes appear in the history section.
- [ ] Duplicate quotes are not saved.
- [ ] A friendly message appears when the external API fails.
- [ ] The application continues working after an API failure.
- [ ] Previously saved history remains available after restarting the application.
- [ ] The Copy button copies the displayed quote successfully.

## 📸 Project Screenshots

### 1. QuoteSphere – Home Page

*The initial application interface before generating a new quote.*



### 2. Random Quote Generation

*A newly fetched quote with its author displayed on the screen.*



### 3. Recent Quote History

*Displays the recently generated and saved quotes.*



### 4. Multiple Quotes Saved

*Demonstrates the history section updating as new quotes are generated.*



### 5. Copy to Clipboard

*Demonstrates the Copy button and its success message.*



### 6. Deployed Application

*QuoteSphere running successfully on Render.*



> **Screenshot instructions:** Create a `screenshots` folder in your repository and upload your screenshots using the filenames shown above. Alternatively, replace each image path with its corresponding GitHub image URL.

## ☁️ Deployment

QuoteSphere is deployed using **Render**.

🔗 **Live Application:** [https://quotegeneratorwithhistory.onrender.com](https://quotegeneratorwithhistory.onrender.com)

The deployed application allows users to access the Quote Generator directly through a web browser without running the project locally.

## 🔮 Future Enhancements

- Add categories such as Motivation, Success, Life, and Wisdom.
- Allow users to mark quotes as favourites.
- Add a search option for previously generated quotes.
- Provide social media sharing options.
- Introduce a daily quote notification feature.

## 👨‍💻 Internship Details

**Program:** VirtualWorks Full Stack Development Internship
**Task:** Task 4 – Quote Generator with History
**Project Name:** QuoteSphere – Words That Inspire
**Developer:** Hariezwar U

## 📌 Conclusion

QuoteSphere demonstrates the integration of a Flask backend with an external API, SQLite database storage, and an interactive frontend. It provides a simple way to discover inspirational quotes while maintaining a history of previously generated quotes.

---

\<p align="center">
&#x20; \<strong>✨ Discover. Inspire. Repeat. ✨\</strong>
\</p>
