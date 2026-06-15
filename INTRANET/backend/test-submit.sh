#!/bin/bash

# Department Submission
curl -X POST "http://localhost:5005/api/approval-forms/submit" \
-H "Content-Type: application/json" \
-d '{
    "entryReceivedDate": "2026-06-15",
    "entryRegNum": "DEPT-123",
    "entryActivityId": "ACT-DEPT-001",
    "entryEntityType": "Departmental Society",
    "entryEntityName": "CSE-3RD YEAR",
    "entryEventName": "Coding Competition : Code Wave Series [For Advance Learners ] ",
    "entryEventType": "Core",
    "entryEventCategory": "Department Competition",
    "entryOrganizedBy": "CSE-3RD YEAR",
    "entryVenue": "Block A - Lab 1",
    "entryDateTime": "5.9.2026",
    "entryTechSkill": "Yes",
    "entryOtherSkill": "No",
    "entrySdg": "Goal 4",
    "entryUgc": "1. Digital and Technological Skills",
    "entryEventMode": "Offline",
    "entryOutcome": "Students learned advanced algorithms",
    "entryParticipantsCount": "50",
    "entryDescription": "Test Department Event",
    "entryCoordName": "Dr. Admin",
    "entryCoordEid": "E999",
    "entryCoordEmail": "admin@cu",
    "entryCoordDesignation": "Professor",
    "entryCoordContact": "9876543210",
    "entryPartInternal": true,
    "entryFundDept": true,
    "entryGuestName": "Jane Doe",
    "entryGuestAffil": "Google",
    "entryBudgApproved": "1000",
    "entryBudgUsed": "200",
    "entryBudgBalance": "800",
    "entryBudgRequired": "100"
}'

echo ""
echo "-----------------------------------"

# Club Submission
curl -X POST "http://localhost:5005/api/approval-forms/submit" \
-H "Content-Type: application/json" \
-d '{
    "entryReceivedDate": "2026-06-15",
    "entryRegNum": "CLUB-123",
    "entryActivityId": "ACT-CLUB-001",
    "entryEntityType": "Club",
    "entryEntityName": "Test Club",
    "entryEventName": "Induction Program",
    "entryEventType": "Regular",
    "entryEventCategory": "Meeting",
    "entryOrganizedBy": "Test Club",
    "entryVenue": "Block C",
    "entryDateTime": "1.10.2026",
    "entryTechSkill": "No",
    "entryOtherSkill": "Yes",
    "entrySdg": "Goal 3",
    "entryUgc": "4. Communication Skills",
    "entryEventMode": "Offline",
    "entryOutcome": "New members inducted",
    "entryParticipantsCount": "200",
    "entryDescription": "Test Club Event",
    "entryCoordName": "Mr. Staff",
    "entryCoordEid": "E888",
    "entryCoordEmail": "staff@cu",
    "entryCoordDesignation": "Coordinator",
    "entryCoordContact": "9876543211",
    "entryPartInternal": true,
    "entryFundCentral": true,
    "entryGuestName": "John Smith",
    "entryGuestAffil": "CU",
    "entryBudgApproved": "5000",
    "entryBudgUsed": "1000",
    "entryBudgBalance": "4000",
    "entryBudgRequired": "500"
}'
echo ""
