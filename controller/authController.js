import User from "../models/user.js"
export const showAddUser = async(req,res)=>{
    return await res.render("add")

}
// add users
export const addUser = async (req, res)=>{
    try{
        const {name, email, password}=req.body
        if (!name || !password || !email) return res.status(400).render("add",{
            error:'Every fields are required!'
        })
        if (!/^|d{5}$/.test(password)){
            return res.status(400).render("add", {
                error:"Password must be exactly 5 digits (numbers only)."
            })
        }
         const existingUSer = await User.findOne({ email: email.toLowerCase() })
        if (existingUSer) return res.status(404).render("add", {
            title: "Add User",
            error: "User already exist..",
        })

        const user = await User.create({ name, email, password })
        res.status(201).render("add", {
            message: "User added successfully",
            name,
            email: email.toLowerCase(),
            password: password,
            createdAt: new Date(),
            showUserDetailsLink: true
        })
    } catch (err) {

        res.status(500).json(err.message)
    }

}
  
//User details
export const showUserDetails = async (req, res) => {
    try {
        const users = await User.find().sort({ name: 1 })
        res.render("list", { title: "listOfUsers", users })
    } catch (err) {
        res.status(500).json(err.message)
    }
}