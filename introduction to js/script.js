let show = () => {
    let name=document.getElementById("name").ariaValueMax;
        document.getElementById("display").innerHTML="wish you a very happy new year," +name;
        document.getElementById("img").scr="./2023.gif";
        document.getElementById("content").innerHTML="New year, new hopes and new beginnings  all of us wait for the clock to strike 12 and usher in the new year. it's a celebratory, positive time!";
}
document.getElementById("btn").addEventListener('click',show);