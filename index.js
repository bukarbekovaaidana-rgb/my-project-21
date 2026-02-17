let praduct = [
    {
        id: 1,
        image: "httpsavatars.mds.yandex.net/i?id=bb85693ce28499d93e9ca3fb0bd8a0a5cb6d1466-12804321-images-thumbs&n=13",
        price: 123,
        name: "apple",
    },
    {
        id: 2,
        image: "https://avatars.mds.yandex.net/i?id=bef3fd4a3f114c3beeb33dbe0bcb50c16d16b1cb-4314155-images-thumbs&n=13",
        price: 20000,
        name: "kia",
    },

    {
        id: 3,
        image: "https://avatars.mds.yandex.net/i?id=eec21ba3d0395b71065b41101a061dd7d1c384e0-5194042-images-thumbs&n=13",
        price: 90,
        name: "груша",
    },
    
    {
        id: 4,
        image: "https://avatars.mds.yandex.net/i?id=2520d42bf31c517131ecba7b924628a60cce50ea-16427243-images-thumbs&n=13",
        price: 200,
        name: "часы",
    },
    {
        id: 5,
        image: "https://avatars.mds.yandex.net/i?id=c9cfecf6c7fa78f43439764f40e8c035514d8001-4818428-images-thumbs&n=13",
        price: 500,
        name: "AirPods Pro 3",
    },
    {
        id: 6,
        image: "https://avatars.mds.yandex.net/i?id=d2ac75bf4d9704f531376698c23aba8b03957d9e-5525759-images-thumbs&n=13",
        price: 1000,
        name: "samsung s25 ultra",
    },
    {
        id: 7,
        image: "https://avatars.mds.yandex.net/i?id=f8e0123dcd7e909ff6c0b0379e9b5b00aee31c4f-9182420-images-thumbs&n=13",
        price: 4200,
        name: "Subaru WRX",
    },
    {
        id: 8,
        image: "https://avatars.mds.yandex.net/i?id=03001c9b076a197c0d91cdd93f6220ec6d771bb4-12714975-images-thumbs&n=13",
        price: 1200,
        name: " Macbook air 13 M1",
    },
    {
        id: 9,
        image: "https://avatars.mds.yandex.net/i?id=8fb4ab6c943611e9887b2de28932fea079bdd505-5334710-images-thumbs&n=13",
        price: 5000000,
        name: "элитный дом",
    },
    {
        id: 10,
        image: "https://avatars.mds.yandex.net/i?id=929d417aae2c2c0ddd97114a15d9ab8a19b59b9d-5878684-images-thumbs&n=13",
        price: 3000000,
        name: "элитный яхта",
    },
]

let content =document.querySelector(".content")

content.innerHTML=praduct.map((item)=>{
    return`<div class="content">
    <img>"${item.image}" />
    <h2>"${item.price}"</h2>
    <p>${item.name}</p>
    </div>`

})