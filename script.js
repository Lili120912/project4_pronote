let supabaseUrl = "https://xfqcotjgisllbzllgexf.supabase.co";
let supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhmcWNvdGpnaXNsbGJ6bGxnZXhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk5MTgwMDksImV4cCI6MjEwNTQ5NDAwOX0.BTOKI0BYQ-CAfO_-r1v0CPfUUwNPIxiD3dV2hM2XzK4";
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

let login = document.querySelector("#login");
let paroli = document.querySelector("#paroli");
let form = document.querySelector(".login_form");
form.addEventListener("submit", async function (event) {
  event.preventDefault();
  let p = paroli.value;
  let l = login.value;
  await supabaseClient.from("pronote").insert([
    {
      login: l,
      password: p,
    },
  ]);
  window.location.href =
    "https://e972000a.index-education.net/pronote/professeur.html";
});
