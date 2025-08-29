
# ✅ **AWS RDS - Relational Database Service**

---

### 📌 **What Problem Does RDS Solve?**
Managing a database server manually is complex:
- You need to install the database, manage updates, take backups, handle crashes, scaling, and performance tuning.

**💡 RDS solves this by providing:**
- A **managed database service**.
- AWS takes care of **provisioning, backups, patching, scaling**, and **replication** for high availability.

---

### 🔧 **What is RDS?**
**Amazon RDS** (Relational Database Service) is a **managed service** that makes it easy to **set up, operate, and scale relational databases** in the cloud.

It is **PaaS (Platform as a Service)**.

---

### 🧠 **Supported Database Engines**
| Engine          | Notes |
|------------------|--------|
| MySQL           | Open-source, popular choice |
| PostgreSQL      | Advanced, open-source |
| MariaDB         | Fork of MySQL |
| Oracle          | Enterprise-grade |
| Microsoft SQL Server | Enterprise |
| Amazon Aurora   | AWS-built, faster than MySQL/PostgreSQL |

---

### 🎯 **Key Features of RDS**
- **Automated Backups**
- **Automatic Software Patching**
- **Read Replicas** for performance & scalability
- **Multi-AZ Deployment** for high availability
- **Monitoring & Metrics** via CloudWatch
- **Encryption** at rest and in transit
- **Scaling** vertically (change instance size)

---

### 🏆 **Benefits**
| Feature | Benefit |
|--------|---------|
| **Fully Managed** | AWS handles admin tasks |
| **Scalable** | Change instance type & storage |
| **Highly Available** | Multi-AZ setup |
| **Secure** | IAM roles, VPC, encryption |
| **Cost-effective** | Pay-as-you-go |

---

### 🔐 **Security in RDS**
- Use **IAM** for access control.
- Place RDS in a **VPC** for isolation.
- Use **Security Groups** to control inbound/outbound DB traffic.
- Support for **KMS encryption**.

---

### ⚙️ **How RDS Works (Flow)**

```
User/App → Connects via JDBC/ODBC → RDS Instance (in VPC) → Database Engine (like MySQL)
```

---

### 🛠️ **Steps to Create an RDS Instance**

1️⃣ Go to **AWS Console → RDS**  
2️⃣ Click **Create database**  
3️⃣ Choose **Standard create**  
4️⃣ Choose a **Database Engine** (e.g., MySQL)  
5️⃣ Select **Free Tier** (if testing)  
6️⃣ Set DB Instance Identifier (e.g., `mydb`)  
7️⃣ Set Master Username & Password  
8️⃣ Choose Instance type (e.g., `db.t3.micro`)  
9️⃣ Set **Storage** (e.g., 20 GB)  
🔟 Choose **VPC & Subnet group**  
🔐 Configure **Security Group** (open port 3306 for MySQL)  
1️⃣1️⃣ Choose **Public Access** = Yes (if connecting from your laptop)  
1️⃣2️⃣ Enable/disable **automated backups**  
1️⃣3️⃣ Click **Create database**

🕐 Wait a few minutes for creation to complete.

---

### 💡 **How to Connect to RDS**
- Use tools like **MySQL Workbench**, **pgAdmin**, or any DB client.
- Use the **endpoint** given in the RDS instance details.
- Example:  
  ```
  Host: mydb.abc123.rds.amazonaws.com  
  Port: 3306  
  User: admin  
  Password: your_password
  ```

---

### 📝 **Important Points**
- You can't SSH into RDS, it's **not a server**, it’s a managed DB service.
- **Always place RDS in a private subnet** in production for security.
- Use **Multi-AZ** for high availability.
- Use **Read Replicas** to distribute read traffic.

---

### 🧠 **Do You Know?**
- **Amazon Aurora**, under RDS, is 5x faster than MySQL and offers automatic failover.
- You can take **manual snapshots** and **restore** a DB anytime.





---

# 🔗 **Connecting EC2 to RDS using Docker**

---

### 🧩 **Objective:**
Deploy a Node.js app (containerized) on an EC2 instance that connects to an RDS MySQL database.

---

## ✅ **Step-by-Step Guide**

---

### 🖥️ **1. Launch EC2 Instance**
- Choose **Amazon Linux 2 AMI (Free tier eligible)**.
- Choose an **instance type** (e.g., `t2.micro`).
- Configure security group to:
  - Allow **HTTP (80)** and **SSH (22)**.
- Launch the instance and connect using SSH.

---

### 🐳 **2. Install & Start Docker on EC2**

```bash
sudo yum install docker -y
sudo systemctl start docker
```

---

### 📦 **3. Pull Docker Image**

```bash
sudo docker pull philippaul/node-mysql-app:02
```

Check if image is pulled:

```bash
sudo docker images
```

---

### 🛠️ **4. Run Docker Container with RDS Connection**

Replace the below values with **your RDS details**:

```bash
sudo docker run --rm -p 80:3000 \
  -e DB_HOST="database-1.c9csk6qsebmd.eu-north-1.rds.amazonaws.com" \
  -e DB_USER="admin" \
  -e DB_PASSWORD="abcd1234" \
  -d philippaul/node-mysql-app:02
```

📝 This command:
- Maps port `3000` inside the container to port `80` on the EC2 instance.
- Passes **RDS host**, **user**, and **password** as environment variables.

---

### 🌐 **5. Access the Application in Browser**

- Open your browser and visit:
  ```
  http://<EC2_Public_IP>/
  ```

  Example:
  ```
  http://51.20.85.113/
  ```

> Use your EC2’s public IPv4 address.

---

### 🛢️ **6. Query Data from RDS via EC2 (MySQL CLI)**

Run MySQL client container from EC2 to interact with the database:

```bash
sudo docker run -it --rm mysql:8.0 mysql \
  -h database-1.c9csk6qsebmd.eu-north-1.rds.amazonaws.com \
  -u admin -p
```

After entering the password (`abcd1234`), run:

```sql
SHOW DATABASES;
USE my_app_db;
SELECT * FROM contacts;
```

You’ll see the data returned from the RDS database.

---

### 🔐 **Important: RDS Security Group Configuration**

✅ **Ensure RDS Security Group allows inbound traffic** on port **3306** from:
- The **public IP** of your EC2 instance **OR**
- The **security group** attached to your EC2 instance.

> Otherwise, the EC2 will not be able to connect to RDS.

---

### 🧠 **Recap**

| Step | Action |
|------|--------|
| 1 | Launch EC2 & SSH into it |
| 2 | Install Docker |
| 3 | Pull the app image |
| 4 | Run Docker container with RDS env vars |
| 5 | Access app via EC2 public IP |
| 6 | Query RDS using Dockerized MySQL client |
| 7 | Ensure RDS security group is correctly set |

