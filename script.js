class GetGithubProfileFinder{
    constructor(){
        this.searchBtn = document.getElementById("searchBtn")
        this.searchInput = document.getElementById("searchInput")
        this.skeleton = document.getElementById("skeleton")
        this.profileContainer = document.getElementById("profileContainer")
        
        this.addEvents();
    }

    addEvents(){
        this.searchBtn.addEventListener("click",()=>{
            let userNameValue = this.searchInput.value.trim()
            if(userNameValue.length === 0 ){
                alert("Please entre valid username")
            }

            this.getProfile(userNameValue)
            this.searchInput.value = ""
        })
    }
}


new GetGithubProfileFinder()