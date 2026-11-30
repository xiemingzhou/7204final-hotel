"use strict";
const channelData = {"bookings": [{"channel": "Corporate", "n": "6677", "median": "9.0", "q1": "3.0", "q3": "38.0"}, {"channel": "Direct", "n": "14645", "median": "19.0", "q1": "1.0", "q3": "90.0"}, {"channel": "Travel agent / operator", "n": "97870", "median": "83.0", "q1": "28.0", "q3": "173.0"}], "profiles": [{"channel": "Corporate", "n": "2367", "median": "11.0", "q1": "4.0", "q3": "34.0"}, {"channel": "Direct", "n": "8560", "median": "30.0", "q1": "4.0", "q3": "97.0"}, {"channel": "Travel agent / operator", "n": "52245", "median": "66.0", "q1": "22.0", "q3": "139.0"}]};
const views = {
  bookings: {image:"assets/F7_channel_lead_time_main.png", alt:"Booking-level lead-time distributions by channel and hotel. Corporate has the shortest median, Direct is next and travel agents have the longest.", caption:"One observation is one eligible booking. The figure separates City and Resort. The table below pools their eligible bookings within each channel.", title:"Booking-level channel summary, hotels pooled", count:"Bookings"},
  profiles: {image:"assets/F8_channel_lead_time_aux.png", alt:"Historical average lead-time distributions per customer profile. Corporate has the shortest median, Direct is next and travel agents have the longest.", caption:"One observation is one customer profile with recorded booking activity. AverageLeadTime summarises that profile’s history. This is a separate source, with its own chart scale.", title:"Customer-profile channel summary", count:"Profiles"}
};
for (const button of document.querySelectorAll("[data-channel]")) {
  button.addEventListener("click", () => {
    const key = button.dataset.channel;
    const view = views[key];
    const image = document.getElementById("channel-image");
    image.src = view.image; image.alt = view.alt;
    document.getElementById("channel-image-link").href = view.image;
    document.getElementById("channel-caption").textContent = view.caption;
    document.getElementById("channel-table-caption").textContent = view.title;
    document.getElementById("channel-count-label").textContent = view.count;
    document.getElementById("channel-unit").textContent = key === "bookings" ? "Observation unit: one booking · all available booking years" : "Observation unit: one customer profile · historical average lead time";
    const body = document.getElementById("channel-rows");
    body.replaceChildren();
    for (const row of channelData[key]) {
      const tr = document.createElement("tr");
      const label = document.createElement("th"); label.scope="row";
      label.textContent = row.channel === "Travel agent / operator" ? "Travel Agent/Operator" : row.channel;
      tr.append(label);
      for (const field of ["n","median","q1","q3"]) {const td = document.createElement("td"); td.textContent = Number(row[field]).toLocaleString("en-US"); tr.append(td);}
      body.append(tr);
    }
    for (const sibling of document.querySelectorAll("[data-channel]")) {const active = sibling===button; sibling.setAttribute("aria-pressed",String(active)); sibling.classList.toggle("active",active);}
  });
}
