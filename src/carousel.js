import './style.css';

const prevBtn = document.querySelector('#prevBtn');
const nextBtn = document.querySelector('#nextBtn');
const imgNumber = document.querySelector('.imgNumber');

const nodeList = document.querySelectorAll('img.content');
let index = 0;

function postDiv (index){
    nodeList[index].classList.add('showing');

    postImgNumber();
}
function previousDiv (){
    nodeList[index].classList.remove('showing');

    if ( index-1 < 0 ) {
        index = nodeList.length-1;
        postDiv(index);
    } else {
        index--;
        postDiv(index);
    }
}
function nextDiv (){
    nodeList[index].classList.remove('showing');

    if ( index+1 === nodeList.length ) {
        index = 0;
        postDiv(index);
    } else {
        index++;
        postDiv(index);
    }
}
function postImgNumber (){
    let currentImgNumber = index + 1;
    let totalImages = nodeList.length;
    imgNumber.textContent = `${currentImgNumber} / ${totalImages}`;
}

prevBtn.addEventListener( 'click', ()=> {
    previousDiv();
});
nextBtn.addEventListener( 'click', ()=> {
    nextDiv();
});

postDiv(index);