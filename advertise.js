document.getElementById("advertForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const business = document.getElementById("business").value;
  const description = document.getElementById("description").value;
  const contact = document.getElementById("contact").value;
  const plan = document.getElementById("plan").value;

  const message = `
NEW ADVERTISING REQUEST

Business: ${business}

Description: ${description}

Business WhatsApp: ${contact}

Selected Package: ${plan}

Hello TobilobaTech, I want to advertise my business.
  `;

  const url = "https://wa.me/2348136150914?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
});
