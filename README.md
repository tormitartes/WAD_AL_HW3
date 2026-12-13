# wad-hw4

## How to run the app locally  

### 1. Install dependencies  

From the repository root run:  
```npm install```  
If PowerShell blocks `npm.ps1`, use npm.cmd instead of `npm`.  

### 2. Create the PostgreSQL database  

Open PowerShell and check whether PostgreSQL is accepting connections:  
```powershell
& 'C:\Program Files\PostgreSQL\18\bin\pg_isready.exe' -h localhost -p 5432
```
If you see `accepting connections`, continue with the setup. If you see `no response` ask AI for help.  

Once the server is accepting connection, run this command:  
```powershell
& 'C:\Program Files\PostgreSQL\18\bin\psql.exe' -h localhost -p 5432 -U postgres -d postgres -W
```
Adjust the installation path if needed.  

Enter the password for the PostgresSQL admin account `postgres`. When you see the `postgres=#` prompt, run these command one at a time:  
```sql
CREATE ROLE wad_hw4_app LOGIN;
\password wad_hw4_app
CREATE DATABASE wad_hw4 OWNER wad_hw4_app;
```  
Rememember the password you set for `wad_hw4_app`, you will need it later. Type `\q` to return to PowerShell.  

### 3. Configure the environment  

Create a new file `.env` next to `package.json` with a following content:  
```dotenv
PGHOST=127.0.0.1
PGPORT=5432
PGDATABASE=wad_hw4
PGUSER=wad_hw4_app
PGPASSWORD="your-database-password"
JWT_SECRET=your-generated-secret
```

Replace `PGPASSWORD` with the password you set in the previous step.  
Replace `JWT_Secret` with a value you get from a following command:  
```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Keep `.env` local. It contains your database password and JWT signing secret. DO NOT push it to GitHub!  

### 4. Start the backend and frontend  

In one terminal, start the backend:  
```sh
node --env-file=.env server.js
```

In a second terminal, start the Vue frontend:  
```sh
npm run dev
```  

Open the URL printed by Vite (second terminal). The login page opens of you are signed out.  

### 5. Create a test account  

Create a local test account with PowerShell:  
```powershell
Invoke-RestMethod -Method Post `
  -Uri 'http://localhost:3000/api/signup' `
  -ContentType 'application/json' `
  -Body '{"email":"test@example.com","password":"Testaccount_123"}'
```

Sign in on the Vue login page with `test@example.com` and `Testkonto_123`.
