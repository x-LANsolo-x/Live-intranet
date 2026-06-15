import React from 'react';
import { renderToString } from 'react-dom/server';
import ApprovalDataEntryModal from './src/coord/components/ApprovalDataEntryModal.jsx';

const mockEvent = {
    'Club Name': 'BIO-TECHNOLOGY',
    'Event Name': 'Test Event',
    'Event/activity Type': 'Regular',
    'Proposed Venue': 'Room 101',
    'Proposed Date': '2026-06-15',
    'Internal': '50',
    'External': '0'
};

const mockClubRecord = {
    'Registration Code': 'CU2026/DEPT/101',
    'Registration Name': 'BIO-TECHNOLOGY',
    'Club Name': 'BIO-TECHNOLOGY',
    'Faculty Champion': '',
    'Employee ID': '',
    'Contact Number': '',
    'Email ID': '',
    'Cluster / Department': 'BIO-TECHNOLOGY',
    'approved_budget': null,
    'spent_budget': 0.0
};

try {
    const html = renderToString(
        <ApprovalDataEntryModal 
            event={mockEvent}
            clubRecord={mockClubRecord}
            role="Department"
            onClose={() => {}}
            onPreviewPdf={() => {}}
        />
    );
    // Check if the input is readonly
    const isReadOnly = html.includes('name="entryBudgApproved" value="" readonly');
    console.log("Is entryBudgApproved readonly?", isReadOnly);
    console.log("HTML contains readOnly attr for entryBudgApproved?", html.includes('name="entryBudgApproved" value="" readOnly'));
    
    // Actually let's search for the exact HTML string for this input
    const match = html.match(/<input type="text" name="entryBudgApproved"[^>]*>/);
    console.log("Input HTML:", match ? match[0] : "Not found");
} catch (e) {
    console.error("RENDER ERROR:", e);
}
