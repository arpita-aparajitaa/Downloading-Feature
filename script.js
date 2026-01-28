var grow=0
var btn=document.querySelector('button')
var h2=document.querySelector('h2')
var inner=document.querySelector('.inner')
var para=document.querySelector('p')
var card=document.querySelector('.card')


btn.addEventListener('click',function(){
    btn.style.pointerEvents='none'
    var num=50+Math.floor(Math.random()*50)

    console.log('Your file will be downloaded in',num/10,'seconds');
    
    var si=setInterval(() => {
        grow++
        h2.innerHTML=grow+'%'
        inner.style.width=grow+'%'
        
    }, num);
    
    setTimeout(() => {
        clearInterval(si)
        btn.innerHTML='Downloaded'
        card.style.fontSize='50px'
        card.innerHTML='<b>Download completed!✔️</b>'
        btn.style.opacity=0.5
    }, num*100);
})