const mockDRMData = [{"facility": "PKD BALING", "teams": 2, "fourwd": 0, "amb": 6, "tents": 0, "water": "Standby"}, {"facility": "PKD BANDAR BAHARU", "teams": 2, "fourwd": 0, "amb": 0, "tents": 0, "water": "Standby"}, {"facility": "PKD KUALA MUDA", "teams": 16, "fourwd": 0, "amb": 0, "tents": 0, "water": "Standby"}, {"facility": "PKD KULIM", "teams": 7, "fourwd": 0, "amb": 0, "tents": 0, "water": "Standby"}, {"facility": "PKD PENDANG", "teams": 16, "fourwd": 0, "amb": 0, "tents": 0, "water": "Standby"}, {"facility": "PKD KUBANG PASU", "teams": 9, "fourwd": 0, "amb": 0, "tents": 1, "water": "Standby"}, {"facility": "PKD KOTA SETAR", "teams": 12, "fourwd": 0, "amb": 0, "tents": 0, "water": "Standby"}, {"facility": "PKD YAN", "teams": 1, "fourwd": 0, "amb": 0, "tents": 0, "water": "Standby"}, {"facility": "PKD SIK", "teams": 1, "fourwd": 0, "amb": 2, "tents": 0, "water": "Standby"}, {"facility": "PKD PADANG TERAP ", "teams": 1, "fourwd": 0, "amb": 4, "tents": 0, "water": "Standby"}, {"facility": "PKD LANGKAWI", "teams": 11, "fourwd": 0, "amb": 6, "tents": 0, "water": "Standby"}, {"facility": "HOSPITAL SULTANAH BAHIYAH", "teams": 0, "fourwd": 0, "amb": 5, "tents": 2, "water": "Standby"}, {"facility": "HOSPITAL PENDANG", "teams": 0, "fourwd": 0, "amb": 0, "tents": 1, "water": "Standby"}, {"facility": "HOSPITAL KUALA NERANG", "teams": 0, "fourwd": 0, "amb": 1, "tents": 0, "water": "Standby"}, {"facility": "HOSPITAL YAN", "teams": 0, "fourwd": 0, "amb": 1, "tents": 0, "water": "Standby"}, {"facility": "HOSPITAL SULTAN ABDUL HALIM", "teams": 1, "fourwd": 0, "amb": 7, "tents": 1, "water": "Standby"}, {"facility": "HOSPITAL KULIM", "teams": 1, "fourwd": 0, "amb": 3, "tents": 1, "water": "Standby"}, {"facility": "HOSPITAL SULTANAH MALIHA", "teams": 0, "fourwd": 0, "amb": 2, "tents": 1, "water": "Standby"}, {"facility": "HOSPITAL BALING", "teams": 0, "fourwd": 0, "amb": 0, "tents": 0, "water": "Standby"}, {"facility": "HOSPITAL SIK", "teams": 1, "fourwd": 0, "amb": 0, "tents": 0, "water": "Standby"}, {"facility": "HOSPITAL JITRA", "teams": 0, "fourwd": 0, "amb": 1, "tents": 0, "water": "Standby"}];

function loadAssetTable(filter = "All") {
    const tbody = document.getElementById('assetTableBody');
    tbody.innerHTML = '';
    
    mockDRMData.forEach(asset => {
        if (filter !== "All" && asset.facility !== filter) return;
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="font-weight: 500; color: #fff;">${asset.facility}</td>
            <td>${asset.teams}</td>
            <td>${asset.fourwd}</td>
            <td>${asset.amb}</td>
            <td>${asset.tents}</td>
            <td><span style="background: rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 4px; font-size: 0.85rem;">${asset.water}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

loadAssetTable();

document.getElementById('facilityFilter').addEventListener('change', (e) => {
    loadAssetTable(e.target.value);
});

// Form Submission Simulation
document.getElementById('drm-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const msg = document.getElementById('submitMessage');
    
    submitBtn.innerText = 'Syncing to Logistics Database...';
    submitBtn.style.opacity = '0.7';
    
    setTimeout(() => {
        submitBtn.innerText = 'Update Logistics Database';
        submitBtn.style.opacity = '1';
        
        msg.innerText = '✅ Asset Logistics successfully updated!';
        msg.style.color = '#10b981';
        
        this.reset();
        setTimeout(() => { msg.innerText = ''; }, 5000);
    }, 1500);
});
