Here are your **clean, structured notes** on **AWS DynamoDB**, including what it is, the problem it solves, and how to use it.

---

# 🧾 **AWS DynamoDB – Notes for Quick Understanding**

---

## ✅ **What is DynamoDB?**

- **DynamoDB** is a **fully managed NoSQL database** service by AWS.
- It is **key-value** and **document-based**, designed for **high performance**, **low latency**, and **scalability**.

---

## 🧩 **What Problem Does DynamoDB Solve?**

| Problem | How DynamoDB Solves It |
|--------|-------------------------|
| Managing complex, scalable NoSQL DB infrastructure | Fully managed, no servers to provision |
| Handling millions of requests per second | Built-in **horizontal scaling** |
| Performance issues due to large datasets | **Single-digit millisecond latency** |
| Downtime or data loss risk | **Highly available**, **durable** across multiple AZs |
| Real-time apps needing fast response | DynamoDB Streams and low-latency access |
| Manual indexing for search | Built-in **Global Secondary Indexes (GSI)** & **Local Secondary Indexes (LSI)** |
| Inefficient backups and restore | **Point-in-time recovery** & **on-demand backups** |

---

## 🧠 **Key Concepts**

| Concept | Explanation |
|--------|-------------|
| **Table** | Like a collection, stores items (rows) |
| **Item** | A single record (like a row in SQL) |
| **Attribute** | A field within an item (like a column) |
| **Partition Key** | Required – used to uniquely identify each item |
| **Sort Key** | Optional – allows sorting and querying within a partition |
| **Primary Key** | Partition Key alone or Partition + Sort Key combo |
| **GSI (Global Secondary Index)** | Enables queries on other attributes besides PK/SK |
| **LSI (Local Secondary Index)** | Same PK, different SK for efficient local queries |

---

## ⚙️ **How Does DynamoDB Work?**

- You define a table with a **primary key**.
- Data is split into **partitions** based on the partition key.
- DynamoDB automatically manages scaling of partitions and throughput.

---

## 💡 **Features of DynamoDB**

| Feature | Description |
|--------|-------------|
| **Serverless** | No need to provision or manage servers |
| **On-Demand Mode** | Pay only for read/write you use |
| **Provisioned Mode** | Set read/write capacity units manually |
| **DAX (DynamoDB Accelerator)** | In-memory cache for faster response |
| **Streams** | Real-time data change tracking |
| **TTL (Time to Live)** | Automatically delete items after a time |
| **Encryption** | Data encrypted at rest with AWS KMS |
| **Backups** | On-demand + point-in-time restore |
| **Global Tables** | Multi-region, active-active replication |

---

## 🔧 **Steps to Create a DynamoDB Table (Console)**

1. Go to **AWS Console → DynamoDB → Create Table**.
2. Enter **Table Name**.
3. Set the **Primary Key** (Partition Key, and optional Sort Key).
4. Choose **Billing Mode**: On-demand (recommended for new apps).
5. Optionally configure:
   - Auto-scaling
   - TTL
   - Indexes
6. Click **Create Table**.

---

## 📌 **Use Cases**

- Real-time apps (chat, games)
- E-commerce inventory systems
- IoT device data storage
- User session management
- Shopping cart systems
- Social media app backend

---

## 🔐 **Security in DynamoDB**

- Uses **IAM roles and policies** to control access.
- **Fine-grained access control** allows control at the item/attribute level.
- Encryption at rest via **AWS KMS**.

---



## primory key is same as partitioing key to identify uniqeuly

## read write opeartions in dynamodb



create app using nodejs

EC2 (Docker node-app) and dynamodb then


AWS_ACCESS_KEY_ID=AKIAUMDDAE5ADXYN43TX
AWS_SECRET_ACCESS_KEY= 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
AWS_REGION=eu-north-1

sudo docker run --rm -d -p 80:3000 --name node-dynamo-app -e
AWS_REGION=eu-north-1 -e AWS_ACCESS_KEY_ID=AKIAUMDDAE5ADXYN43TX -
e AWS_SECRET_ACCESS_KEY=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 philippaul/nodedynamodb-demo