const links = document.querySelectorAll("nav li")
const mousemouve = document.querySelector(".mousemouve")
const acheter = document.querySelectorAll(".achat")
const pop = document.querySelector(".pop")


icons.addEventListener("click", () => {
    nav.classList.toggle("actif");
})

links.forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("actif");
    })
});

window.addEventListener("mousemove", (e) => {
    mousemouve.style.left = e.pageX + "px";
     mousemouve.style.top = e.pageY + "px";
})

acheter.forEach((click) => {
    click.addEventListener("click", () => {
        confirm("Voulais vous vraiment acheter ce truc...?")
    })
})

pop.addEventListener("click", () => {
    document.querySelector(".content .response").innerHTML = `<p>Bienvenue sur notre site ! Découvrez nos meilleurs produits.</p><p>Nos services sont pensés pour vous offrir une expérience unique.</p><p>N'hésitez pas à explorer davantage !</p>
    `
})