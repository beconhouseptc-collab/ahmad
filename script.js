function goTo(id){
  document.querySelectorAll('.page').forEach(page=>{
    page.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
}

function login(){
  goTo('categories');
}

function openProduct(name, price, img1, img2){
  document.getElementById('pName').innerText = name;
  document.getElementById('pPrice').innerText = "PKR " + price;
  document.getElementById('img1').src = img1;
  document.getElementById('img2').src = img2;
  goTo('product');
}