import { app } from "../configs/firebase.js";
import { getAuth } from "firebase-admin/auth"
import User from "../models/user.model.js";
import crypto from 'crypto'
import redis from "../../../shared/redis/redis.js";

export const GoogleAuth = async (req,res) => {
    try {
        const {token} = req.body;

        const decoded = await getAuth(app).verifyIdToken(token)

        let user = await User.findOne({
            firebaseUid:decoded.uid
        })

        if (!user) {
            user = await User.create({
                firebaseUid:decoded.uid,
                name:decoded.name,
                email:decoded.email
            })
        }

        const sessionId = crypto.randomUUID()

        await redis.set(`session:${sessionId}`, JSON.stringify({
            userId:user._id,
            name:user.name,
            email:user.email,
            interviewCoin:user.interviewCoin
        }), "EX",7*24*60*60)

        res.cookie("session", sessionId, {
            httponly:true,
            secure:false,
            sameSite:"strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({success:true, user})

    } catch (error) {

        return res.status(500).json("Google auth error", error)
    }
}

export const logOut = async (req,res) => {
    try {
        const sessionId = req.cookies?.session

        if(sessionId) {
            await redis.del(`session:${sessionId}`)
        }

        res.clearCookie("session", {
            httponly:true,
            secure:false,
            sameSite:"strict"
        })

        res.status(200).json({success:true, message:"LogOut Successfully"})
    } catch (error) {
        return res.status(500).json({
            success:false, message:error.message
        })
    }
}

export const useCoins = async (req, res) => {
    try {
        // 1. Get session ID from cookies
        const sessionId = req.cookies?.session;

        if (!sessionId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        // 2. Get session from Redis
        const session = await redis.get(`session:${sessionId}`);

        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Session expired or invalid",
            });
        }

        const sessionData = JSON.parse(session);

        // 3. Get coins and action from request body
        const { coins, action } = req.body;

        const coinsToUse = Number(coins);

        if (!Number.isInteger(coinsToUse) || coinsToUse <= 0) {
            return res.status(400).json({
                success: false,
                message: "Valid coins amount is required",
            });
        }

        // 4. Find user
        const user = await User.findById(sessionData.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // 5. Check available coins
        if (user.interviewCoin < coinsToUse) {
            return res.status(403).json({
                success: false,
                message: "Not enough interview coins",
                interviewCoin: user.interviewCoin,
            });
        }

        // 6. Deduct coins
        user.interviewCoin -= coinsToUse;

        await user.save();

        // 7. Update Redis session
        await redis.set(
            `session:${sessionId}`,
            JSON.stringify({
                userId: user._id,
                name: user.name,
                email: user.email,
                interviewCoin: user.interviewCoin,
            }),
            "EX",
            7 * 24 * 60 * 60
        );

        // 8. Send response
        return res.status(200).json({
            success: true,
            message: "Interview coins updated successfully",
            action,
            interviewCoin: user.interviewCoin,
        });

    } catch (error) {
        console.error("Use Coins Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
