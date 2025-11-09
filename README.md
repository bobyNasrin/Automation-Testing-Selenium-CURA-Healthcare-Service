# 🧪 Automation Testing of CURA Healthcare Service using Selenium  

## 📋 Project Overview  
This project focuses on automating the functional test cases of the **CURA Healthcare Service** web application using **Selenium WebDriver**.  
The purpose of this project is to ensure that the **appointment booking and management functionalities** of the CURA Healthcare Service website work as expected under various scenarios.  

The automation framework is built using **Java**, **Selenium WebDriver**, **TestNG**, and **Maven**, following the **Page Object Model (POM)** design pattern to enhance reusability and maintainability.

---

## 🎯 Objectives  
- Automate the key workflows of the CURA Healthcare Service application.  
- Validate critical functionalities such as login, appointment booking, and confirmation.  
- Build a scalable and maintainable automation framework using POM.  
- Generate detailed HTML reports for test execution results.

---

## 🧰 Tools & Technologies  
| Category | Tools/Technologies |
|-----------|-------------------|
| Programming Language | Java |
| Automation Tool | Selenium WebDriver |
| Testing Framework | TestNG |
| Build Tool | Maven |
| Design Pattern | Page Object Model (POM) |
| Reporting | Extent Reports / Allure Reports |
| IDE | IntelliJ IDEA / Eclipse |

---

## 🔍 Test Scenarios Covered  
### 1. Login Functionality  
- Verify login with valid credentials.  
- Verify error message for invalid credentials.  

### 2. Appointment Booking  
- Select facility (e.g., Tokyo CURA Healthcare Center).  
- Check/uncheck hospital readmission.  
- Choose healthcare program (Medicare/Medicaid/None).  
- Select visit date and add comments.  
- Verify successful appointment confirmation message.  

### 3. Logout Functionality  
- Validate logout from the application and redirection to the login page.  

---

## ⚙️ Framework Structure  

---

## 🧾 Sample Test Flow  
1. Launch the browser and navigate to [CURA Healthcare Service](https://katalon-demo-cura.herokuapp.com/).  
2. Click on **“Make Appointment”**.  
3. Log in using valid credentials.  
4. Fill in appointment details (facility, program, date, comments).  
5. Submit the form.  
6. Verify appointment confirmation.  
7. Log out and close the browser.  

---

## 🧠 Key Features  
- Selenium WebDriver integration with Java  
- TestNG for test case management and assertions  
- Page Object Model (POM) for better structure and reusability  
- Maven for dependency management and build execution  
- HTML reporting for detailed test results  

---

## 🚀 How to Run Tests  
### Prerequisites  
- Install **Java JDK (v8 or above)**  
- Install **Maven**  
- Install **TestNG plugin** in your IDE (if applicable)  
- Clone the repository:  
  ```bash
  git clone https://github.com/bobyNasrin/Automation-Testing-Selenium-CURA-Healthcare-Service.git
  cd Automation-Testing-Selenium-CURA-Healthcare-Service


