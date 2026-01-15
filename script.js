document.getElementById("topupForm").addEventListener("submit", function(e){
  e.preventDefault();

  const game = document.getElementById("game").value;
  const userid = document.getElementById("userid").value;
  const nominal = document.getElementById("nominal").value;

  fetch("process.php", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      game: game,
      userid: userid,
      nominal: nominal
    })
  })
  .then(res => res.json())
  .then(order => {
    return fetch("midtrans_create.php", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        order_id: order.order_id,
        nominal: order.nominal
      })
    });
  })
  .then(res => res.json())
  .then(midtrans => {
    window.location.href = midtrans.redirect_url;
  })
  .catch(err => {
    alert("Terjadi kesalahan");
    console.error(err);
  });
});
