// animation01.js
// item1에 마우스를 올리면 img태그 경로가 다른 이미지로 변경

//변수
const item1 = document.querySelector('.item');
const item1Img = document.querySelector('.item img');
const sale1 = document.querySelector('.sale');
const sale1Img = document.querySelector('.sale img');
//변수테스트
console.log(item1, item1Img, sale1);


//이벤트
item1.addEventListener('mouseover', item1ImgSrc);
item1.addEventListener('mouseout', item1ImgSrcOut);
sale1.addEventListener('mouseover', sale1ImgSrc);
sale1.addEventListener('mouseout', sale1ImgSrcOut);

//함수
function item1ImgSrc(){
    item1Img.src = 'https://image.msscdn.net/thumbnails/images/goods_img/20250203/4750838/4750838_17393501616642_big.jpg?w=1200';
}
function item1ImgSrcOut(){
    item1Img.src = 'https://image.msscdn.net/thumbnails/images/goods_img/20260223/6039194/6039194_17834084977074_big.jpg?w=1200'
}
function sale1ImgSrc(){
    sale1Img.src = 'https://image.msscdn.net/thumbnails/images/goods_img/20220708/2654176/2654176_17767333413931_big.jpg?w=1200'
}
function sale1ImgSrcOut(){
    sale1Img.src = 'https://image.msscdn.net/thumbnails/images/goods_img/20260515/6490302/6490302_17792615454063_big.jpg?w=1200'
}
