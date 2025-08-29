# **Nginx Reverse Proxy & Server Configuration Guide**

## **Understanding Nginx as a Reverse Proxy**
Imagine Nginx as a traffic cop for websites. When multiple users access a website simultaneously, Nginx efficiently manages the requests, ensuring the website runs smoothly without overloading the backend servers.

---

## **Setting Up Nginx on an EC2 Instance**
### **1. Create and Connect to an EC2 Instance**
1. Launch an **EC2 instance** on AWS.
2. Connect to the instance using SSH:
   ```sh
   ssh -i your-key.pem ec2-user@your-instance-ip
   ```

### **2. Install and Start Nginx**
```sh
sudo yum install nginx -y  # Install Nginx
sudo systemctl start nginx  # Start Nginx service
sudo systemctl status nginx  # Check if Nginx is running
```

### **3. Verify Nginx Installation**
- Open a browser and visit `http://<EC2_PUBLIC_IP>/`.
- You should see the default Nginx welcome page.

### **4. Exploring Nginx Configuration**
```sh
cd /etc/nginx  # Navigate to Nginx configuration folder
ls  # List available configuration files
```

---

## **Configuring a Custom Website in Nginx**
### **1. Create a Custom Website Directory**
```sh
cd /usr/share/nginx/html/  # Navigate to the default web directory
sudo rm -rf *  # Remove the default Nginx page
sudo mkdir example.com  # Create a directory for the website
cd example.com
sudo vi index.html  # Create an HTML file for the website
```

**Example `index.html`:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>My Nginx Page</title>
</head>
<body>
    <h1>This is a profile page, Akshay</h1>
</body>
</html>
```

### **2. Configure Nginx to Serve the Custom Website**
1. Navigate to the Nginx configuration directory:
   ```sh
   cd /etc/nginx/
   sudo cp nginx.conf nginx.conf_bkp  # Take a backup
   sudo rm nginx.conf  # Remove the default config
   sudo vi nginx.conf  # Create a new config file
   ```

2. Add the following configuration:
   ```nginx
   events {}
   
   http {
       server {
           listen 80;
           server_name _;
           root /usr/share/nginx/html/example.com/;
           index index.html;
       }
   }
   ```

3. Check the configuration syntax:
   ```sh
   sudo nginx -t
   ```
4. Reload Nginx to apply changes:
   ```sh
   sudo systemctl reload nginx.service
   ```

### **3. Hosting Multiple Websites on Nginx**
If you want to host another website, follow these steps:
1. Create another directory inside `/usr/share/nginx/html/`:
   ```sh
   cd /usr/share/nginx/html/
   sudo mkdir mysimplewebsite
   ```
2. Create a new `index.html` file inside `mysimplewebsite`.
3. Modify `nginx.conf` to include both websites:
   ```nginx
   events {}
   
   http {
       include mime.types;  # Enable external CSS and file types
   
       server {
           listen 80;
           server_name _;
           root /usr/share/nginx/html/example.com/;
           index index.html;
       }
   
       server {
           listen 80;
           server_name _;
           root /usr/share/nginx/html/mysimplewebsite/;
           index index.html;
       }
   }
   ```
4. Restart Nginx:
   ```sh
   sudo systemctl restart nginx.service
   ```

---

## **Configuring a Custom Domain**
1. **Purchase a domain** from a provider like **Hostinger**.
2. **Point the domain to your EC2 public IP**:
   - Go to your domain provider’s **DNS settings**.
   - Set an `A Record` pointing to your **EC2 Public IP**.
3. **Your website is now accessible using the domain name.**

---

## **Configuring Error Pages and Logs**
### **1. Create a Custom Error Page**
1. Create a directory for error pages:
   ```sh
   cd /usr/share/nginx/html/
   sudo mkdir error_files
   ```
2. Create a `404.html` file inside `error_files`.

3. Modify `nginx.conf` to include error handling:
   ```nginx
   http {
       include mime.types;
       
       server {
           listen 80;
           error_page 404 /error_files/404.html;
           
           location / {
               try_files $uri $uri/ =404;
           }
           root /usr/share/nginx/html/example.com/;
       }
   }
   ```
4. Reload Nginx:
   ```sh
   sudo systemctl reload nginx.service
   ```

### **2. Checking Logs for Debugging**
Nginx logs can be found in:
```sh
cd /var/log/nginx/
```
- `access.log` → Logs of incoming requests
- `error.log` → Logs errors and issues

To view logs:
```sh
sudo less /var/log/nginx/error.log
sudo less /var/log/nginx/access.log
```

---

## **Enabling HTTPS with SSL Certificate**
### **1. Install Certbot for SSL/TLS Encryption**
```sh
sudo yum install certbot python3-certbot-nginx -y
```

### **2. Stop Nginx Before Generating Certificate**
```sh
sudo systemctl stop nginx.service
```

### **3. Generate an SSL Certificate**
Replace `your-domain.com` with your actual domain:
```sh
sudo certbot certonly --standalone -d your-domain.com
```

### **4. Start Nginx Again**
```sh
sudo systemctl start nginx.service
```

Your website is now secured with HTTPS! 🎉

---

## **Custom Port Configuration (e.g., Port 8080)**
1. Modify `nginx.conf`:
   ```nginx
   server {
       listen 8080;
       server_name _;
       root /usr/share/nginx/html/example.com/;
       index index.html;
   }
   ```
2. Update AWS Security Group to allow traffic on port `8080`.
3. Restart Nginx:
   ```sh
   sudo systemctl restart nginx.service
   ```
4. Access your website using `http://your-domain.com:8080/`.

---

## **Conclusion**
This guide provides a comprehensive overview of **setting up and configuring Nginx** as a **reverse proxy, static web server, and load balancer** on an **AWS EC2 instance**. With **HTTPS, error handling, and multiple domain configurations**, your web server is now production-ready! 🚀



//What is Nginx Reverse Proxy?
### **What is Nginx Reverse Proxy?**  
An **Nginx Reverse Proxy** is when Nginx sits **between clients (users) and backend servers**, forwarding client requests to the appropriate backend service. Instead of clients directly communicating with backend servers, they interact with **Nginx**, which then fetches data from the backend and responds to the client.  

🛠 **Example Flow:**  
1️⃣ User requests `https://example.com`  
2️⃣ Nginx receives the request and forwards it to a backend server (`http://backend:5000`)  
3️⃣ The backend processes the request and responds to Nginx  
4️⃣ Nginx sends the final response to the user  

---

### **What Problems Does Nginx Reverse Proxy Solve?**  

#### ✅ **1. Load Balancing (Distributes Traffic Efficiently)**
- If you have multiple backend servers, Nginx can **distribute incoming traffic** among them.  
- Prevents overloading a single server and ensures **better performance**.  
- **Example:**  
  - Nginx can route requests to `Server A`, `Server B`, or `Server C` based on load.  

#### ✅ **2. Hides Backend Servers (Security)**
- Clients **never directly interact** with backend servers, preventing direct access.  
- Attackers **cannot see the actual backend IP addresses**, reducing security risks.  

#### ✅ **3. Caching (Improves Performance)**
- Nginx can **cache static and dynamic content**, reducing load on backend servers.  
- Example: Frequently accessed API responses or images can be stored and served quickly.  

#### ✅ **4. SSL Termination (Handles HTTPS)**
- Nginx can handle **SSL/TLS encryption**, reducing the load on backend servers.  
- Backend servers can run with plain `HTTP`, while Nginx manages `HTTPS`.  
- **Example:**  
  - Client → `HTTPS` → **Nginx (SSL Decryption)** → `HTTP` → Backend  

#### ✅ **5. Request Routing (Multiple Services on One Domain)**
- Allows hosting **multiple services or applications** on a **single domain**.  
- Example:  
  - `/api` → Backend API Server  
  - `/app` → React/Angular Frontend  
  - `/admin` → Admin Dashboard  

#### ✅ **6. Protection Against DDoS Attacks**
- Since Nginx acts as a middle layer, it can **block suspicious requests** and prevent server overload.  
- Example: Rate limiting to restrict **too many requests from a single IP**.  

---

### **Real-World Example**  
A company runs:  
- A **React frontend** (`https://example.com`)  
- A **Django API** (`https://example.com/api`)  
- A **Node.js microservice** (`https://example.com/chat`)  

With **Nginx as a reverse proxy**, users don't need to know the backend structure. They just access `https://example.com`, and Nginx intelligently routes requests to the correct backend service.

---

🔹 **Conclusion:** Nginx reverse proxy helps with **performance, security, scalability, and ease of deployment** for modern web applications. 🚀