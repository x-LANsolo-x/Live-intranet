import sqlite3
import random
import string
import csv

def generate_password(length=8):
    characters = string.ascii_letters + string.digits
    return ''.join(random.choice(characters) for i in range(length))

def generate_login_id(name):
    clean_name = name.lower().replace(' ', '').replace('-', '').replace('_', '')
    return f"{clean_name}@cu"

def update_database():
    conn = sqlite3.connect('clubs.sqlite3')
    cursor = conn.cursor()

    # Alter table to add login_id and password columns if they don't exist
    try:
        cursor.execute('ALTER TABLE Clubs ADD COLUMN login_id TEXT')
        cursor.execute('ALTER TABLE Clubs ADD COLUMN password TEXT')
    except sqlite3.OperationalError:
        # Columns might already exist
        pass

    cursor.execute('SELECT rowid, registration_name FROM Clubs')
    rows = cursor.fetchall()

    credentials = []

    for row in rows:
        rowid = row[0]
        reg_name = row[1]
        
        login_id = generate_login_id(reg_name)
        password = generate_password()
        
        cursor.execute('UPDATE Clubs SET login_id = ?, password = ? WHERE rowid = ?', (login_id, password, rowid))
        
        credentials.append([reg_name, login_id, password])

    conn.commit()
    conn.close()

    # Write to CSV
    with open('club_credentials.csv', 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['Club Name', 'Login ID', 'Password'])
        writer.writerows(credentials)

    print("Successfully updated clubs.sqlite3 and exported club_credentials.csv")

if __name__ == '__main__':
    update_database()
