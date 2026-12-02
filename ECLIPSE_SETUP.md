# How to Open and Run in Eclipse IDE

This project is fully configured as an **Eclipse Java Project**. You can import and run it with 1 click directly inside Eclipse.

---

## 🚀 Steps to Run in Eclipse

### Step 1: Import Project into Eclipse
1. Open **Eclipse IDE**.
2. Click **File** $\rightarrow$ **Import...**
3. Select **General** $\rightarrow$ **Existing Projects into Workspace** and click **Next**.
4. In **Select root directory**, click **Browse...** and select:
   ```text
   C:\Users\LENOVO\Downloads\Antiragging\Antiragging
   ```
5. You will see **IARE-AntiRagging-Portal** checked in the Projects list.
6. Click **Finish**.

---

### Step 2: Run the Project
Choose either of these easy options:

#### Option A: Run `MainApplication.java`
1. In the **Package Explorer** or **Project Explorer**, expand:
   `IARE-AntiRagging-Portal` $\rightarrow$ `src` $\rightarrow$ `com.iare.antiragging`
2. Right-click on **`MainApplication.java`**
3. Select **Run As** $\rightarrow$ **Java Application** (or press `Alt + Shift + X, J`).

#### Option B: Use the Pre-configured Launch Profile
1. Click the dropdown arrow next to the green **Run** button $\blacktriangleright$ on the Eclipse top toolbar.
2. Select **`IARE-AntiRagging-Portal`**.

---

## 🎯 What Happens When You Run
- The Eclipse Console will display:
  ```text
  🛡️  IARE Anti-Ragging Portal - Eclipse Java Launcher
  [Eclipse Launcher] Starting server backend & React frontend...
  🚀 IARE Anti-Ragging Portal Server running on port 5000
  [Eclipse Launcher] Automatically launching browser at http://localhost:5000 ...
  ```
- Your default web browser will automatically open: **[http://localhost:5000](http://localhost:5000)**.
- To stop the server at any time, just click the red square **Terminate** button in the Eclipse Console tab.
