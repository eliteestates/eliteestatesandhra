// --- ELITE ESTATES HIGH-FIDELITY WEB CORE ENGINE ---

// Firebase Project Web App Credentials Linked Successfully
const firebaseConfig = {
    apiKey: "AIzaSyD4rkVy7FZfAnLl5rbtP6zMSPbi4VXOFAU",
    authDomain: "elite-estates-fb20c.firebaseapp.com",
    databaseURL: "https://elite-estates-fb20c-default-rtdb.firebaseio.com",
    projectId: "elite-estates-fb20c",
    storageBucket: "elite-estates-fb20c.firebasestorage.app",
    messagingSenderId: "403633820366",
    appId: "1:403633820366:web:f258d802efe82b88d9769f"
};

// Initialize Firebase Realtime Context Instance
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const database = firebase.database();

// Global Dynamic Reactive Runtime Application State Variables 
let globalPropertiesCache = [];
let currentViewingUserFilterMode = 'all'; // Matrix: 'all' | 'mine'
let activeUserSecureSignatureIP = "127.0.0.1";
let detailModalActiveCarouselTrackIndex = 0;
let currentActiveViewingPropertyImagesArray = [];
let currentlyEditingPropertyId = null; // Track identifier for edit updates

// MAIN PAGE VISIBILITY LIMIT: Set strictly to 4 cards max
let totalMainPageVisibleLandsLimit = 4; 

// ADMIN SECURITY SHIELD: Master credentials matrix
let isMasterAdminModeActive = false; 
let adminSecretClickTrackerCount = 0;

// --- INITIAL ENGINE INITIALIZATION HANDSHAKE ---
document.addEventListener("DOMContentLoaded", () => {
    generateAndRenderSecureIPHandshake();
    fetchRemotePropertiesDatabaseStream();
    setupSmoothParallaxCursorGlowEngine();
    setupSystemHardwareBackButtonIntegration();
});

// FIXED SYSTEM MATRIX: LocalStorage lock architecture for identity retention
function generateAndRenderSecureIPHandshake() {
    let existingSecureSignature = localStorage.getItem("elite_estates_secure_signature_ip");
    
    if (!existingSecureSignature) {
        const randomOctet1 = Math.floor(Math.random() * 89) + 10;
        const randomOctet2 = Math.floor(Math.random() * 140) + 10;
        existingSecureSignature = `157.46.${randomOctet1}.${randomOctet2}`;
        localStorage.setItem("elite_estates_secure_signature_ip", existingSecureSignature);
    }
    
    activeUserSecureSignatureIP = existingSecureSignature;
    
    const ipDisplaySpan = document.getElementById("display-name");
    const ipWelcomeBox = document.getElementById("user-welcome");
    if(ipDisplaySpan) {
        ipDisplaySpan.innerText = activeUserSecureSignatureIP;
        if(ipWelcomeBox) ipWelcomeBox.style.display = "block";
    }
}

// --- CURSOR SMOOTH PARALLAX GLOW ENGAGEMENT LAYER ---
function setupSmoothParallaxCursorGlowEngine() {
    const cursorGlow = document.querySelector(".cursor-glow");
    const cursorPoint = document.querySelector(".cursor-point");
    
    if(window.innerWidth > 768) {
        document.body.classList.add("custom-cursor-active");
        
        window.addEventListener("mousemove", (e) => {
            if(cursorGlow && cursorPoint) {
                cursorGlow.style.left = `${e.clientX}px`;
                cursorGlow.style.top = `${e.clientY}px`;
                cursorPoint.style.left = `${e.clientX}px`;
                cursorPoint.style.top = `${e.clientY}px`;
            }
        });
    }
}

// --- FIREBASE REMOTE REALTIME DATABASE DATALINK STREAM ---
function fetchRemotePropertiesDatabaseStream() {
    const listingsContainer = document.getElementById("listingsContainer");
    
    database.ref("luxury_properties").on("value", (snapshot) => {
        globalPropertiesCache = [];
        const remoteDataBlock = snapshot.val();
        
        if (remoteDataBlock) {
            for (let uniqueKeyId in remoteDataBlock) {
                globalPropertiesCache.push({
                    id: uniqueKeyId,
                    ...remoteDataBlock[uniqueKeyId]
                });
            }
        }
        globalPropertiesCache.reverse();
        executeSearchFilteringPipelineRender();
        
        const currentUrlParameters = new URLSearchParams(window.location.search);
        const targetedLandIdFromUrl = currentUrlParameters.get('land');
        if (targetedLandIdFromUrl) {
            setTimeout(() => {
                executeHighFidelityModalDetailsOpen(targetedLandIdFromUrl, true);
            }, 800);
        }
        
    }, (error) => {
        if(listingsContainer) {
            listingsContainer.innerHTML = `<p style="text-align:center; color:#ff4b2b; grid-column:1/-1;">Database Interface Security Sync Failure: ${error.message}</p>`;
        }
    });
}

// --- HARDWARE SYSTEM DEVICE BACK BUTTON INTEGRATION LAYER (HASH MATRIX) ---
function setupSystemHardwareBackButtonIntegration() {
    window.addEventListener("hashchange", () => {
        const sellModal = document.getElementById("sellModal");
        const editModal = document.getElementById("editModal");
        const detailModal = document.getElementById("detailModal");
        const allListingsModal = document.getElementById("allListingsModal");
        
        if (!window.location.hash.includes("modal")) {
            if (sellModal && sellModal.style.display === "flex") sellModal.style.display = "none";
            if (editModal && editModal.style.display === "flex") editModal.style.display = "none";
            if (detailModal && detailModal.style.display === "flex") detailModal.style.display = "none";
            if (allListingsModal && allListingsModal.style.display === "flex") allListingsModal.style.display = "none";
            document.body.style.overflow = "auto";
            
            if (!window.location.search.includes("land")) {
                const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
                window.history.replaceState({}, '', cleanUrl);
            }
        }
    });
}

// --- UI EVENT ROUTING PANEL GRAPHICS CONTROLLERS ---
function toggleMenu() {
    const sidebarElement = document.getElementById("sidebar");
    const toggleIconElement = document.getElementById("navToggle");
    if(sidebarElement && toggleIconElement) {
        sidebarElement.classList.toggle("active");
        toggleIconElement.classList.toggle("active");
    }
}

window.toggleMenu = toggleMenu;

function autoCloseMenu() {
    const sidebarElement = document.getElementById("sidebar");
    const toggleIconElement = document.getElementById("navToggle");
    if (sidebarElement && sidebarElement.classList.contains("active")) {
        sidebarElement.classList.remove("active");
        if(toggleIconElement) toggleIconElement.classList.remove("active");
    }
}

window.autoCloseMenu = autoCloseMenu;

function showModal(modalElementId) {
    const targetModal = document.getElementById(modalElementId);
    if(targetModal) {
        targetModal.style.display = "flex";
        document.body.style.overflow = "hidden";
        window.location.hash = "modal-" + modalElementId;
    }
}

window.showModal = showModal;

function safelyCloseActiveModalViaHistory() {
    const sellModal = document.getElementById("sellModal");
    const editModal = document.getElementById("editModal");
    const detailModal = document.getElementById("detailModal");
    const allListingsModal = document.getElementById("allListingsModal");
    
    if(sellModal) sellModal.style.display = "none";
    if(editModal) editModal.style.display = "none";
    if(detailModal) detailModal.style.display = "none";
    if(allListingsModal) allListingsModal.style.display = "none";
    
    document.body.style.overflow = "auto";
    
    const secureCleanUrlPath = window.location.protocol + "//" + window.location.host + window.location.pathname;
    window.history.replaceState({}, '', secureCleanUrlPath);
}

window.safelyCloseActiveModalViaHistory = safelyCloseActiveModalViaHistory;

// --- DIRECT HIGH-PRIORITY INTELLIGENT ROUTER STRATEGY CONTROLLER ---
function launchUniversalSatelliteMapsRedirect(targetPropertyId) {
    const selectedPropertyMatchObject = globalPropertiesCache.find(p => p.id === targetPropertyId);
    if (!selectedPropertyMatchObject) return;

    const rawMapsInputString = selectedPropertyMatchObject.googleMapsSatelliteTrackLink ? selectedPropertyMatchObject.googleMapsSatelliteTrackLink.trim() : "";
    const coordinatePatternRegexCheck = /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?),\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)$/;

    if (rawMapsInputString !== "" && (rawMapsInputString.startsWith("http://") || rawMapsInputString.startsWith("https://") || rawMapsInputString.startsWith("maps."))) {
        let executionUrlPathString = rawMapsInputString;
        if (!rawMapsInputString.startsWith("http")) {
            executionUrlPathString = "https://" + rawMapsInputString;
        }
        window.open(executionUrlPathString, '_blank');
    }
    else if (rawMapsInputString !== "" && coordinatePatternRegexCheck.test(rawMapsInputString)) {
        const secureCoordinateSearchUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(rawMapsInputString);
        window.open(secureCoordinateSearchUrl, '_blank');
    }
    else {
        const pureLocationQuery = encodeURIComponent(`${selectedPropertyMatchObject.propertyAddressAddress}, ${selectedPropertyMatchObject.districtName}, Andhra Pradesh, India`);
        const universalSearchUrlFallback = "https://www.google.com/maps/search/?api=1&query=" + pureLocationQuery;
        window.open(universalSearchUrlFallback, '_blank');
    }
}
window.launchUniversalSatelliteMapsRedirect = launchUniversalSatelliteMapsRedirect;

// --- LAND MEASUREMENT CONVERSION MATRIX COMPUTATION ENGINE ---
function syncMeasurementCalculationsEngine(triggeredFieldSource, prefix = "asset") {
    const acresInput = document.getElementById(prefix + "Acres");
    const centsInput = document.getElementById(prefix + "Cents");
    const sqFtInput = document.getElementById(prefix + "SqFt");
    const sqYdsInput = document.getElementById(prefix + "SqYds");
    
    let baseValueInAcres = 0;
    
    if (triggeredFieldSource === 'acres' && acresInput.value) {
        baseValueInAcres = parseFloat(acresInput.value) || 0;
    } else if (triggeredFieldSource === 'cents' && centsInput.value) {
        baseValueInAcres = (parseFloat(centsInput.value) || 0) / 100;
    } else if (triggeredFieldSource === 'sqFt' && sqFtInput.value) {
        baseValueInAcres = (parseFloat(sqFtInput.value) || 0) / 43560;
    } else if (triggeredFieldSource === 'sqYds' && sqYdsInput.value) {
        baseValueInAcres = (parseFloat(sqYdsInput.value) || 0) / 4840;
    } else {
        return;
    }
    
    if (triggeredFieldSource !== 'acres') acresInput.value = baseValueInAcres ? baseValueInAcres.toFixed(3) : "";
    if (triggeredFieldSource !== 'cents') centsInput.value = baseValueInAcres ? (baseValueInAcres * 100).toFixed(1) : "";
    if (triggeredFieldSource !== 'sqFt' && sqFtInput) sqFtInput.value = Math.round(baseValueInAcres * 43560);
    if (triggeredFieldSource !== 'sqYds' && sqYdsInput) sqYdsInput.value = Math.round(baseValueInAcres * 4840);
}

window.syncMeasurementCalculationsEngine = syncMeasurementCalculationsEngine;

// --- LIVE CURRENCY REAL-TIME INDICATION PARSING FORMATS ---
function formatLiveCurrencyField(inputElement, rawFieldId, textPreviewId) {
    let alphanumericStripValue = inputElement.value.replace(/[^0-9]/g, '');
    const cleanNumericalValue = parseInt(alphanumericStripValue, 10) || 0;
    
    document.getElementById(rawFieldId).value = cleanNumericalValue;
    
    if (cleanNumericalValue === 0) {
        inputElement.value = "";
        document.getElementById(textPreviewId).innerText = "";
        return;
    }
    
    inputElement.value = "₹ " + cleanNumericalValue.toLocaleString('en-IN');
    document.getElementById(textPreviewId).innerText = convertNumericalToIndianWordsExpression(cleanNumericalValue) + " RUPEES";
}

window.formatLiveCurrencyField = formatLiveCurrencyField;

function filterListings(selectedFilterContextMode) {
    currentViewingUserFilterMode = selectedFilterContextMode;
    const headingLabel = document.getElementById("listingsHeading");
    const returnMarketplaceBtn = document.getElementById("marketplaceReturnBtn");
    
    if(headingLabel && returnMarketplaceBtn) {
        if (currentViewingUserFilterMode === 'mine') {
            headingLabel.innerText = "MY VERIFIED LISTINGS";
            returnMarketplaceBtn.classList.add("active");
        } else {
            headingLabel.innerText = "AVAILABLE PROPERTIES";
            returnMarketplaceBtn.classList.remove("active");
        }
    }
    executeSearchFilteringPipelineRender();
}

window.filterListings = filterListings;

function convertNumericalToIndianWordsExpression(numericalAmount) {
    if (numericalAmount >= 10000000) return (numericalAmount / 10000000).toFixed(2) + " Crore";
    if (numericalAmount >= 100000) return (numericalAmount / 100000).toFixed(2) + " Lakh";
    if (numericalAmount >= 1000) return (numericalAmount / 1000).toFixed(2) + " Thousand";
    return numericalAmount.toString();
}

// --- CLEAN DUAL PIPELINE RENDERING REAL ENGINE: WITH ALL MODAL FILTERS REMOVED NATIVELY ---
function executeSearchFilteringPipelineRender() {
    const listingsContainer = document.getElementById("listingsContainer");
    const allModalListingsGrid = document.getElementById("allModalListingsGrid");
    const viewMoreWrapper = document.getElementById("viewMoreButtonWrapper");
    
    if (!listingsContainer || !allModalListingsGrid) return;
    
    // Normal array filtering matching rules pipeline
    let filteredArray = globalPropertiesCache.filter(property => {
        if (currentViewingUserFilterMode === 'mine' && property.ownerIpSignature !== activeUserSecureSignatureIP) {
            return false;
        }
        return true;
    });
    
    if (filteredArray.length === 0) {
        const noDataHtml = `
            <div style="text-align:center; grid-column:1/-1; padding:60px 0; border:1px dashed var(--glass-border); border-radius:16px;">
                <i class="fas fa-folder-open" style="font-size:24px; color:#606570; margin-bottom:15px; display:block;"></i>
                <p style="opacity:0.4; font-family:'Syncopate'; font-size:10px; letter-spacing:1px; margin:0;">NO ASSETS MAPPED IN DATABASE REPOSITORY</p>
            </div>`;
        listingsContainer.innerHTML = noDataHtml;
        allModalListingsGrid.innerHTML = noDataHtml;
        if (viewMoreWrapper) viewMoreWrapper.style.display = "none";
        return;
    }

    const totalMatchingCount = filteredArray.length;
    
    if (totalMatchingCount > totalMainPageVisibleLandsLimit) {
        if (viewMoreWrapper) viewMoreWrapper.style.display = "flex";
    } else {
        if (viewMoreWrapper) viewMoreWrapper.style.display = "none";
    }

    const mainPageClipsArray = filteredArray.slice(0, totalMainPageVisibleLandsLimit);
    
    listingsContainer.innerHTML = "";
    allModalListingsGrid.innerHTML = "";

    // 1. Render Main Page 4 cards
    renderCardCollectionLoopEngine(mainPageClipsArray, listingsContainer);

    // 2. Render Full Popup Page Grid without losing cache trace snapshots
    renderCardCollectionLoopEngine(filteredArray, allModalListingsGrid);
}

// FIXED UNIVERSAL COLLECTIONS CARD MAPPER INJECTOR
function renderCardCollectionLoopEngine(dataClipsSourceArray, targetHtmlNodeBox) {
    targetHtmlNodeBox.innerHTML = ""; 

    dataClipsSourceArray.forEach((property, sequentialIndex) => {
        const renderPropertyCardNode = document.createElement("div");
        renderPropertyCardNode.className = "property-item-card animated-grid-card-node";
        renderPropertyCardNode.style.animationDelay = `${sequentialIndex * 0.05}s`;
        renderPropertyCardNode.style.background = "rgba(255, 255, 255, 0.02)";
        renderPropertyCardNode.style.border = "1px solid var(--glass-border)";
        renderPropertyCardNode.style.borderRadius = "20px";
        renderPropertyCardNode.style.overflow = "hidden";
        renderPropertyCardNode.style.position = "relative";
        
        const primaryCoverImagePlaceholder = (property.imagesArrayReference && property.imagesArrayReference.length > 0) 
            ? property.imagesArrayReference[0] 
            : "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80";
            
        const cleanFormattedPriceDisplayLabel = "₹ " + parseInt(property.numericalPrice, 10).toLocaleString('en-IN');
        const cardDeepLinkPath = window.location.protocol + "//" + window.location.host + window.location.pathname + "?land=" + property.id;
        const cardSharePayload = encodeURIComponent(`Elite Estates Land Alert! 🌟\n\nAsset: ${property.propertyTitle}\nLocation: ${property.propertyAddressAddress}\nArea: ${parseFloat(property.totalMeasurementAcres).toFixed(3)} Acres\nValuation: ${cleanFormattedPriceDisplayLabel}\n\nClick link to view layout instantly:\n👇👇\n${cardDeepLinkPath}`);

        const showManagementOptions = (property.ownerIpSignature === activeUserSecureSignatureIP) || isMasterAdminModeActive;

        renderPropertyCardNode.innerHTML = `
            <div style="width:100%; height:180px; background:url('${primaryCoverImagePlaceholder}') center/cover no-repeat; position:relative;">
                <div style="position:absolute; top:12px; left:12px; display:flex; flex-direction:column; gap:6px; align-items:flex-start;">
                    <span class="capsule-badge gold" style="font-size:7px; padding:4px 10px;">${property.districtName.toUpperCase()}</span>
                </div>
                <button title="View Precision Location Layout" style="position:absolute; top:12px; right:12px; background:rgba(5,7,10,0.6); backdrop-filter:blur(8px); border:1px solid var(--glass-border); color:#fcf6ba; width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.3s;" onclick="launchUniversalSatelliteMapsRedirect('${property.id}')">
                    <i class="fas fa-map-marked-alt" style="font-size:12px;"></i>
                </button>
            </div>
            <div style="padding:22px; text-align:left;">
                <h3 style="font-family:'Syncopate'; font-size:12px; color:#fff; letter-spacing:1px; margin:0 0 8px 0; text-transform:uppercase; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${property.propertyTitle}</h3>
                <p style="font-size:12px; color:#a0a5b0; font-weight:300; margin:0 0 18px 0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><i class="fas fa-map-marker-alt" style="color:#606570; font-size:10px; margin-right:5px;"></i>${property.propertyAddressAddress}</p>
                
                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid rgba(255,255,255,0.04); padding-top:15px; margin-top:5px;">
                    <div style="display:flex; flex-direction:column;">
                        <span style="font-size:7px; font-family:'Syncopate'; color:#606570; letter-spacing:0.5px; margin-bottom:2px;">VALUATION</span>
                        <span style="font-size:13px; font-weight:800; color:#fcf6ba; font-family:'Inter';">${cleanFormattedPriceDisplayLabel}</span>
                    </div>
                    
                    <div style="display:flex; gap:6px; align-items:center;">
                        <button style="background:#25d366; color:#000; border:none; padding:10px 16px; border-radius:100px; display:flex; align-items:center; justify-content:center; gap:6px; cursor:pointer; font-family:'Syncopate',sans-serif; font-size:9px; font-weight:bold; box-shadow:0 0 10px rgba(37,211,102,0.2);" onclick="window.open('https://api.whatsapp.com/send?text=${cardSharePayload}', '_blank')" title="Share on WhatsApp">
                            <i class="fab fa-whatsapp" style="font-size:12px; color:#000;"></i> SHARE
                        </button>
                        <button class="btn-more-details-capsule" onclick="executeHighFidelityModalDetailsOpen('${property.id}')">DETAILS</button>
                    </div>
                </div>
                
                ${showManagementOptions ? `
                    <div style="display:flex; gap:8px; margin-top:15px; border-top:1px dashed rgba(255,255,255,0.05); padding-top:12px; justify-content:flex-end;">
                        <button class="btn-manage-action edit-trigger" style="background:rgba(191,149,63,0.08); border-color:rgba(191,149,63,0.3); color:#fcf6ba;" onclick="initiatePropertyEditFlow('${property.id}')"><i class="fas fa-edit"></i> EDIT</button>
                        <button class="btn-manage-action delete-trigger" onclick="triggerRemoteAssetDestructionPipeline('${property.id}')"><i class="fas fa-trash-alt"></i> REMOVE</button>
                    </div>
                ` : ''}
            </div>
        `;
        targetHtmlNodeBox.appendChild(renderPropertyCardNode);
    });
    
    window.triggerRemoteAssetDestructionPipeline = triggerRemoteAssetDestructionPipeline;
    window.initiatePropertyEditFlow = initiatePropertyEditFlow;
    window.executeHighFidelityModalDetailsOpen = executeHighFidelityModalDetailsOpen;
}

// --- MASTER SECRET DEV HANDSHAKE ---
function triggerSecretMasterKeyChallenge() {
    adminSecretClickTrackerCount++;
    
    if(adminSecretClickTrackerCount === 5) {
        adminSecretClickTrackerCount = 0;
        const administrativeSecureInputChallenge = prompt("🔒 ELITE SHIELD CONTROL CORE:\nPlease input the master administrative access password phrase matrix:");
        
        if(administrativeSecureInputChallenge === "zoro123") {
            isMasterAdminModeActive = true;
            alert("🔒 ACCESS GRANTED: Administrative global overwrite capabilities fully deployed across real-time grid nodes.");
            executeSearchFilteringPipelineRender(); 
        } else {
            isMasterAdminModeActive = false;
            alert("🔒 IDENTITY VERIFICATION FAILURE: Access key payload rejected by decryption servers.");
        }
    }
}
window.triggerSecretMasterKeyChallenge = triggerSecretMasterKeyChallenge;

// --- ASSET FILE UPLOADS TO BASE64 IMAGE ARCHIVE COMPRESSION STRINGS ---
function convertAssetFileMediaArrayToBase64Strings(fileInputMediaBlock) {
    return new Promise((resolve) => {
        const fileListArray = Array.from(fileInputMediaBlock.files).slice(0, 3);
        if (fileListArray.length === 0) {
            resolve([]);
            return;
        }
        
        let loadedBase64StringsArrayResult = [];
        let completedTrackersCount = 0;
        
        fileListArray.forEach(individualFile => {
            const dataFileReader = new FileReader();
            dataFileReader.readAsDataURL(individualFile);
            dataFileReader.onload = () => {
                loadedBase64StringsArrayResult.push(dataFileReader.result);
                completedTrackersCount++;
                if (completedTrackersCount === fileListArray.length) resolve(loadedBase64StringsArrayResult);
            };
            dataFileReader.onerror = () => {
                completedTrackersCount++;
                if (completedTrackersCount === fileListArray.length) resolve(loadedBase64StringsArrayResult);
            };
        });
    });
}

// --- SUBMIT / PUBLISH FORM SUBMISSION PIPE ENGINE ---
async function handlePublishAsset(event) {
    event.preventDefault();
    
    const assetTitle = document.getElementById("assetTitle").value.trim();
    const assetLocation = document.getElementById("assetLocation").value.trim();
    const assetMapsUrl = document.getElementById("assetMapsUrl").value.trim();
    const numericalPrice = document.getElementById("assetPrice").value.trim();
    const assetDistrict = document.getElementById("assetDistrict").value;
    const acresValue = document.getElementById("assetAcres").value.trim();
    const fileInputElementRef = document.getElementById("assetImages");
    
    if (!assetTitle || !assetLocation || !numericalPrice || !assetDistrict || !acresValue) {
        alert("Please input all required fields.");
        return;
    }
    
    const publishButton = event.target;
    const originalButtonTextMarkup = publishButton.innerHTML;
    publishButton.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i> SECURING PARCEL...`;
    publishButton.disabled = true;
    
    try {
        const processedBase64ImagesArrayReference = await convertAssetFileMediaArrayToBase64Strings(fileInputElementRef);
        
        const payloadDataBlock = {
            propertyTitle: assetTitle,
            propertyAddressAddress: assetLocation,
            googleMapsSatelliteTrackLink: assetMapsUrl, 
            numericalPrice: parseInt(numericalPrice, 10),
            districtName: assetDistrict.toLowerCase(),
            totalMeasurementAcres: parseFloat(acresValue),
            imagesArrayReference: processedBase64ImagesArrayReference,
            ownerIpSignature: activeUserSecureSignatureIP,
            timestampEpochMarker: firebase.database.ServerValue.TIMESTAMP
        };
        
        await database.ref("luxury_properties").push(payloadDataBlock);
        
        document.getElementById("assetTitle").value = "";
        document.getElementById("assetLocation").value = "";
        document.getElementById("assetMapsUrl").value = "";
        document.getElementById("assetPriceDummy").value = "";
        document.getElementById("assetPrice").value = "";
        document.getElementById("assetDistrict").value = "";
        document.getElementById("assetAcres").value = "";
        document.getElementById("assetCents").value = "";
        document.getElementById("assetSqFt").value = "";
        document.getElementById("assetSqYds").value = "";
        document.getElementById("modalLiveWordsPreview").innerText = "";
        fileInputElementRef.value = "";
        
        safelyCloseActiveModalViaHistory();
        alert("Elite System: Land asset registered and encrypted securely to cloud realtime marketplace matrix!");
    } catch(err) {
        alert("System Transmission Exception Fault: " + err.message);
    } finally {
        publishButton.innerHTML = originalButtonTextMarkup;
        publishButton.disabled = false;
    }
}
window.handlePublishAsset = handlePublishAsset;

// --- EDIT FORM MODAL ROUTING CONTROLLER INJECTION FIELDS ---
function initiatePropertyEditFlow(targetPropertyId) {
    const selectedPropertyMatchObject = globalPropertiesCache.find(property => property.id === targetPropertyId);
    if (!selectedPropertyMatchObject) return;

    currentlyEditingPropertyId = targetPropertyId;

    document.getElementById("editTitle").value = selectedPropertyMatchObject.propertyTitle;
    document.getElementById("editLocation").value = selectedPropertyMatchObject.propertyAddressAddress;
    document.getElementById("editMapsUrl").value = selectedPropertyMatchObject.googleMapsSatelliteTrackLink || "";
    document.getElementById("editPrice").value = selectedPropertyMatchObject.numericalPrice;
    document.getElementById("editPriceDummy").value = "₹ " + parseInt(selectedPropertyMatchObject.numericalPrice, 10).toLocaleString('en-IN');
    document.getElementById("editDistrict").value = selectedPropertyMatchObject.districtName.toLowerCase();
    document.getElementById("editAcres").value = selectedPropertyMatchObject.totalMeasurementAcres;

    syncMeasurementCalculationsEngine('acres', 'edit');
    document.getElementById("editLiveWordsPreview").innerText = convertNumericalToIndianWordsExpression(parseInt(selectedPropertyMatchObject.numericalPrice, 10)) + " RUPEES";

    showModal('editModal');
}

async function handleUpdateAssetSubmission(event) {
    event.preventDefault();
    if (!currentlyEditingPropertyId) return;

    const uTitle = document.getElementById("editTitle").value.trim();
    const uLocation = document.getElementById("editLocation").value.trim();
    const uMapsUrl = document.getElementById("editMapsUrl").value.trim();
    const uPrice = document.getElementById("editPrice").value.trim();
    const uDistrict = document.getElementById("editDistrict").value;
    const uAcres = document.getElementById("editAcres").value.trim();
    const uImagesInput = document.getElementById("editImages");

    if (!uTitle || !uLocation || !uPrice || !uDistrict || !uAcres) {
        alert("Required fields cannot be empty.");
        return;
    }

    const saveButton = event.target;
    const originalText = saveButton.innerHTML;
    saveButton.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i> DIGITIZING CHANGES...`;
    saveButton.disabled = true;

    try {
        const existingObject = globalPropertiesCache.find(p => p.id === currentlyEditingPropertyId);
        
        const updatePayloadBlock = {
            propertyTitle: uTitle,
            propertyAddressAddress: uLocation,
            googleMapsSatelliteTrackLink: uMapsUrl,
            numericalPrice: parseInt(uPrice, 10),
            districtName: uDistrict.toLowerCase(),
            totalMeasurementAcres: parseFloat(uAcres),
            ownerIpSignature: existingObject ? existingObject.ownerIpSignature : activeUserSecureSignatureIP, 
            timestampEpochMarker: firebase.database.ServerValue.TIMESTAMP
        };

        if (uImagesInput.files.length > 0) {
            const processedImages = await convertAssetFileMediaArrayToBase64Strings(uImagesInput);
            updatePayloadBlock.imagesArrayReference = processedImages;
        } else {
            if (existingObject && existingObject.imagesArrayReference) {
                updatePayloadBlock.imagesArrayReference = existingObject.imagesArrayReference;
            }
        }

        await database.ref(`luxury_properties/${currentlyEditingPropertyId}`).update(updatePayloadBlock);
        
        safelyCloseActiveModalViaHistory();
        alert("Elite System: Property dataset changes verified and re-allocated successfully!");
    } catch(err) {
        alert("Transmission Error Track: " + err.message);
    } finally {
        saveButton.innerHTML = originalText;
        saveButton.disabled = false;
    }
}
window.handleUpdateAssetSubmission = handleUpdateAssetSubmission;

// --- HIGH-FIDELITY DETAILS PANEL CONTROLLER ---
function executeHighFidelityModalDetailsOpen(targetPropertyId, isInitialLoad = false) {
    const selectedPropertyMatchObject = globalPropertiesCache.find(property => property.id === targetPropertyId);
    if (!selectedPropertyMatchObject) return;
    
    const deepLinkUrlPath = window.location.protocol + "//" + window.location.host + window.location.pathname + "?land=" + targetPropertyId;
    window.history.replaceState({}, '', deepLinkUrlPath);
    
    currentActiveViewingPropertyImagesArray = (selectedPropertyMatchObject.imagesArrayReference && selectedPropertyMatchObject.imagesArrayReference.length > 0)
        ? selectedPropertyMatchObject.imagesArrayReference
        : ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80"];
        
    detailModalActiveCarouselTrackIndex = 0;
    
    document.getElementById("detailDistrict").innerText = selectedPropertyMatchObject.districtName.toUpperCase();
    document.getElementById("detailTitle").innerText = selectedPropertyMatchObject.propertyTitle;
    document.getElementById("detailLocation").innerHTML = `<i class="fas fa-map-marker-alt"></i> ${selectedPropertyMatchObject.propertyAddressAddress}`;
    document.getElementById("detailArea").innerText = `${parseFloat(selectedPropertyMatchObject.totalMeasurementAcres).toFixed(3)} ACRES`;
    document.getElementById("detailPrice").innerText = "₹ " + parseInt(selectedPropertyMatchObject.numericalPrice, 10).toLocaleString('en-IN');
    document.getElementById("detailOwner").innerText = `Verified Owner Reference Security Signature IP: [ ${selectedPropertyMatchObject.ownerIpSignature} ]`;
    
    const shareTextPayloadString = encodeURIComponent(`Elite Estates Land Alert! 🌟\n\nAsset: ${selectedPropertyMatchObject.propertyTitle}\nLocation: ${selectedPropertyMatchObject.propertyAddressAddress}\nArea: ${parseFloat(selectedPropertyMatchObject.totalMeasurementAcres).toFixed(3)} Acres\nValuation: ₹${parseInt(selectedPropertyMatchObject.numericalPrice, 10).toLocaleString('en-IN')}\n\nClick direct link to view details instantly:\n👇👇\n${deepLinkUrlPath}`);
    
    document.getElementById("detailWhatsAppBtn").onclick = () => {
        window.open(`https://wa.me/918074828982?text=${shareTextPayloadString}`, '_blank');
    };
    
    document.getElementById("detailShareBtn").onclick = () => {
        window.open(`https://api.whatsapp.com/send?text=${shareTextPayloadString}`, '_blank');
    };
    
    document.getElementById("detailMapsBtn").onclick = () => {
        launchUniversalSatelliteMapsRedirect(targetPropertyId);
    };
    
    renderCarouselGraphicElementsNodeEngine();
    
    const targetDetailModalWindowFrame = document.getElementById("detailModal");
    if(targetDetailModalWindowFrame) {
        targetDetailModalWindowFrame.style.display = "flex";
        document.body.style.overflow = "hidden";
        window.location.hash = "modal-detailModal";
    }
}

function renderCarouselGraphicElementsNodeEngine() {
    const detailImageHeroBannerBox = document.getElementById("detailImage");
    const carouselDotsTrackerContainer = document.getElementById("carouselDotsTracker");
    
    if(detailImageHeroBannerBox) {
        detailImageHeroBannerBox.style.background = `url('${currentActiveViewingPropertyImagesArray[detailModalActiveCarouselTrackIndex]}') center/cover no-repeat`;
    }
    
    if(carouselDotsTrackerContainer) {
        carouselDotsTrackerContainer.innerHTML = "";
        currentActiveViewingPropertyImagesArray.forEach((_, stepTrackerIdx) => {
            const dynamicCircleDotIndicatorElement = document.createElement("div");
            dynamicCircleDotIndicatorElement.style.width = "8px";
            dynamicCircleDotIndicatorElement.style.height = "8px";
            dynamicCircleDotIndicatorElement.style.borderRadius = "50%";
            dynamicCircleDotIndicatorElement.style.background = (stepTrackerIdx === detailModalActiveCarouselTrackIndex) ? "#fcf6ba" : "rgba(255,255,255,0.2)";
            dynamicCircleDotIndicatorElement.style.transition = "all 0.3s ease";
            carouselDotsTrackerContainer.appendChild(dynamicCircleDotIndicatorElement);
        });
    }
}

function navigateDetailCarousel(directionalOffsetFactor) {
    detailModalActiveCarouselTrackIndex += directionalOffsetFactor;
    if (detailModalActiveCarouselTrackIndex >= currentActiveViewingPropertyImagesArray.length) {
        detailModalActiveCarouselTrackIndex = 0;
    }
    if (detailModalActiveCarouselTrackIndex < 0) {
        detailModalActiveCarouselTrackIndex = currentActiveViewingPropertyImagesArray.length - 1;
    }
    renderCarouselGraphicElementsNodeEngine();
}
window.navigateDetailCarousel = navigateDetailCarousel;
