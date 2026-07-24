// animation02.js
// 1. 서브메뉴 초기 숨기기
// 2. 메인메뉴를 클릭(터치)하면 서브메뉴 보이기
// 변수
const li = documnet.querySelector('.gnb > ul >li:nth-child())');
const ul = documnet.querySelector('.gnb .sbn');
console.log(lim,sub);

//서브메뉴 초기 숨기기
sub.style.display="none";

// 2. 메인메뉴를 클릭(터치)하면
li.addEventListener('click',subway);
function subshoW(){
    sub.style.display = 'flex';
}