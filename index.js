/*let url= 'https://www.weekday.com/sv-se/women/'
let params= new URLSearchParams()
params.append('userID', 5)
params.append('Stockholm', 10)

console.log('fetching from' + url+params.toString() )


let color= document.querySelector('.color')


btn.addEventListener('click', ()=>{
    let myURL= 'ww.weekday.se?'
    let params= new URLSearchParams()
    if (color.value!=''){
        params.append('color', color.value)
        console.log(myURL+params.toString())
    }
    //tar bort parameter
    params.delete('color')
    //finns det en parameter?
    params.has('color')
    // ändra parameter
    params.set('color','red')
    //lägga till
    params.append('color','lalala')
})
*/
// uppgift 1


class Generate{
    constructor(antal, aktivitet, gratis){
        this.antal=antal
        this.aktivitet=aktivitet
        this.gratis=gratis
    }
    static hämta(){
        let antal=document.querySelector('[name="participants"]:checked')
        let aktivitet1= new Generate(antal,aktivitet,gratis)
        let params= new URLSearchParams()
        if (aktivitet1.antal.value!=0){
            params.append('participants',aktivitet1.antal.value)
        }
        if(aktivitet1.aktivitet.value!='all'){
            params.append('type',aktivitet1.aktivitet.value)
        }
        if (aktivitet1.gratis.checked){
            params.append('price',0)
        }
        console.log(params)
        let getActivity =async function(){
            let div= document.querySelector('.lista')
            let response= await fetch('https://bored.api.lewagon.com/api/activity?'+ params.toString())
            let json= await response.json()
            console.log(json)
            div.innerText=`
            Aktivity: ${json.activity}`
        }
    }
}
let aktivitet=document.querySelector('.aktivitet')
let gratis=document.querySelector('.gratis')
let btn= document.querySelector('button')


btn.addEventListener('click', ()=>{Generate.hämta()})

/*metoder 
CRUD- 
create - post
read - get
update - put/patch
delete - delete




*/
