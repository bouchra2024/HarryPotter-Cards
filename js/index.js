const imageUrl= document.getElementById('imageUrl')
const upload =document.getElementById('upload')
const gallerygrid =document.getElementById('gallerygrid')
let gallery=[]
upload.addEventListener('click', () =>{
    if(imageUrl.value !=''){
        gallery.push(imageUrl.value)
        createImage()
    }else {
        alert('QUE VA UNA URL MI NIÑO!!')
    }

})

function createImage() {
    gallerygrid.innerHTML=''
    gallery.forEach( (image) => {
        let newImage = document.createElement('img')
        newImage.classList.add('rounded-lg')
        newImage.src= image                                                     
        gallerygrid.appendChild(newImage)

    })
}
createImage()
