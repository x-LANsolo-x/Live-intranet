const clubRecord = { approved_budget: null };
const readOnly = clubRecord?.approved_budget != null && clubRecord?.approved_budget !== '';
const style = clubRecord?.approved_budget != null && clubRecord?.approved_budget !== '' ? { backgroundColor: '#f5f5f5', color: '#666' } : {};
console.log("readOnly:", readOnly);
console.log("style:", style);
