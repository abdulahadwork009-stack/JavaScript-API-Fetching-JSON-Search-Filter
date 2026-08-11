const messageAlert=document.getElementById("loadMessage");
const errorAlert=document.getElementById("errorMessage");
const columnData=document.getElementById("columnData");
const tableData=document.getElementById("tableData");

async function userData(){

try{
  let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let getResponse=await response.json();
    
            messageAlert.style.display = "none";
 

  getResponse.forEach(function(getData) {

  let row = `
    <tr>
        <td>${getData.name}</td>
        <td>${getData.username}</td>
        <td>${getData.email}</td>
        <td>${getData.phone}</td>
        <td>${getData.website}</td>

        <td>
            ${getData.address.street}<br>
            ${getData.address.suite}<br>
            ${getData.address.city}<br>
            ${getData.address.zipcode}
        </td>

        <td>
            ${getData.company.name}<br>
            ${getData.company.catchPhrase}
        </td>
    </tr>
`;

    tableData.innerHTML += row;

});

 }
catch(error){
    console.log(error);

     messageAlert.style.display = "none";
        errorAlert.style.display = "block";
}

}
userData();