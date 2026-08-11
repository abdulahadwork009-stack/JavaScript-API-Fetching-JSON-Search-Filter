const messageAlert=document.getElementById("loadMessage");
const errorAlert=document.getElementById("errorMessage");
const tableData=document.getElementById("tableData");
const searchArea=document.getElementById("search");
const clearSearch = document.getElementById("clearSearch");

let getResponse = [];
async function userData(){

try{
  let response = await fetch("https://jsonplaceholder.typicode.com/users");
    getResponse=await response.json();

            messageAlert.style.display = "none";
 
            showData(getResponse);

 }
catch(error){
    console.log(error);

     messageAlert.style.display = "none";
        errorAlert.style.display = "block";
}

}
userData();

function showData(data) {

    tableData.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Website</th>
            <th>Address</th>
            <th>Company</th>
        </tr>
    `;

   if (data.length === 0) {

        tableData.innerHTML += `
            <tr>
                <td colspan="7">No users found.</td>
            </tr>
        `;

        return;
    }

    data.forEach(function(getData) {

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
                  //input field search
searchArea.addEventListener("input", function() {

    let searchValue = searchArea.value.toLowerCase();
    let filteredData = getResponse.filter(function(user) {

        return user.name.toLowerCase().includes(searchValue) ||
               user.username.toLowerCase().includes(searchValue) ||
               user.email.toLowerCase().includes(searchValue);

    });

    showData(filteredData);

});
         //Clear Button
clearSearch.addEventListener("click", function() {
    searchArea.value = "";
    showData(getResponse);

});