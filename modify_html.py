#!/usr/bin/env python3
"""
Script to modify index.html to add the Add Medicine form
"""

with open('public/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the reminders section
reminders_start = content.find('<div id="reminders" class="section">')
dashboard_start = content.find('<div class="dashboard-grid" style="margin-top:20px;">', reminders_start)
first_card_start = content.find('<div class="card">', dashboard_start)

# Insert the new Add Medicine card before the Today's Medicines card
add_medicine_form = '''          <div class="card">
            <h3>Add Medicine</h3>
            <form id="addMedicineForm" onsubmit="addNewMedicine(event)">
              <div class="form-row">
                <label for="medicineName">Medicine Name</label>
                <input type="text" id="medicineName" placeholder="e.g. Aspirin 500mg" required />
              </div>
              <div class="form-row">
                <label for="medicineTime">Time</label>
                <input type="time" id="medicineTime" required />
              </div>
              <button type="submit" class="guardian-call" style="width: 100%; margin-top: 10px;">➕ Add Medicine</button>
            </form>
          </div>

'''

# Insert the form before the first card
modified_content = content[:first_card_start] + add_medicine_form + content[first_card_start:]

# Write the modified content back
with open('public/index.html', 'w', encoding='utf-8') as f:
    f.write(modified_content)

print("HTML file modified successfully!")
