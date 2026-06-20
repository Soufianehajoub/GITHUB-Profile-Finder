class GetGithubProfileFinder {
    constructor() {
        this.searchBtn = document.getElementById("searchBtn")
        this.searchInput = document.getElementById("searchInput")
        this.skeleton = document.getElementById("skeleton")
        this.profileContainer = document.getElementById("profileContainer")

        this.addEvents();
    }

    addEvents() {
        this.searchBtn.addEventListener("click", () => {
            let userNameValue = this.searchInput.value.trim()
            if (userNameValue.length === 0) {
                alert("Please entre valid username")

            } else {


                this.getProfile(userNameValue)
                this.searchInput.value = ""
            }
        })
    }

    async getProfile(userNameValue) {
        try {
            this.skeleton.style.display = "block"
            this.profileContainer.innerHTML = ""
            let res = await (await fetch(`https://api.github.com/users/${userNameValue}`))

            if (!res.ok) {
                this.skeleton.style.display = "none";
                this.profileContainer.innerHTML = `
                
                <div class="bg-red-500/20 border border-red-500 p-4 rounded-lg text-center mt-5">
                 <p> User not found </p>
                </div>
                `
                return
            }

            let data = await res.json();
            console.log(data)
            this.skeleton.style.display = "none"
            this.profileContainer.innerHTML = `
            
            <div class="bg-white/10 backdrop-blue-md border border-white/20 rounded-lg text-center mt-5 p-5">
                <img src="${data.avatar_url}" class="w-24 h-24 rounded-full mx-auto border-2 border-blue-500" />
                <h2 class = "text-xl font-semibold mt-4">
                    ${data.name || data.login}
                </h2>
                <p class="text-gray-300 text-sm mt-1">
                 ${data.bio || "No bio available"}
                </p>
                <div class="flex justify-center gap-5 text-sm text-gray-400 mt-5 " >
                    <p>
                    <i class="fa-solid fa-location-dot"></i>
                    ${data.location || "Unknown"} 
                    </p>
                    <p>
                    <i class="fa-solid fa-building"></i>
                    ${data.company || "Not specified"} 
                    </p>
                    <p>
                    <i class="fa-solid fa-calendar"></i>
                    Joined  ${new Date(data.created_at).getFullYear()} 
                    </p>
                </div>
                <div class="flex justify-between mt-6 text-sm" >
                     <div>
                        <p class="font-bold text-lg" >${data.followers}</p>
                        <p class="text-gray-500">Followers</p>
                    </div>
                    <div>
                        <p class="font-bold text-lg" >${data.following}</p>
                        <p class="text-gray-500">Following</p>
                    </div>
                    <div>
                        <p class="font-bold text-lg" >${data.public_repos}</p>
                        <p class="text-gray-500">Repos</p>
                    </div>
                    <div>
                        <p class="font-bold text-lg" >${data.public_gists}</p>
                        <p class="text-gray-500">Gists</p>
                    </div>
                </div>
                ${
                    data.blog ? ` 
                        <a href="${data.blog}" target="_blank" class="block mt-6 bg-purple-500 py-2 rounded-lg hover:bg-purple-600 transition">
                        Visite Website
                        </a>
                        `
                    : ""
                }   
                <a href="${data.html_url}" target="_blank" class="block mt-6 bg-green-500 py-2 rounded-lg hover:bg-green-600 transition">
                Visite Githup Profile
                </a> 
   
            </div>
            
            `

        } catch (error) {
            console.log(error)
        }
    }
}


new GetGithubProfileFinder()