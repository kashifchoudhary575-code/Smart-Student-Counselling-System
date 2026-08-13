const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const { Student } = require("../models");
require("dotenv").config();

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const gmail = profile.emails?.[0]?.value;
        const [student] = await Student.findOrCreate({
          where: { google_id: profile.id },
          defaults: {
            google_id: profile.id,
            name: profile.displayName,
            gmail,
            avatar_url: profile.photos?.[0]?.value,
          },
        });
        return done(null, student);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

passport.serializeUser((student, done) => done(null, student.student_id));
passport.deserializeUser(async (id, done) => {
  try {
    const student = await Student.findByPk(id);
    done(null, student);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
