import csv

input_file = '/home/nocturn/OAA/live-intranet/live-intranet-35/dept_input.csv'
output_file = '/home/nocturn/OAA/live-intranet/live-intranet-35/dept_input_unique.csv'

unique_departments = set()
rows_to_keep = []

with open(input_file, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    fieldnames = reader.fieldnames
    
    for row in reader:
        dept = row['Department'].strip()
        if dept not in unique_departments:
            unique_departments.add(dept)
            # Set Coordinator (status) to active
            row['Coordinator'] = 'active'
            rows_to_keep.append(row)

with open(output_file, 'w', encoding='utf-8', newline='') as f:
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(rows_to_keep)

print(f"Processed {len(rows_to_keep)} unique departments.")
