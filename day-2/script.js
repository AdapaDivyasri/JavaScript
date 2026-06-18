// const validateForm=(event)=>{
//     event.preventDefault()

//     let msg=document.getElementById("message")

//     let username=event.target.username
//     let password=event.target.password
//     // console.log(username)

//     if((username.value === "") && (password.value === "")){
//         msg.innerHTML="please enter username && password"
//         username.style.borderColor="red"
//         password.style.borderColor="red"
//     }
//     else if(username.value === ""){
//         msg.innerHTML="please enter username"
//         username.style.borderColor="red"
//     }
//     else if(password.value === ""){
//         msg.innerHTML="please enter password"
//         password.style.borderColor="red"
//     }
    // 
// }

const getImage=async () => {
    let image =document.getElementById("display")

    try{
        const res=await fetch("https://dog.ceo/api/breeds/image/random")
        const data =await res.json()

        image.src=data.message

    }
    catch(err){
        console.log(err.name)
    }
}
