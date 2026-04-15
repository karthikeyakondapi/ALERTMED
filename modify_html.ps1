$file = "public\index.html"
$content = [System.IO.File]::ReadAllText($file, [System.Text.Encoding]::UTF8)

# Find the position to insert
$searchString = '<div class="card">' + "`n" + '            <h3>Today'
$insertPos = $content.IndexOf($searchString)

if ($insertPos -eq -1) {
    Write-Host "Error: Could not find insertion point"
    exit 1
}

$addMedicineForm = @"
          <div class="card">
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

"@

# Insert the form
$newContent = $content.Insert($insertPos, $addMedicineForm)

# Write back
[System.IO.File]::WriteAllText($file, $newContent, [System.Text.Encoding]::UTF8)
Write-Host "HTML file modified successfully!"
