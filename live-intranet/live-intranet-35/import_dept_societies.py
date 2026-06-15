import sqlite3
import csv
import random
import string
import re

db_path = '/home/nocturn/OAA/live-intranet/live-intranet-35/clubs.sqlite3'
csv_path = '/home/nocturn/OAA/live-intranet/live-intranet-35/dept_input.csv'

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

def generate_login(name):
    # Keep only alphanumeric characters and lowercase it
    clean_name = re.sub(r'[^a-z0-9]', '', name.lower())
    return f"{clean_name}@cu"

def generate_password():
    # 8 random letters (uppercase and lowercase)
    return ''.join(random.choices(string.ascii_letters, k=8))

# Read CSV and process
with open(csv_path, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    
    with open('/home/nocturn/OAA/live-intranet/live-intranet-35/dept_societies_credentials.txt', 'w') as creds:
        creds.write("Registration Name | Login ID | Password\n")
        creds.write("-" * 80 + "\n")
        
        for row in reader:
            reg_name = row['Registration Name'].strip()
            if not reg_name:
                continue
                
            reg_code = row['Registration Code'].strip()
            fac_champion = row['Faculty Advisor Name'].strip()
            contact = row['Faculty Co Mobile'].strip()
            if contact.lower() == 'null': contact = ''
            
            email = row['Faculty Advisor Email'].strip()
            cluster_dept = row['Department'].strip()
            
            sec_name = row['Secretary Name'].strip()
            sec_email = row['Secretary Email'].strip()
            
            jt_sec_name = row['Joint Secretary Name'].strip()
            jt_sec_email = row['Joint Secretary Email'].strip()
            
            # 1. Insert into Clubs table
            # Check if exists
            cursor.execute("SELECT registration_name FROM Clubs WHERE registration_name = ?", (reg_name,))
            if cursor.fetchone():
                cursor.execute("""
                    UPDATE Clubs SET 
                        registration_code=?, faculty_champion=?, contact_number=?, 
                        email_id=?, cluster_department=?, secretary=?, secretary_email=?, 
                        jt_secretary=?, jt_sec_email=?
                    WHERE registration_name=?
                """, (reg_code, fac_champion, contact, email, cluster_dept, sec_name, sec_email, jt_sec_name, jt_sec_email, reg_name))
            else:
                cursor.execute("""
                    INSERT INTO Clubs (
                        registration_code, registration_name, faculty_champion, contact_number, 
                        email_id, cluster_department, secretary, secretary_email, 
                        jt_secretary, jt_sec_email, approved_budget, spent_budget
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0.0, 0.0)
                """, (reg_code, reg_name, fac_champion, contact, email, cluster_dept, sec_name, sec_email, jt_sec_name, jt_sec_email))
                
            # 2. Insert into departments table
            cursor.execute("SELECT id, login_id, password FROM departments WHERE name = ?", (reg_name,))
            dept_row = cursor.fetchone()
            
            if dept_row:
                login_id = dept_row[1]
                password = dept_row[2]
            else:
                login_id = generate_login(reg_name)
                password = generate_password()
                cursor.execute("INSERT INTO departments (name, login_id, password) VALUES (?, ?, ?)", (reg_name, login_id, password))
            
            creds.write(f"{reg_name:40} | {login_id:25} | {password}\n")

conn.commit()
conn.close()

print("Department societies imported into Clubs and departments tables.")
print("Credentials saved to dept_societies_credentials.txt")
