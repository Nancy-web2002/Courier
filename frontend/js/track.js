const API = "https://stockbridge-0c44.onrender.com";

// === TRACK SHIPMENT ===
document.getElementById("trackBtn").addEventListener("click", async () => {
  const trackingCode = document.getElementById("trackingInput").value.trim();
  if (!trackingCode) return alert("Please enter a tracking code.");

  try {
    const res = await fetch(`${API}/track_shipment/${trackingCode}`);
    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Shipment not found.");
      return;
    }

    document.getElementById("trackResult").style.display = "block";
    const trackingCodeDisplay = data.tracking_code || "N/A";
    JsBarcode("#barcode",trackingCodeDisplay, {
     format: "CODE128",
     lineColor: "#000",
     width: 3,
     height: 80,
     displayValue: false
    });
    document.getElementById("barcodeText").textContent = trackingCodeDisplay;
    document.getElementById("historySection").style.display ="block";
    // Shipper and receiver info
    document.getElementById("trackingDisplay").textContent = data.tracking_code;
    document.getElementById("shipperName").textContent = data.shipper_name || "-";
    document.getElementById("shipperAddress").textContent = data.shipper_address || "-";
    document.getElementById("receiverName").textContent = data.receiver_name || "-";
    document.getElementById("receiverAddress").textContent = data.receiver_address || "-";
    document.getElementById("receiverPhone").textContent = data.receiver_phone || "-";
    document.getElementById("receiverEmail").textContent = data.receiver_email || "-";
 // Shipment details
 document.getElementById("shipmentStatus").textContent = data.status || "-";
 document.getElementById("origin").textContent = data.origin || "-";
 document.getElementById("destination").textContent = data.destination || "-";
 document.getElementById("carrier").textContent = data.carrier || "-";
 document.getElementById("type").textContent = data.type_of_shipment || "-";
 document.getElementById("weight").textContent = data.weight || "-";
 document.getElementById("refNo").textContent = data.carrier_reference_no || "-";
 document.getElementById("product").textContent = data.product || "-";
 document.getElementById("quantity").textContent = data.quantity || "-";
 document.getElementById("payment").textContent = data.payment_mode || "-";
 document.getElementById("freight").textContent = data.total_freight || "-";
 document.getElementById("delivery").textContent = data.expected_delivery || "-";
 document.getElementById("departure").textContent = data.departure_time || "-";
 document.getElementById("pickupDate").textContent = data.pickup_date || "-";
    document.getElementById("pickupTime").textContent = data.pickup_time || "-";
    document.getElementById("comments").textContent = data.comments || "-";

   // === Show shipment history with color-coded boxes ===
const historyContainer = document.getElementById("shipmentHistory");
historyContainer.innerHTML = ""; // clear previous history

if (data.history && data.history.length > 0) {
  data.history.forEach((h) => {
    const box = document.createElement("div");
    box.classList.add("history-box");

    // Apply color class based on status
    const status = h.status ? h.status.toLowerCase() : "";
    if (status.includes("delivered")) {
      box.classList.add("delivered");
    } else if (status.includes("transit")) {
      box.classList.add("in-transit");
    } else if (status.includes("pending") || status.includes("created")) {
      box.classList.add("pending");
    } else if (status.includes("delayed")) {
      box.classList.add("delayed");
    } else {
      box.classList.add("other");
    }
          // Box content
          box.innerHTML = `
          <p><strong>Date:</strong> ${h.date}</p>
          <p><strong>Time:</strong> ${h.time}</p>
          <p><strong>Location:</strong> ${h.location}</p>
          <p><strong>Status:</strong> ${h.status}</p>
          <p><strong>Updated By:</strong> ${h.updated_by}</p>
          <p><strong>Remarks:</strong> ${h.remarks}</p>
          `;
          
          historyContainer.appendChild(box);
          });
          } else {
          historyContainer.innerHTML = "<p>No shipment history yet.</p>";
          }

  } catch (error) {
    console.error("Error tracking shipment:", error);
    alert("Server error — please try again later.");
  }
});

// === 🌐 LANGUAGE SYSTEM ===
const langBtn = document.getElementById("langBtn");
const langFlag = document.getElementById("langFlag");
const langLabel = document.getElementById("langLabel");
const langOptions = document.getElementById("langOptions");

const flagMap = {
  en: "https://flagcdn.com/gb.svg",
  de: "https://flagcdn.com/de.svg",
  it: "https://flagcdn.com/it.svg",
  es: "https://flagcdn.com/es.svg",
};

// Load stored or default language


// Toggle dropdown
langBtn.addEventListener("click", () => {
  document.querySelector(".language-dropdown").classList.toggle("show");
});

// Handle selection
langOptions.querySelectorAll("div").forEach((option) => {
  option.addEventListener("click", () => {
    const lang = option.getAttribute("data-lang");
    localStorage.setItem("lang", lang);
    updateLangDisplay(lang);
    applyTranslations(lang);
    document.querySelector(".language-dropdown").classList.remove("show");
  });
});

function updateLangDisplay(lang) {
  langFlag.src = flagMap[lang];
  langLabel.textContent =
    lang === "en" ? "English" :
    lang === "de" ? "German" :
    lang === "it" ? "Italian" :
    "Spanish";
}

const translations = {
  en: {
    title: "Track Shipment",
    search: "Search",
    shipper: "Shipper Information",
    receiver: "Receiver Information",
    shipmentInfo: "Shipment Information",
    history: "Shipment History",
  },
  de: {
    title: "Sendung verfolgen",
    search: "Suche",
    shipper: "Absenderinformationen",
    receiver: "Empfängerinformationen",
    shipmentInfo: "Sendungsinformationen",
    history: "Sendungsverlauf",
  },
  it: {
    title: "Traccia Spedizione",
    search: "Cerca",
    shipper: "Informazioni sul Mittente",
    receiver: "Informazioni sul Destinatario",
    shipmentInfo: "Dettagli Spedizione",
    history: "Cronologia Spedizione",
  },
  es: {
    title: "Rastrear Envío",
    search: "Buscar",
    shipper: "Información del Remitente",
    receiver: "Información del Destinatario",
    shipmentInfo: "Información del Envío",
    history: "Historial del Envío",
  }
};

let currentLang = localStorage.getItem("lang") || "en";
updateLangDisplay(currentLang);
applyTranslations(currentLang);

function applyTranslations(lang) {
  document.querySelectorAll("[data-translate]").forEach(el => {
    const key = el.getAttribute("data-translate");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}