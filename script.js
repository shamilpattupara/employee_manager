function addemp(){
        const Name=document.getElementById("emname").value
        const Emphn=document.getElementById("emphn").value

        const Tabledata=document.getElementById("tabledetails")

        const row=document.createElement("tr")

        row.innerHTML=`
        <td>${Name}</td>
        <td>${Emphn}</td>
        <td><button class="btn btn-danger me-4" onclick="removedata(this)">Delete</button><button onclick="editdata(this)" class="btn btn-primary">Edit</button></td>
        `

        Tabledata.appendChild(row)
    }

    function removedata(button){
        const rem=button.parentNode.parentNode
        rem.remove()
    }

    function editdata(button){
        const row=button.parentNode.parentNode
        const col1data=row.cells[0]
        const  col2data=row.cells[1]

        const newname=prompt("enter new name",col1data.textContent)
        const newphn=prompt("enter new phn number",col2data.textContent)

        if(newname!==""){
            col1data.textContent=newname
        }
        if(newphn!==""){
            col2data.textContent=newphn
        }
        
        
    }