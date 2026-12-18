# Expense Tracker

## Project Description

A simple JavaScript expense tracker that allows users to add expenses, organize them by category, calculate total spending, and identify the largest expense.

The original single-file application was refactored into separate JavaScript modules to improve code organization and maintainability.

## How to Run

1. Open the expense-tracker folder in a terminal.
2. Start a local HTTP server using:

   ```bash
   python3 -m http.server 8000
   ```

3. Open http://localhost:8000 in a web browser.
4. Enter an expense description, amount, and category, then click Add.
5. Press Ctrl+C in the terminal to stop the server.

Python 3 is required for this method. No additional packages are needed.

## Project Structure

- index.html - Contains the HTML structure and CSS styling.
- src/money.js - Converts amounts to cents, validates amounts, and formats currency.
- src/analysis.js - Calculates total expenses, category totals, and the largest expense.
- src/render.js - Displays expense rows and summary information.
- src/main.js - Handles user input, events, validation errors, and application state.
- .gitignore - Excludes unnecessary files from version control.
- README.md - Provides project documentation and setup instructions.

## Input Validation

The application rejects invalid amounts, zero or negative amounts, and empty descriptions. Error messages are displayed without adding invalid expenses to the table.

## Technologies Used

- HTML
- CSS
- JavaScript ES Modules
- Git and GitHub
- Python HTTP Server

## Author

Konstantine Kezevadze

IT2440 - Module 13, Assignment 1
