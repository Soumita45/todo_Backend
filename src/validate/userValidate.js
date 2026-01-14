import yup from "yup"

export const userValidateSchema = yup.object({
    userName: yup
        .string()
        .trim()
        .min(4, 'Username must be at least 4 characters')
        .max(20, 'Username must be less than 20 characters')
        .matches(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores')
        .required(),
    email: yup
        .string()
        .email("valid email address")
        .required(),
    password: yup
        .string()
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
            "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character"
        )
        .required()

})

export const validateUser = (schema) => async (req, res, next) => {
    try {
        await schema.validate(req.body)
        next()
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}