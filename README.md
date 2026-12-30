# SurakshitPay

**AI-Powered Digital Payment Security and Fraud Prevention Platform**

SurakshitPay is a FinTech hackathon prototype designed to help users
assess potential risks associated with digital-payment transactions
before proceeding. The current prototype provides a transaction
assessment form, stores submitted assessment records in MySQL, displays
transaction history, and includes an initial machine-learning
experimentation pipeline.

> **Prototype status:** This is an educational/hackathon prototype. It
> does not connect to UPI apps or banks, intercept or block payments,
> verify recipient identities, or confirm that a payment is fraudulent.
> Transaction records are user-submitted assessment data, not confirmed
> bank-payment history. The current ML model was trained on synthetic
> labels and is not suitable for real-world fraud decisions.

## Current features

-   React-based dashboard and navigation.
-   Transaction Safety Check form.
-   Flask REST API for receiving transaction assessment details.
-   MySQL storage for submitted transaction records.
-   Transaction History page that retrieves records from MySQL.
-   Transaction count and total submitted amount summary.
-   Search transaction history by recipient UPI ID or transaction ID.
-   Refresh transaction history.
-   Initial synthetic dataset generation and Random Forest training
    pipeline.

## Technology stack

  Layer              Technologies
  ------------------ --------------------------------------------
  Frontend           React, JavaScript (JSX), HTML5, CSS3, Vite
  Backend            Python 3.12, Flask, Flask-CORS
  Database           MySQL, `mysql-connector-python`
  Machine learning   Pandas, NumPy, Scikit-learn, Joblib
  Development        Visual Studio Code, Git

## Project structure

``` text
Surakshit_Pay/
├── frontend/
│   └── src/
│       ├── App.jsx
│       └── pages/
│           ├── TransactionHistory.jsx
│           └── TransactionHistory.css
├── backend/
│   ├── app.py
│   ├── test_db.py
│   ├── .env                 # local only; do not commit
│   ├── database/
│   │   └── db.py
│   └── venv/                # local only; do not commit
├── ai_engine/
│   ├── datasets/
│   │   └── surakshitpay_synthetic_dataset.csv
│   ├── models/
│   │   └── surakshitpay_rf_model.pkl
│   ├── generate_dataset.py
│   └── train_model.py
└── README.md
```

The exact file layout may vary slightly as development continues.
Generated datasets and model files can be large; decide whether to
commit them or use Git LFS before uploading.

## Prerequisites

-   Windows 11 (instructions below use PowerShell).
-   Python 3.12 or compatible Python 3.x.
-   Node.js and npm.
-   MySQL Server and MySQL Workbench.
-   Git.

## Setup

### 1. Clone the repository

``` powershell
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Surakshit_Pay
```

### 2. Set up the Python environment

The project currently uses the backend virtual environment for both
Flask and AI/ML packages.

``` powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install flask flask-cors mysql-connector-python python-dotenv pandas numpy scikit-learn matplotlib seaborn joblib
```

If a `requirements.txt` is added to the repository, install dependencies
with:

``` powershell
python -m pip install -r requirements.txt
```

### 3. Configure environment variables

Create `backend/.env` locally:

``` env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_LOCAL_MYSQL_PASSWORD
DB_NAME=Surakshit_Pay
```

Replace the password with your own local MySQL password. Never commit
`.env` or publish database credentials.

### 4. Create the MySQL database and table

In MySQL Workbench, run:

``` sql
CREATE DATABASE IF NOT EXISTS Surakshit_Pay;

USE Surakshit_Pay;

CREATE TABLE IF NOT EXISTS transactions (
    transaction_id INT AUTO_INCREMENT PRIMARY KEY,
    recipient_upi VARCHAR(100) NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    transaction_type VARCHAR(50),
    is_new_recipient BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

The Flask database connection is implemented in
`backend/database/db.py`. Test it from the `backend` directory:

``` powershell
python test_db.py
```

### 5. Start the Flask backend

From the `backend` directory, with the virtual environment activated:

``` powershell
python app.py
```

The backend is configured to run at:

``` text
http://127.0.0.1:5000
```

### 6. Start the React frontend

Open a second terminal:

``` powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, typically:

``` text
http://localhost:5173
```

Keep both the Flask and frontend terminals running while using the
application.

## Current API endpoints

  ----------------------------------------------------------------------------
  Method                  Endpoint                     Purpose
  ----------------------- ---------------------------- -----------------------
  GET                     `/`                          Backend status message

  GET                     `/health`                    Basic backend health
                                                       response

  POST                    `/api/analyze-transaction`   Validates and stores
                                                       submitted transaction
                                                       assessment details

  GET                     `/api/transactions`          Retrieves transaction
                                                       records for the history
                                                       page
  ----------------------------------------------------------------------------

### Example transaction submission

`POST /api/analyze-transaction`

``` json
{
  "recipient": "example@upi",
  "amount": 5000,
  "transaction_type": "Person to Person",
  "new_recipient": true
}
```

A successful response indicates that the submitted assessment record was
stored. It does **not** indicate that a real UPI payment was made or
that AI fraud detection has been performed.

## Initial AI/ML experimentation

The `ai_engine` folder currently contains:

-   `generate_dataset.py` --- generates 5,000 synthetic transaction
    records.
-   `train_model.py` --- preprocesses the categorical transaction type,
    trains a Random Forest classifier, evaluates it, and saves a model
    file.

### Dataset fields

-   `amount`
-   `transaction_hour`
-   `is_new_recipient`
-   `transactions_last_hour`
-   `average_amount`
-   `amount_deviation`
-   `recipient_risk_reports`
-   `transaction_type`
-   `is_fraud` (synthetically generated target label)

Run the scripts from the `ai_engine` directory:

``` powershell
python generate_dataset.py
python train_model.py
```

### Initial training result

The first training run produced the following results on a stratified
20% test split:

  Metric                    Result
  ----------------------- --------
  Accuracy                  0.8810
  ROC-AUC                   0.5696
  Fraud-class precision       0.09
  Fraud-class recall          0.07
  Fraud-class F1-score        0.08

Confusion matrix (rows = actual class; columns = predicted class):

``` text
[[876, 52],
 [ 67,  5]]
```

These results show that the initial model performs poorly at identifying
the synthetic minority fraud class. The accuracy is misleading because
the classes are imbalanced. The model is saved for experimentation only
and must not be used to make real payment-security decisions.

The synthetic dataset and its labels are generated from simulation
rules. They are not verified real-world fraud observations, so these
results must not be represented as evidence of real-world fraud
detection capability. Planned work includes dataset analysis, obtaining
suitable documented data, model comparison, better validation, and only
then integration of a prediction API.

## Security and privacy notes

-   Never request, collect, store, or transmit UPI PINs, OTPs,
    passwords, or other payment authentication secrets.
-   Do not commit `.env`, database passwords, private keys, or personal
    transaction data.
-   Use only synthetic or appropriately authorised and anonymised data
    for development and demonstrations.
-   The current prototype does not access bank accounts or
    payment-provider systems.
-   A new or unfamiliar recipient alone is not proof of fraud.
-   Do not use the current synthetic-data model for real-world
    transaction blocking, warnings, or financial decisions.

## Roadmap

-   [x] Create React dashboard and transaction assessment interface.
-   [x] Set up Flask backend.
-   [x] Create MySQL database and transaction table.
-   [x] Connect Flask to MySQL.
-   [x] Store submitted transaction assessment records.
-   [x] Display stored records in the React Transaction History page.
-   [x] Generate an initial synthetic dataset.
-   [x] Train and evaluate an initial Random Forest baseline.
-   [ ] Analyse and improve the training data and evaluation
    methodology.
-   [ ] Compare suitable machine-learning baselines.
-   [ ] Build and test a prediction module.
-   [ ] Integrate validated risk predictions with Flask and React.
-   [ ] Store risk assessment outputs separately from submitted
    transaction records.
-   [ ] Add user authentication, authorisation, and per-user data
    access.
-   [ ] Develop and validate QR and scam-message analysis modules.

## Project status

SurakshitPay is under active development as a hackathon prototype.
Features listed as completed describe the current development state;
roadmap items are planned and are not yet implemented.

## License

No license has been specified yet. Add a license file before inviting
reuse or contributions.
