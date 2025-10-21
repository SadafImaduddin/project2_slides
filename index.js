const next = document.querySelector('.next');
const back = document.querySelector('.back');

const photos = ['a.jpg','b.jpg','c.jpg','d.jpg','e.jpg','f.jpg'];

let i = 0;
next.addEventListener('click', function(){
    i++;
    if(i > photos.length - 1){
        i = 0;
    }
    document.querySelector('.picture').src = photos[i];
    console.log(photos[i]);
})

back.addEventListener('click', function(){
    i--;
    if( i < 0){
        i = photos.length - 1;
    }
    document.querySelector('.picture').src = photos[i];
    console.log(photos[i]);

})