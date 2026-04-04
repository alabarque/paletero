# paletero
I want to create an app for browsing and comparing padel rackets. 

The app will be made in TypeScript + React Native with Expo for creating an app for both android + ios.

The architecture will be the following:
- React Native / Expo app
- Supabase Postgres database
- Backend: This decision should be made by the llm based on the requirements provided later:
-- no custom backend at first, using Supabase directly for basic CRUD/auth, or
-- a thin TypeScript backend for business rules, moderation, admin flows, and link validation.

The app will feature english and spanish languages.

The users will be able to browse all padel rackets by brands and models. This data will be stored in a relational database.

Which will be loaded by administrators and users with special vendor access. 

When selected a padel racket there will be several sections inside. 

First, it will display a summary of the composition of the padel racket. This includes:
- weight
- balance
- material composition at the faces (like fiberglass or carbon fiber)
- material coposition at the core (like eva or foam)
- grip length
- surface texture
- shape
- racket focus (control, power, polivalent)
- more.. (like removable strap or built-in protection)

Second, another summary section that displays the following stats:
- hardness (where categories are: soft, semi-soft, medium, medium-hard, hard, very hard).
- weight (where 350gr or less is light, 350-365gr is medium, 365gr+ is heavy).
- maneuverability (based on balance, where <360mm is easy to maneuver, 360-365mm is normal to maneuver and 365mm+ is hard to maneuver).
- power (on a scale of 1 to 10, where 1 is that almost no power translates to the ball and 10 where it transfers all to the ball).
- ball output (on a scale of 1 to 10, where 1 is that you have to do fully the swing to pass the ball and 10 where minimal movement makes the ball pass).

Lastly, it will also be displayed a section of reviews made by people who tested the racket. The order of display should be based on the category with the most relevant to less relevant.
The relevance will be divided by three categories of users:
- VIPs: influencers or important users that get to test several dozens or hundreds of rackets. These users should be able to embed their videos (with preview) or links to these reviews.
- Users that verify the ownership of that racket displayed. These users should not be able to embed their links or videos to these reviews.
- Users that haven't verified the ownership of the racket. These users should not be able to embed their videos to these reviews.
