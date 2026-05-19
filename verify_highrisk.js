// Fetch Live High Risk Data from Google Sheets for the Search Autocomplete
const SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSE2pLghFzq8bmpPetoSZcMe9BUc8SMoLUA6QNYS1coxmYGyqQMOGz4DwZjiVTgRlg2f8wec5V6bxdI/pub?gid=644797701&single=true&output=csv';
let searchData = [];

Papa.parse(SHEET_CSV_URL, {
    download: true,
    header: true,
    complete: function(results) {
        searchData = results.data || [];
        console.log("Loaded High Risk Search Data:", searchData.length, "records");
    }
});

const searchInput = document.getElementById('searchFacility');
const resultsDiv = document.getElementById('searchResults');

searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    resultsDiv.innerHTML = '';
    
    if (query.length < 2) {
        resultsDiv.style.display = 'none';
        return;
    }

    const matches = searchData.filter(d => 
        (d.High_Risk_Facility && d.High_Risk_Facility.toLowerCase().includes(query)) ||
        (d.District && d.District.toLowerCase().includes(query))
    );
    
    if (matches.length > 0) {
        resultsDiv.style.display = 'block';
        matches.slice(0, 15).forEach(match => {
            const div = document.createElement('div');
            div.className = 'search-result-item';
            div.innerHTML = `<strong>${match.High_Risk_Facility}</strong> <span style="color:var(--text-secondary); font-size:0.8rem;">(${match.District})</span>`;
            div.onclick = () => {
                searchInput.value = match.High_Risk_Facility;
                
                // If it's a blank row, let user type new facility, else set it
                if(match.High_Risk_Facility.includes('ADD NEW FACILITY')) {
                    document.getElementById('facilityName').value = '';
                    document.getElementById('facilityName').focus();
                } else {
                    document.getElementById('facilityName').value = match.High_Risk_Facility;
                }
                
                document.getElementById('daerah').value = match.District || '';
                document.getElementById('altFacility').value = match.Alternative_Facility || '';
                document.getElementById('verificationStatus').value = match.Verification_Status || 'Pending';
                document.getElementById('contactPerson').value = match.Contact_Person || '';
                document.getElementById('contactNumber').value = match.Contact_Number || '';
                document.getElementById('logistics').value = match.Logistics_Needed_To_Move || '';
                
                resultsDiv.style.display = 'none';
            };
            resultsDiv.appendChild(div);
        });
    } else {
        resultsDiv.style.display = 'none';
    }
});

// Hide search results when clicking outside
document.addEventListener('click', (e) => {
    if(e.target !== searchInput) resultsDiv.style.display = 'none';
});

// Live Google Apps Script URL for POSTING data
// IMPORTANT: YOU MUST DEPLOY A GOOGLE APPS SCRIPT AND PASTE THE URL HERE!
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyCrkJUrZlgOSibCZkT7zYWT57tPqvDxUsDJbkJENUgP9bEvgmGo90n-n6v6fBIBhCC/exec';

document.getElementById('verify-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const msg = document.getElementById('submitMessage');
    
    if (SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
        msg.innerText = '❌ Error: Google Apps Script Web App URL is not set in verify_highrisk.js!';
        msg.style.color = '#ef4444';
        return;
    }

    const formData = {
        district: document.getElementById('daerah').value,
        highRiskFacility: document.getElementById('facilityName').value,
        alternativeFacility: document.getElementById('altFacility').value,
        verificationStatus: document.getElementById('verificationStatus').value,
        contactPerson: document.getElementById('contactPerson').value,
        contactNumber: document.getElementById('contactNumber').value,
        logistics: document.getElementById('logistics').value
    };

    if (!formData.district || !formData.highRiskFacility) {
        msg.innerText = '❌ Please search and select a facility first!';
        msg.style.color = '#ef4444';
        return;
    }
    
    submitBtn.innerText = 'Syncing to Google Sheets...';
    submitBtn.style.opacity = '0.7';
    submitBtn.disabled = true;
    
    // Send POST request to Google Apps Script
    fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // standard for google apps script web apps without complex auth
        headers: {
            'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        // no-cors mode returns an opaque response, so we assume success if no network error
        submitBtn.innerText = 'Submit Facility Data to Google Sheets';
        submitBtn.style.opacity = '1';
        submitBtn.disabled = false;
        
        msg.innerText = '✅ Data successfully synced to live Google Sheet!';
        msg.style.color = '#10b981';
        this.reset();
        
        setTimeout(() => { msg.innerText = ''; }, 5000);
    })
    .catch(error => {
        submitBtn.innerText = 'Submit Facility Data to Google Sheets';
        submitBtn.style.opacity = '1';
        submitBtn.disabled = false;
        msg.innerText = '❌ Network Error. Could not connect to Google Sheets.';
        msg.style.color = '#ef4444';
        console.error('Error:', error);
    });
});
