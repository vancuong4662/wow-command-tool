// GM Commands Tool JavaScript

// Teleport locations data
const teleportLocations = {
    azeroth: {
        title: "Azeroth Locations",
        locations: [
            { name: "Stormwind", command: ".tele stormwind" },
            { name: "Orgrimmar", command: ".tele orgrimmar" },
            { name: "Ironforge", command: ".tele ironforge" },
            { name: "Thunder Bluff", command: ".tele thunderbluff" },
            { name: "Darnassus", command: ".tele darnassus" },
            { name: "Undercity", command: ".tele undercity" },
            { name: "Shattrath", command: ".tele shattrath" },
            { name: "Exodar", command: ".tele exodar" },
            { name: "Silvermoon", command: ".tele silvermoon" }
        ]
    },
    northrend: {
        title: "Northrend Locations",
        locations: [
            { name: "Borean Tundra", command: ".tele BoreanTundra" },
            { name: "Icecrown", command: ".tele icecrown" },
            { name: "Dalaran", command: ".tele dalaran" },
            { name: "Dragonblight", command: ".tele dragonblight" },
            { name: "Grizzly Hills", command: ".tele grizzlyhills" },
            { name: "Howling Fjord", command: ".tele howlingfjord" },
            { name: "Sholazar Basin", command: ".tele sholazar" },
            { name: "Storm Peaks", command: ".tele stormpeaks" },
            { name: "Wintergrasp", command: ".tele wintergrasp" },
            { name: "Zul'Drak", command: ".tele zuldrak" }
        ]
    },
    pandaria: {
        title: "Pandaria Locations",
        locations: [
            { name: "Jade Forest", command: ".tele jadeforest" },
            { name: "Valley of the Four Winds", command: ".tele valley4winds" },
            { name: "Krasarang Wilds", command: ".tele krasarang" },
            { name: "Kun-Lai Summit", command: ".tele kunlai" },
            { name: "Townlong Steppes", command: ".tele townlong" },
            { name: "Dread Wastes", command: ".tele dreadwastes" },
            { name: "Vale of Eternal Blossoms", command: ".tele vale" },
            { name: "Timeless Isle", command: ".tele timeless" }
        ]
    },
    outland: {
        title: "Outland Locations",
        locations: [
            { name: "Hellfire Peninsula", command: ".tele hellfire" },
            { name: "Zangarmarsh", command: ".tele zangarmarsh" },
            { name: "Nagrand", command: ".tele nagrand" },
            { name: "Blade's Edge Mountains", command: ".tele bladesedge" },
            { name: "Netherstorm", command: ".tele netherstorm" },
            { name: "Terokkar Forest", command: ".tele terokkar" },
            { name: "Shadowmoon Valley", command: ".tele shadowmoon" },
            { name: "Black Temple", command: ".tele blacktemple" }
        ]
    },
    draenor: {
        title: "Draenor Locations",
        locations: [
            { name: "Frostfire Ridge", command: ".tele frostfire" },
            { name: "Shadowmoon Valley (Draenor)", command: ".tele shadowmoondraenor" },
            { name: "Gorgrond", command: ".tele gorgrond" },
            { name: "Talador", command: ".tele talador" },
            { name: "Spires of Arak", command: ".tele spires" },
            { name: "Nagrand (Draenor)", command: ".tele nagranddraenor" },
            { name: "Tanaan Jungle", command: ".tele tanaan" },
            { name: "Ashran", command: ".tele ashran" }
        ]
    },
    legion: {
        title: "Legion Locations",
        locations: [
            { name: "Dalaran (Legion)", command: ".tele dalaranlegion" },
            { name: "Azsuna", command: ".tele azsuna" },
            { name: "Val'sharah", command: ".tele valsharah" },
            { name: "Highmountain", command: ".tele highmountain" },
            { name: "Stormheim", command: ".tele stormheim" },
            { name: "Suramar", command: ".tele suramar" },
            { name: "Broken Shore", command: ".tele brokenshores" },
            { name: "Argus", command: ".tele argus" },
            { name: "The Tomb of Sargeras", command: ".tele tombsargeras" }
        ]
    }
};

// Function to copy text to clipboard
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showCopyFeedback();
        return true;
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            showCopyFeedback();
            return true;
        } catch (err) {
            console.error('Failed to copy text: ', err);
            return false;
        } finally {
            document.body.removeChild(textArea);
        }
    }
}

// Function to show copy feedback
function showCopyFeedback() {
    const feedback = document.getElementById('copyFeedback');
    feedback.style.display = 'block';
    
    setTimeout(() => {
        feedback.style.display = 'none';
    }, 2000);
}

// Function to copy a simple command
function copyCommand(command) {
    copyToClipboard(command);
}

// Function to copy speed command with parameter
function copySpeedCommand() {
    const speedFactor = document.getElementById('speedFactor').value;
    if (!speedFactor) {
        alert('Vui lòng nhập speed factor!');
        return;
    }
    
    const command = `.modify speed ${speedFactor}`;
    copyToClipboard(command);
}

// Function to copy learn spell command with parameter
function copyLearnCommand() {
    const spellId = document.getElementById('spellId').value;
    if (!spellId) {
        alert('Vui lòng nhập Spell ID!');
        return;
    }
    
    const command = `.learn ${spellId}`;
    copyToClipboard(command);
}

// Function to copy teleport command with parameter
function copyTeleCommand() {
    const location = document.getElementById('teleLocation').value;
    if (!location) {
        alert('Vui lòng nhập location string!');
        return;
    }
    
    const command = `.tele ${location}`;
    copyToClipboard(command);
}

// Function to copy lookup command with parameter
function copyLookupCommand() {
    const keyword = document.getElementById('lookupKeyword').value;
    if (!keyword) {
        alert('Vui lòng nhập từ khóa tìm kiếm!');
        return;
    }
    
    const command = `.lookup tele ${keyword}`;
    copyToClipboard(command);
}

// Quick Save Functions
function loadQuickSaveLocations() {
    const savedLocations = JSON.parse(localStorage.getItem('tele_quicksave') || '{}');
    const container = document.getElementById('quickSaveButtons');
    
    // Clear existing buttons
    container.innerHTML = '';
    
    // Create buttons for saved locations
    Object.keys(savedLocations).forEach(locationString => {
        const locationName = savedLocations[locationString];
        const button = document.createElement('button');
        button.className = 'w3-button w3-deep-orange w3-round command-btn';
        button.style.margin = '4px 4px 4px 0';
        button.onclick = () => copyCommand(`.tele ${locationString}`);
        button.innerHTML = `<i class="fas fa-map-pin w3-margin-right"></i>${locationName}`;
        container.appendChild(button);
    });
}

function saveQuickLocation(locationString, locationName) {
    const savedLocations = JSON.parse(localStorage.getItem('tele_quicksave') || '{}');
    savedLocations[locationString] = locationName;
    localStorage.setItem('tele_quicksave', JSON.stringify(savedLocations));
    loadQuickSaveLocations(); // Refresh the display
}

function openNewPlaceModal() {
    const modalContent = `
        <div class="w3-container">
            <h4>Thêm Location Mới</h4>
            <div class="w3-margin-top">
                <label class="w3-text-grey"><b>Location String:</b></label>
                <input class="w3-input w3-border w3-round w3-margin-bottom" type="text" id="newLocationString" placeholder="Ví dụ: honorhold">
                
                <label class="w3-text-grey"><b>Location Name:</b></label>
                <input class="w3-input w3-border w3-round w3-margin-bottom" type="text" id="newLocationName" placeholder="Ví dụ: Honor Hold">
                
                <div class="w3-margin-top">
                    <button class="w3-button w3-deep-orange w3-round" onclick="addNewPlace()">
                        <i class="fas fa-save"></i> Lưu Location
                    </button>
                    <button class="w3-button w3-grey w3-round w3-margin-left" onclick="closeModal()">
                        <i class="fas fa-times"></i> Hủy
                    </button>
                </div>
            </div>
        </div>
    `;
    
    setModalMinWidth('500px');
    openModal('Thêm Location Mới', modalContent, false);
}

function addNewPlace() {
    const locationString = document.getElementById('newLocationString').value.trim();
    const locationName = document.getElementById('newLocationName').value.trim();
    
    if (!locationString || !locationName) {
        alert('Vui lòng nhập đầy đủ Location String và Location Name!');
        return;
    }
    
    // Check if location already exists
    const savedLocations = JSON.parse(localStorage.getItem('tele_quicksave') || '{}');
    if (savedLocations[locationString]) {
        if (!confirm(`Location "${locationString}" đã tồn tại. Bạn có muốn ghi đè không?`)) {
            return;
        }
    }
    
    saveQuickLocation(locationString, locationName);
    closeModal();
    
    // Show success message
    showCopyFeedback();
    setTimeout(() => {
        const feedback = document.getElementById('copyFeedback');
        feedback.innerHTML = '<i class="fas fa-check"></i> Đã lưu location thành công!';
        feedback.style.display = 'block';
        setTimeout(() => {
            feedback.style.display = 'none';
            feedback.innerHTML = '<i class="fas fa-check"></i> Đã copy lệnh vào clipboard!';
        }, 2000);
    }, 100);
}

// Function to copy add item command with parameters
function copyAddItemCommand() {
    const itemId = document.getElementById('itemId').value;
    if (!itemId) {
        alert('Vui lòng nhập Item ID!');
        return;
    }
    
    const quantity = document.getElementById('itemQuantity').value;
    const bonusId = document.getElementById('itemBonus').value;
    
    let command = `.additem ${itemId}`;
    
    // Add quantity if specified (default is 1)
    if (quantity && quantity !== '1') {
        command += ` ${quantity}`;
        
        // Add bonus ID if specified (only if quantity is also specified)
        if (bonusId) {
            command += ` ${bonusId}`;
        }
    } else if (bonusId) {
        // If only bonus ID is specified, need to include default quantity
        command += ` 1 ${bonusId}`;
    }
    
    copyToClipboard(command);
}

// Function to copy quest commands with parameter
function copyQuestCommand(action) {
    const questId = document.getElementById('questId').value;
    if (!questId) {
        alert('Vui lòng nhập Quest ID!');
        return;
    }
    
    let command;
    switch(action) {
        case 'add':
            command = `.quest add ${questId}`;
            break;
        case 'complete':
            command = `.completequest ${questId}`;
            break;
        case 'reward':
            command = `.quest reward ${questId}`;
            break;
        default:
            return;
    }
    
    copyToClipboard(command);
}

// Function to copy reputation command with parameters
function copyRepCommand() {
    const factionId = document.getElementById('factionId').value;
    const repAmount = document.getElementById('repAmount').value;
    
    if (!factionId || !repAmount) {
        alert('Vui lòng nhập đầy đủ Faction ID và Reputation Amount!');
        return;
    }
    
    const command = `.modify rep ${factionId} ${repAmount}`;
    copyToClipboard(command);
}

// Function to copy damage command with parameter
function copyDamageCommand() {
    const damageAmount = document.getElementById('damageAmount').value || '800000';
    const command = `.damage ${damageAmount}`;
    copyToClipboard(command);
}

// Import URL Functions
function openImportURLModal() {
    document.getElementById('importURLModal').style.display = 'block';
    // Clear previous input
    document.getElementById('wowheadURL').value = '';
    // Focus on input field
    setTimeout(() => {
        document.getElementById('wowheadURL').focus();
    }, 100);
}

function closeImportURLModal() {
    document.getElementById('importURLModal').style.display = 'none';
}

function handleURLEnter(event) {
    if (event.key === 'Enter') {
        processWowheadURL();
    }
}

function processWowheadURL() {
    const url = document.getElementById('wowheadURL').value.trim();
    
    if (!url) {
        alert('Vui lòng nhập URL!');
        return;
    }
    
    // Parse the URL to extract item ID and bonus ID
    const parseResult = parseWowheadURL(url);
    
    if (!parseResult.itemId) {
        alert('URL không hợp lệ! Vui lòng nhập URL từ Wowhead item page.');
        return;
    }
    
    // Fill the form with parsed data
    fillItemForm(parseResult.itemId, parseResult.bonusId);
    
    // Close modal
    closeImportURLModal();
    
    // Show success feedback
    showImportSuccessFeedback(parseResult);
}

function parseWowheadURL(url) {
    const result = {
        itemId: null,
        bonusId: null
    };
    
    try {
        // Extract item ID from URL
        // Pattern: /item=123/ or /item=123/item-name
        const itemMatch = url.match(/item=(\d+)/);
        if (itemMatch) {
            result.itemId = itemMatch[1];
        }
        
        // Extract bonus ID from URL
        // Pattern: ?bonus=456 or &bonus=456
        const bonusMatch = url.match(/[?&]bonus=(\d+)/);
        if (bonusMatch) {
            result.bonusId = bonusMatch[1];
        }
        
    } catch (error) {
        console.error('Error parsing URL:', error);
    }
    
    return result;
}

function fillItemForm(itemId, bonusId) {
    // Fill item ID
    document.getElementById('itemId').value = itemId;
    
    // Fill bonus ID if available
    if (bonusId) {
        document.getElementById('itemBonus').value = bonusId;
    } else {
        document.getElementById('itemBonus').value = '';
    }
    
    // Clear quantity (keep default)
    document.getElementById('itemQuantity').value = '';
}

function showImportSuccessFeedback(parseResult) {
    const feedback = document.getElementById('copyFeedback');
    let message = `<i class="fas fa-check"></i> Đã import Item ID: ${parseResult.itemId}`;
    
    if (parseResult.bonusId) {
        message += `, Bonus ID: ${parseResult.bonusId}`;
    }
    
    feedback.innerHTML = message;
    feedback.className = 'copy-feedback w3-card-4 w3-round w3-green w3-padding';
    feedback.style.display = 'block';
    
    setTimeout(() => {
        feedback.style.display = 'none';
        feedback.innerHTML = '<i class="fas fa-check"></i> Đã copy lệnh vào clipboard!';
    }, 3000);
}

// Import Quest URL Functions
function openImportQuestURLModal() {
    document.getElementById('importQuestURLModal').style.display = 'block';
    // Clear previous input
    document.getElementById('wowheadQuestURL').value = '';
    // Focus on input field
    setTimeout(() => {
        document.getElementById('wowheadQuestURL').focus();
    }, 100);
}

function closeImportQuestURLModal() {
    document.getElementById('importQuestURLModal').style.display = 'none';
}

function handleQuestURLEnter(event) {
    if (event.key === 'Enter') {
        processWowheadQuestURL();
    }
}

function processWowheadQuestURL() {
    const url = document.getElementById('wowheadQuestURL').value.trim();
    
    if (!url) {
        alert('Vui lòng nhập URL!');
        return;
    }
    
    // Parse the URL to extract quest ID
    const parseResult = parseWowheadQuestURL(url);
    
    if (!parseResult.questId) {
        alert('URL không hợp lệ! Vui lòng nhập URL từ Wowhead quest page.');
        return;
    }
    
    // Fill the form with parsed data
    fillQuestForm(parseResult.questId);
    
    // Close modal
    closeImportQuestURLModal();
    
    // Show success feedback
    showImportQuestSuccessFeedback(parseResult);
}

function parseWowheadQuestURL(url) {
    const result = {
        questId: null
    };
    
    try {
        // Extract quest ID from URL
        // Pattern: /quest=123/ or /quest=123/quest-name
        const questMatch = url.match(/quest=(\d+)/);
        if (questMatch) {
            result.questId = questMatch[1];
        }
        
    } catch (error) {
        console.error('Error parsing quest URL:', error);
    }
    
    return result;
}

function fillQuestForm(questId) {
    // Fill quest ID
    document.getElementById('questId').value = questId;
}

function showImportQuestSuccessFeedback(parseResult) {
    const feedback = document.getElementById('copyFeedback');
    let message = `<i class="fas fa-check"></i> Đã import Quest ID: ${parseResult.questId}`;
    
    feedback.innerHTML = message;
    feedback.className = 'copy-feedback w3-card-4 w3-round w3-green w3-padding';
    feedback.style.display = 'block';
    
    setTimeout(() => {
        feedback.style.display = 'none';
        feedback.innerHTML = '<i class="fas fa-check"></i> Đã copy lệnh vào clipboard!';
    }, 3000);
}

// Function to open teleport modal
function openTeleportModal(zone) {
    const zoneData = teleportLocations[zone];
    if (!zoneData) return;
    
    let modalContent = `
        <div class="w3-container">
            <h4>${zoneData.title}</h4>
            <div class="w3-row">
    `;
    
    zoneData.locations.forEach((location, index) => {
        modalContent += `
            <div class="w3-col s12 m6 l4">
                <button class="w3-button w3-deep-orange w3-round location-btn w3-margin-bottom" 
                        onclick="copyCommand('${location.command}'); closeModal();">
                    ${location.name}
                </button>
            </div>
        `;
    });
    
    modalContent += `
            </div>
        </div>
    `;
    
    setModalMinWidth('800px');
    openModal(zoneData.title, modalContent, true);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('WoW GM Commands Tool initialized');
    
    // Load quick save locations on page load
    loadQuickSaveLocations();
    
    // Add enter key support for input fields
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const nextButton = this.parentElement.parentElement.querySelector('button');
                if (nextButton) {
                    nextButton.click();
                }
            }
        });
    });
});

// Add CSS for better modal appearance
const additionalStyles = `
    <style>
        .modal-main {
            max-width: 90vw;
            max-height: 90vh;
            overflow-y: auto;
        }
        
        @media (max-width: 600px) {
            .location-btn {
                width: 100%;
                margin: 2px 0;
            }
            .command-btn {
                width: 100%;
                margin: 2px 0;
            }
            .teleport-zone-btn {
                width: 100%;
                margin: 4px 0;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', additionalStyles);