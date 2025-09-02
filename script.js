
// document.querySelector('.gallery').addEventListener('click', function(e){
//     console.log("inside the ul");
// }, false)

// document.querySelector('#img1').addEventListener('click', function(e){
//     e.stopPropagation()
//     console.log("img1 clicked");
// }, false)

// document.querySelector(".gallery").addEventListener('click', function(e){
//     // console.log(e.target.parentNode);
//     // console.log(removeIt);
//     if (e.target.tagName === 'IMG') {
//         let removeIt = e.target.parentNode
//         removeIt.remove();
//     }
//     else{
//     console.log(e.target.tagName);
//     }
// })

let gallery = document.querySelector(".gallery")
let BtnForShowHide = document.querySelector('#btn')

BtnForShowHide.classList.add('removeThis')

gallery.addEventListener('click', function(e)
{
    let li = e.target.closest("li")
    if (li && document.querySelector(".gallery").contains(li)) 
        {
            li.classList.add('removeThis')
        }
        
        let AllLis = gallery.querySelectorAll('li');
        let HiddenAllLis = gallery.querySelectorAll('li.removeThis');
        
        if (AllLis.length === HiddenAllLis.length) {
            BtnForShowHide.classList.remove('removeThis')
        } else {
            BtnForShowHide.classList.add('removeThis')
        }
        
        BtnForShowHide.addEventListener('click', function(e){
            li.classList.remove('removeThis')
            BtnForShowHide.classList.add('removeThis');
        })
    })

