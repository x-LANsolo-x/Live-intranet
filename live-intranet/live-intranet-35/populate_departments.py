import sqlite3
import csv
import re
import random
import string

def generate_login(name):
    clean_name = re.sub(r'[^a-z0-9]', '', name.lower())
    return f"{clean_name}@cu"

def generate_password():
    return ''.join(random.choices(string.ascii_letters, k=8))

db_path = '/home/nocturn/OAA/live-intranet/live-intranet-35/clubs.sqlite3'
csv_path = '/home/nocturn/OAA/live-intranet/live-intranet-35/dept_input.csv'

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

# Clear the table again just in case
cursor.execute('DELETE FROM departments')

# Add dept_id column
try:
    cursor.execute('ALTER TABLE departments ADD COLUMN dept_id TEXT')
except sqlite3.OperationalError:
    pass # Column exists

with open(csv_path, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    
    with open('/home/nocturn/OAA/live-intranet/live-intranet-35/dept_societies_credentials.txt', 'w') as creds:
        creds.write("Dept ID | Department | Login ID | Password\n")
        creds.write("-" * 100 + "\n")
        
        counter = 101
        for row in reader:
            dept = row['Department'].strip()
            if not dept: continue
            
            dept_id = f"CU2026/DEPT/{counter}"
            login_id = generate_login(dept)
            password = generate_password()
            
            cursor.execute("INSERT INTO departments (dept_id, name, login_id, password) VALUES (?, ?, ?, ?)", 
                           (dept_id, dept, login_id, password))
            
            creds.write(f"{dept_id:18} | {dept:40} | {login_id:25} | {password}\n")
            counter += 1

conn.commit()
conn.close()

print(f"Inserted {counter - 101} departments with sequential dept_ids.")
