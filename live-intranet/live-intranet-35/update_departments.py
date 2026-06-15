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

# 1. Remove department data from Clubs table
# The departments we inserted had their cluster_department set to the Department name.
# Or we can just delete everything that's in dept_input from Clubs
cursor.execute("SELECT registration_name FROM Clubs")
existing_clubs = [row[0] for row in cursor.fetchall()]

# 2. Add columns to departments table if they don't exist
columns_to_add = [
    ("registration_code", "TEXT"),
    ("coordinator", "TEXT"),
    ("faculty_co_mobile", "TEXT"),
    ("registration_name", "TEXT"),
    ("faculty_advisor_name", "TEXT"),
    ("faculty_advisor_email", "TEXT"),
    ("faculty_co_advisor_name", "TEXT"),
    ("faculty_co_advisor_email", "TEXT"),
    ("secretary_name", "TEXT"),
    ("secretary_email", "TEXT"),
    ("joint_secretary_name", "TEXT"),
    ("joint_secretary_email", "TEXT"),
    ("session", "TEXT")
]

for col_name, col_type in columns_to_add:
    try:
        cursor.execute(f"ALTER TABLE departments ADD COLUMN {col_name} {col_type}")
    except sqlite3.OperationalError:
        pass # Column exists

# Read the unique CSV
with open(csv_path, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    
    with open('/home/nocturn/OAA/live-intranet/live-intranet-35/dept_societies_credentials.txt', 'w') as creds:
        creds.write("Department | Login ID | Password\n")
        creds.write("-" * 80 + "\n")
        
        for row in reader:
            dept = row['Department'].strip()
            if not dept: continue
            
            # Delete from Clubs just in case
            cursor.execute("DELETE FROM Clubs WHERE registration_name = ?", (row['Registration Name'].strip(),))
            
            # Check if department exists in departments table
            cursor.execute("SELECT id, login_id, password FROM departments WHERE name = ?", (dept,))
            dept_row = cursor.fetchone()
            
            login_id = ""
            password = ""
            if dept_row:
                login_id = dept_row[1]
                password = dept_row[2]
            else:
                login_id = generate_login(dept)
                password = generate_password()
                cursor.execute("INSERT INTO departments (name, login_id, password) VALUES (?, ?, ?)", (dept, login_id, password))
            
            creds.write(f"{dept:40} | {login_id:25} | {password}\n")
            
            # Update department details
            cursor.execute("""
                UPDATE departments SET 
                    registration_code=?, coordinator=?, faculty_co_mobile=?, 
                    registration_name=?, faculty_advisor_name=?, faculty_advisor_email=?, 
                    faculty_co_advisor_name=?, faculty_co_advisor_email=?, 
                    secretary_name=?, secretary_email=?, joint_secretary_name=?, 
                    joint_secretary_email=?, session=?
                WHERE name=?
            """, (
                row['Registration Code'], row['Coordinator'], row['Faculty Co Mobile'],
                row['Registration Name'], row['Faculty Advisor Name'], row['Faculty Advisor Email'],
                row['Faculty Co-Advisor Name'], row['Faculty Co-Advisor Email'],
                row['Secretary Name'], row['Secretary Email'], row['Joint Secretary Name'],
                row['Joint Secretary Email'], row['Session'], dept
            ))

conn.commit()
conn.close()

print("Removed departments from Clubs and updated departments table.")
