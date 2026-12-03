const verifyAuth = async (req, res, next) => {
  try {
    const response = await fetch(
      `${process.env.FRONTEND_URL}/api/auth/get-session`,
      {
        headers: {
          cookie: req.headers.cookie || "",
        },
      }
    );

    const data = await response.json();

    if (!data?.user) {
      return res.status(401).send({
        success: false,
        message: "Please login first",
      });
    }

    req.user = data.user;

    next();
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export const verifyOperator = (req, res, next) => {
  if (req.user.role !== "operator") {
    return res.status(403).send({
      success: false,
      message: "Only operators can perform this action",
    });
  }

  next();
};
export default verifyAuth;