const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req,res){
    const { fullName, email,password} = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        $or:[
            {email: email},
            {fullName: fullName}
        ]
    })
    if(isUserAlreadyExists){
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,email,
        password: hash
    })

    const token = jwt.sign({
        id:user._id,
    },process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user:{
            id: user._id,
            fullName: user.fullName,
            email: user.email
        }
    })
}

async function loginUser(req,res){
    const { email, password } = req.body;

    const user  = await userModel.findOne({
        email
    })

    if(!user){
    return res.status(400).json({
        message: "Invalid email or password"
    })
    }

    isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign({
        id:user._id,
    },process.env.JWT_SECRET)

    res.cookie("token", token);

    res.status(200).json({
        message: "User logged in successfully",
        user:{
            id: user._id,
            fullName: user.fullName,
            email: user.email
        }
    })
}

function logoutUser(req,res){
    res.clearCookie("token");

    res.status(200).json({
        message: "User logged out successfully"
    })
}

async function registerFoodPartner(req,res){
    const { name, email,password,phone , address , contactName} = req.body;

    const isFoodPartnerAlreadyExists = await foodPartnerModel.findOne({
            email
    })

    if(isFoodPartnerAlreadyExists){
        return res.status(400).json({
            message: "Food partner already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10);

    const foodPartner = await foodPartnerModel.create({
        name,
        email,
        password:hash,
        phone,
        address,
        contactName
    })

    const token = jwt.sign({
        id: foodPartner._id,
    },process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "Food partner registered successfully",
        foodPartner:{
            id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email,
            phone: foodPartner.phone,
            address: foodPartner.address,
            contactName: foodPartner.contactName
        }
    })
}

async function loginFoodPartner(req,res){
    const { email, password } = req.body;

    const foodPartner  = await foodPartnerModel.findOne({
        email
    })

    if(!foodPartner){
    return res.status(400).json({
        message: "Invalid email or password"
    })
    }

    isPasswordValid = await bcrypt.compare(password, foodPartner.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign({
        id: foodPartner._id,
    },process.env.JWT_SECRET)

    res.cookie("token", token);

    res.status(200).json({
        message: "Food partner logged in successfully",
        foodPartner:{
            id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email
        }
    })
}

function logoutFoodPartner(req,res){
    res.clearCookie("token");

    res.status(200).json({
        message: "Food partner logged out successfully"
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}