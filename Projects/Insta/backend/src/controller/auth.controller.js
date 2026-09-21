 const bcrypt = require("bcryptjs");
 const jwt = require("jsonwebtoken");
 const userModel = require("../models/user.model");
 
 
 
 async function registerController (req, res) {
  try {
    const { email, username, password, bio, profileImage } = req.body;

    // Check existing user
    const isUserAlreadyExists = await userModel.findOne({
      $or: [{ email }, { username }],
    });

    if (isUserAlreadyExists) {
      return res.status(400).json({
        message: "User with this email or username already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await userModel.create({
      email,
      username,
      password: hashedPassword,
      bio,
      profileImage,
    });

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        username: user.username,
        email: user.email,
        bio: user.bio,
        profileImage: user.profileImage,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}


async function loginController(req, res) {
  try {

    const { username, email, password } = req.body;

    if ((!username && !email) || !password) {
      return res.status(400).json({
        message: "Please provide credentials",
      });
    }

    const user = await userModel.findOne({
      $or: [
        { username },
        { email },
      ],
    }).select("+password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        username:username
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    res.status(200).json({
      message: "User logged in successfully",
      user: {
        username: user.username,
        email: user.email,
        bio: user.bio,
        profileImage: user.profileImage,
      },
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
}

async function getMeController(req,res){
  try {
    const userId=req.user.id;

    const user=await userModel.findById(userId)

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      user:{
        username:user.username,
        email:user.email,
        bio:user.bio,
        profileImage:user.profileImage,
      }
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

async function logoutController(req,res){
  res.clearCookie("token",{
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  res.status(200).json({
    message:"Logged out successfully"
  })
}


module.exports={
    registerController,
    loginController,
    getMeController,
    logoutController
}