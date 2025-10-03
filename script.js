function updateView() {
  if (navigator.onLine) {
    document.getElementById("online-content").style.display = "block";
    document.getElementById("offline-content").style.display = "none";
  } else {
    document.getElementById("online-content").style.display = "none";
    document.getElementById("offline-content").style.display = "block";
  }
}

updateView();
window.addEventListener("online", updateView);
window.addEventListener("offline", updateView);